import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
from sklearn.metrics import mean_absolute_error, r2_score
import xgboost as xgb
import joblib
import os

def train():
    data_path = 'data/msp_prices.csv'
    
    if not os.path.exists(data_path):
        print(f"Error: {data_path} not found.")
        print("For price/MSP prediction, you need a dataset with columns like: Crop, Year, Market_Price (or MSP).")
        print("Please place it in the data/ folder.")
        return

    print("Loading price dataset...")
    df = pd.read_csv(data_path)
    df = df.dropna()

    # Define the target we are predicting
    target_col = 'Market_Price' if 'Market_Price' in df.columns else 'MSP'
    if target_col not in df.columns:
        print(f"Error: Target column '{target_col}' not found in dataset. Columns: {df.columns}")
        return

    # Select features
    potential_features = ['State_Name', 'District_Name', 'Crop', 'Year', 'Month', 'Season']
    features = [col for col in potential_features if col in df.columns]

    print(f"Using features: {features}")
    
    X = df[features].copy()
    y = df[target_col].copy()

    # Label encode categorical variables
    label_encoders = {}
    for col in X.select_dtypes(include=['object']).columns:
        le = LabelEncoder()
        X[col] = le.fit_transform(X[col].astype(str))
        label_encoders[col] = le

    os.makedirs('models', exist_ok=True)
    joblib.dump(label_encoders, 'models/price_label_encoders.pkl')

    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

    print("Training XGBoost Regressor for Prices...")
    model = xgb.XGBRegressor(
        n_estimators=150,
        learning_rate=0.05,
        max_depth=5,
        random_state=42
    )
    
    model.fit(X_train, y_train)

    print("Evaluating price model...")
    y_pred = model.predict(X_test)
    mae = mean_absolute_error(y_test, y_pred)
    r2 = r2_score(y_test, y_pred)

    print(f"Mean Absolute Error: ₹{mae:.2f}")
    print(f"R2 Score: {r2:.4f}")

    model.save_model('models/price_model.json')
    joblib.dump(features, 'models/price_feature_names.pkl')
    
    print("Training complete! Model saved to models/price_model.json")

if __name__ == "__main__":
    train()
