from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import xgboost as xgb
import joblib
import pandas as pd
import os
import sqlite3
from datetime import datetime

app = FastAPI(title="Ultimate Kisan AI Backend")

# Enable CORS for the web browser app
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Allows all origins
    allow_credentials=True,
    allow_methods=["*"], # Allows all methods (including OPTIONS for preflight)
    allow_headers=["*"],
)

# Lazy Load Models
yield_model = None
msp_model = None
market_model = None
encoders = None
features = None

def init_db():
    conn = sqlite3.connect('farmer_records.db')
    c = conn.cursor()
    c.execute('''
        CREATE TABLE IF NOT EXISTS records (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            timestamp TEXT,
            state TEXT,
            district TEXT,
            tehsil TEXT,
            village TEXT,
            farmer_name TEXT,
            crop TEXT,
            seed_variety TEXT,
            fertilizer TEXT,
            land_area_acres REAL,
            predicted_yield_tons REAL,
            predicted_msp REAL,
            predicted_market_price REAL
        )
    ''')
    conn.commit()
    conn.close()

def load_models():
    global yield_model, msp_model, market_model, encoders, features
    
    if os.path.exists('models/master_yield_model.json'):
        yield_model = xgb.XGBRegressor()
        yield_model.load_model('models/master_yield_model.json')
        
        msp_model = xgb.XGBRegressor()
        msp_model.load_model('models/master_msp_model.json')
        
        market_model = xgb.XGBRegressor()
        market_model.load_model('models/master_market_model.json')
        
        encoders = joblib.load('models/master_label_encoders.pkl')
        features = joblib.load('models/master_features.pkl')

# Initialize DB on startup
init_db()
load_models()

class FarmerInput(BaseModel):
    state: str
    district: str
    tehsil: str = ""
    village: str = ""
    farmer_name: str = "Anonymous"
    crop: str
    seed_variety: str = "Standard"
    fertilizer: str = "Urea"
    land_area_acres: float
    # Env variables
    season: str = "Kharif"
    rainfall: float = 800.0
    temperature: float = 25.0
    # Soil Variables (Default averages if not provided)
    n: float = 40.0
    p: float = 40.0
    k: float = 40.0
    ph: float = 6.5

@app.get("/")
def read_root():
    return {"message": "Ultimate Kisan AI Backend is running."}

@app.post("/predict")
def predict(data: FarmerInput):
    load_models()
    
    if yield_model is None:
        raise HTTPException(status_code=400, detail="Models not trained. Run train_master_ai.py first.")
        
    # Prepare DataFrame matching features
    # features = ['State', 'District', 'Season', 'Crop', 'Area', 'Rainfall', 'Temperature', 'N', 'P', 'K', 'ph', 'Crop_Year']
    
    input_dict = {
        'State': data.state,
        'District': data.district,
        'Season': data.season,
        'Crop': data.crop,
        'Area': data.land_area_acres * 0.404686, # Convert acres to hectares for the model
        'Rainfall': data.rainfall,
        'Temperature': data.temperature,
        'N': data.n,
        'P': data.p,
        'K': data.k,
        'ph': data.ph,
        'Crop_Year': datetime.now().year
    }
    
    df_input = pd.DataFrame([input_dict])
    
    # Encode
    for col in df_input.columns:
        if col in encoders:
            raw_val = str(df_input[col].iloc[0]).strip()
            matched_val = None
            if raw_val in encoders[col].classes_:
                matched_val = raw_val
            elif raw_val.upper() in encoders[col].classes_:
                matched_val = raw_val.upper()
            elif raw_val.title() in encoders[col].classes_:
                matched_val = raw_val.title()
            else:
                for cls in encoders[col].classes_:
                    if str(cls).strip().lower() == raw_val.lower():
                        matched_val = cls
                        break
            
            if matched_val is None:
                raise HTTPException(status_code=400, detail=f"Invalid Input: Unrecognized {col} '{raw_val}'")
                
            df_input[col] = encoders[col].transform([matched_val])[0]
                
    # Align features
    df_features = df_input[[f for f in features if f in df_input.columns]]
    for f in features:
        if f not in df_features.columns:
            df_features[f] = 0
    df_features = df_features[features]

    # Predictions
    pred_yield = float(yield_model.predict(df_features)[0]) # Yield per hectare
    total_production = pred_yield * (data.land_area_acres * 0.404686) # Total tons
    
    pred_msp = float(msp_model.predict(df_features)[0]) # Price per quintal
    pred_market = float(market_model.predict(df_features)[0]) # Price per quintal
    
    # Store in Database
    conn = sqlite3.connect('farmer_records.db')
    c = conn.cursor()
    c.execute('''
        INSERT INTO records (
            timestamp, state, district, tehsil, village, farmer_name, 
            crop, seed_variety, fertilizer, land_area_acres, 
            predicted_yield_tons, predicted_msp, predicted_market_price
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ''', (
        datetime.now().isoformat(), data.state, data.district, data.tehsil, data.village, 
        data.farmer_name, data.crop, data.seed_variety, data.fertilizer, data.land_area_acres,
        total_production, pred_msp, pred_market
    ))
    conn.commit()
    conn.close()
    
    return {
        "status": "success",
        "predicted_yield_per_hectare": round(pred_yield, 2),
        "predicted_total_production": round(total_production, 2),
        "predicted_yield_tons": round(total_production, 2),
        "predicted_msp_per_quintal": round(pred_msp, 2),
        "predicted_market_price_per_quintal": round(pred_market, 2),
        "recommendation": "Sell to Government (MSP)" if pred_msp > pred_market else "Sell to Open Market"
    }

@app.get("/records")
def get_records():
    conn = sqlite3.connect('farmer_records.db')
    conn.row_factory = sqlite3.Row
    c = conn.cursor()
    c.execute('SELECT * FROM records ORDER BY timestamp DESC')
    rows = c.fetchall()
    conn.close()
    
    records = [dict(row) for row in rows]
    return {"total_records": len(records), "data": records}

if __name__ == "__main__":
    import uvicorn
    port = int(os.environ.get("PORT", 8002))
    uvicorn.run(app, host="0.0.0.0", port=port)
