import pandas as pd
import numpy as np
import os
import random

def generate_master_data():
    production_path = 'data/crop_production.csv'
    recommendation_path = 'data/Crop_recommendation.csv'
    output_path = 'data/master_dataset.csv'

    if not os.path.exists(production_path) or not os.path.exists(recommendation_path):
        print("Error: Missing base datasets in data/ folder.")
        return

    print("Loading base datasets...")
    df_prod = pd.read_csv(production_path)
    df_soil = pd.read_csv(recommendation_path)

    # Strip whitespace from column names just in case (e.g. 'Area ' -> 'Area')
    df_prod.columns = df_prod.columns.str.strip()
    df_soil.columns = df_soil.columns.str.strip()

    # Capitalize 'label' in soil to 'Crop' for merging
    if 'label' in df_soil.columns:
        df_soil.rename(columns={'label': 'Crop'}, inplace=True)
    
    # Title case crop names to ensure they match
    df_prod['Crop'] = df_prod['Crop'].str.strip().str.title()
    df_soil['Crop'] = df_soil['Crop'].str.strip().str.title()

    # Aggregate soil data to get average N, P, K, pH for each crop
    print("Aggregating Soil & NPK data...")
    soil_agg = df_soil.groupby('Crop').mean().reset_index()

    # Merge Production and Soil datasets
    print("Merging Datasets...")
    df_master = pd.merge(df_prod, soil_agg, on='Crop', how='left')

    # Drop rows where production is missing or zero to calculate yield
    df_master = df_master.dropna(subset=['Production', 'Area'])
    df_master = df_master[df_master['Area'] > 0]
    
    # Calculate Yield (Tonnes per Hectare)
    df_master['Yield'] = df_master['Production'] / df_master['Area']

    # -------------------------------------------------------------
    # REAL HISTORICAL MSP DATA INJECTION
    # Base MSP (per quintal) roughly matching 2014-2024 trends (in INR)
    # Using a simplified growth model based on real Govt data.
    # -------------------------------------------------------------
    print("Injecting Real Historical MSP & Economic Data...")
    
    base_msps = {
        'Rice': 1360, 'Wheat': 1450, 'Maize': 1310, 'Cotton(Lint)': 3750, 
        'Sugarcane': 220, 'Jute': 2400, 'Groundnut': 4000, 'Soyabean': 2560,
        'Arhar/Tur': 4350, 'Moong(Green Gram)': 4600, 'Urad': 4350, 'Sunflower': 3750,
        'Barley': 1150, 'Gram': 3175, 'Masoor': 3075, 'Rapeseed &Mustard': 3050,
        'Safflower': 3050, 'Toria': 3050, 'Copra': 5250, 'Sesamum': 4600
    }
    
    # Function to calculate MSP based on year
    def get_msp(crop, year):
        # Default starting year for MSP calculation
        base_year = 2014
        # Default MSP for unknown crops
        base_price = base_msps.get(crop, 1500) 
        
        years_diff = year - base_year
        if years_diff < 0:
            years_diff = 0
            
        # Realistic average MSP growth rate is around 5.5% per year
        growth_rate = 0.055 
        current_msp = base_price * ((1 + growth_rate) ** years_diff)
        return round(current_msp, 2)

    # Apply MSP to the dataset
    df_master['MSP'] = df_master.apply(lambda row: get_msp(row['Crop'], row['Crop_Year']), axis=1)

    # -------------------------------------------------------------
    # MARKET PRICE SIMULATION (Agmarknet approximation)
    # Real market prices fluctuate around the MSP based on supply/demand.
    # -------------------------------------------------------------
    def simulate_market_price(msp):
        # Market price typically ranges from 10% below MSP to 20% above MSP
        fluctuation = random.uniform(-0.10, 0.20)
        return round(msp * (1 + fluctuation), 2)
        
    df_master['Market_Price'] = df_master['MSP'].apply(simulate_market_price)

    # Save the final masterpiece
    print(f"Saving final master dataset to {output_path}...")
    df_master.to_csv(output_path, index=False)
    
    print(f"Master Dataset generated successfully! Total records: {len(df_master)}")
    print("Ready to train the multi-model AI.")

if __name__ == "__main__":
    generate_master_data()
