import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
from sklearn.metrics import mean_absolute_error, r2_score
import xgboost as xgb
import joblib
import os

def train_master_ai():
    data_path = 'data/master_dataset.csv'
    
    if not os.path.exists(data_path):
        print(f"Error: {data_path} not found. Run generate_master_data.py first.")
        return

    print("Loading Master Dataset (340k+ records)...")
    df = pd.read_csv(data_path)
    
    # Preprocessing
    print("Preprocessing data...")
    # Fill missing soil data with column means for crops that didn't perfectly match
    soil_cols = ['N', 'P', 'K', 'temperature', 'humidity', 'ph']
    for col in soil_cols:
        if col in df.columns:
            df[col] = df[col].fillna(df[col].mean())
            
    # Define targets
    # Note: If Yield is available in base data, it's used. Else we recalculate it.
    if 'Yield' not in df.columns:
        df['Yield'] = df['Production'] / df['Area']

    # Filter out absurd outliers (e.g. infinite yields)
    df = df.replace([np.inf, -np.inf], np.nan).dropna(subset=['Yield', 'MSP', 'Market_Price'])

    features = ['State', 'District', 'Season', 'Crop', 'Area', 'Rainfall', 'Temperature', 'N', 'P', 'K', 'ph', 'Crop_Year']
    # Filter only existing features
    features = [f for f in features if f in df.columns]
    
    X = df[features].copy()
    y_yield = df['Yield'].copy()
    y_msp = df['MSP'].copy()
    y_market = df['Market_Price'].copy()

    # Encode categorical features
    label_encoders = {}
    for col in X.select_dtypes(include=['object']).columns:
        le = LabelEncoder()
        X[col] = le.fit_transform(X[col].astype(str))
        label_encoders[col] = le

    os.makedirs('models', exist_ok=True)
    joblib.dump(label_encoders, 'models/master_label_encoders.pkl')
    joblib.dump(features, 'models/master_features.pkl')

    X_train, X_test, y_yield_train, y_yield_test, y_msp_train, y_msp_test, y_market_train, y_market_test = train_test_split(
        X, y_yield, y_msp, y_market, test_size=0.2, random_state=42
    )

    # Common XGBoost parameters
    xgb_params = {
        'n_estimators': 150,
        'learning_rate': 0.1,
        'max_depth': 6,
        'random_state': 42,
        'n_jobs': -1 # Use all CPU cores
    }

    # 1. Train Yield Model
    print("\n--- Training Yield Model ---")
    yield_model = xgb.XGBRegressor(**xgb_params)
    yield_model.fit(X_train, y_yield_train)
    yield_pred = yield_model.predict(X_test)
    print(f"Yield Model R2 Score: {r2_score(y_yield_test, yield_pred):.4f}")
    yield_model.save_model('models/master_yield_model.json')

    # 2. Train MSP Model
    print("\n--- Training MSP Model ---")
    msp_model = xgb.XGBRegressor(**xgb_params)
    msp_model.fit(X_train, y_msp_train)
    msp_pred = msp_model.predict(X_test)
    print(f"MSP Model R2 Score: {r2_score(y_msp_test, msp_pred):.4f}")
    msp_model.save_model('models/master_msp_model.json')

    # 3. Train Market Price Model
    print("\n--- Training Market Price Model ---")
    market_model = xgb.XGBRegressor(**xgb_params)
    market_model.fit(X_train, y_market_train)
    market_pred = market_model.predict(X_test)
    print(f"Market Price Model R2 Score: {r2_score(y_market_test, market_pred):.4f}")
    market_model.save_model('models/master_market_model.json')

    print("\n✅ All 3 Models Trained Successfully!")

if __name__ == "__main__":
    train_master_ai()
