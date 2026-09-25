import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
from sklearn.metrics import mean_squared_error, r2_score
import xgboost as xgb
import joblib
import os

def train():
    data_path = 'data/crop_production.csv'
    
    if not os.path.exists(data_path):
        print(f"Error: {data_path} not found. Please download the dataset and place it in the data/ folder.")
        return

    print("Loading dataset...")
    df = pd.read_csv(data_path)
    print(f"Dataset loaded with {len(df)} rows.")

    # Drop missing values
    df = df.dropna()

    # If the dataset has 'Production' and 'Area', let's predict Yield (Production / Area)
    # If it already has Yield, we use it directly.
    target_col = 'Yield'
    if 'Yield' not in df.columns and 'Production' in df.columns and 'Area' in df.columns:
        # Handle zero area to avoid division by zero
        df = df[df['Area'] > 0]
        df['Yield'] = df['Production'] / df['Area']
    elif 'Production' in df.columns:
        target_col = 'Production'
    else:
        print(f"Warning: Columns available are {df.columns}. Please adjust target_col in script.")
        return

    # Select features (adjust these based on the exact CSV columns)
    # Common columns in this specific dataset: State_Name, District_Name, Crop_Year, Season, Crop, Area, Temperature, Humidity, Rainfall
    
    # We will dynamically pick categorical and numerical columns that look like features
    potential_features = ['State_Name', 'District_Name', 'Season', 'Crop', 'Area', 'Annual_Rainfall', 'Average_Temperature', 'Temperature', 'Rainfall', 'Humidity', 'Ph']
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

    # Save encoders for the backend to use later
    os.makedirs('models', exist_ok=True)
    joblib.dump(label_encoders, 'models/label_encoders.pkl')

    # Train-test split
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

    print("Training XGBoost Regressor...")
    model = xgb.XGBRegressor(
        n_estimators=200,
        learning_rate=0.1,
        max_depth=6,
        random_state=42,
        # device='cuda' # Uncomment if you have CUDA setup correctly for XGBoost
    )
    
    model.fit(X_train, y_train)

    print("Evaluating model...")
    y_pred = model.predict(X_test)
    mse = mean_squared_error(y_test, y_pred)
    r2 = r2_score(y_test, y_pred)

    print(f"Mean Squared Error: {mse:.4f}")
    print(f"R2 Score: {r2:.4f} (Closer to 1.0 is better)")

    # Save the model
    model.save_model('models/yield_model.json')
    
    # Also save the feature names order
    joblib.dump(features, 'models/feature_names.pkl')
    
    print("Training complete! Model saved to models/yield_model.json")

if __name__ == "__main__":
    train()
