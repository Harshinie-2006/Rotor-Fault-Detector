import pandas as pd
import numpy as np
import os
from pathlib import Path

def generate_data():
    try:
        # Determine the directory relative to this script
        base_dir = Path(__file__).parent
        data_dir = base_dir / "data"
        
        # Create directory if it doesn't exist
        os.makedirs(data_dir, exist_ok=True)
        
        print("Generating sensor data...")
        # Generate 100 rows of dummy data
        data = {
            'timestamp': pd.date_range(start='2026-02-10 12:00:00', periods=100, freq='5min'), 
            'vibration_x': np.random.normal(5, 2, 100),
            'vibration_y': np.random.normal(5, 2, 100),
            'vibration_z': np.random.normal(5, 1, 100),
            'acoustic_db': np.random.normal(80, 5, 100),
            'proximity_mm': np.random.normal(0, 0.5, 100),
        }
        df = pd.DataFrame(data)
        
        # Save to Excel
        output_path = data_dir / "sensor_data.xlsx"
        df.to_excel(str(output_path), index=False)
        print(f"Data generated successfully: {output_path}")
        return True
    except ImportError as e:
        print(f"Error: Missing dependencies. Please verify pandas and openpyxl are installed. {e}")
        return False
    except Exception as e:
        print(f"Error: {e}")
        return False

def main():
    generate_data()

if __name__ == "__main__":
    main()
