"""
RotorGuard AI - Sensor Simulator
Simulates industrial rotor sensor data for testing the fault detection system
"""

import pandas as pd
import numpy as np
import time
import os
import sys
from datetime import datetime
from pathlib import Path

# Use absolute path based on script location
DATA_FILE = Path(__file__).parent / 'data' / 'sensor_data.xlsx'

def generate_reading(state='normal'):
    """Generate a single sensor reading based on state
    
    States:
    - normal: Healthy rotor operation
    - warning: Slight deviations indicating potential issues
    - critical: Major faults requiring immediate attention
    """
    
    if state == 'normal':
        # Healthy ranges
        return {
            'timestamp': datetime.now(),
            'vibration_x': np.random.normal(2.0, 0.5),
            'vibration_y': np.random.normal(2.0, 0.5),
            'vibration_z': np.random.normal(1.5, 0.3),
            'acoustic_db': np.random.normal(75, 2),
            'proximity_mm': np.random.normal(6.0, 0.1)
        }
    elif state == 'warning':
        # Slight deviations
        return {
            'timestamp': datetime.now(),
            'vibration_x': np.random.normal(5.0, 1.0),
            'vibration_y': np.random.normal(5.0, 1.0),
            'vibration_z': np.random.normal(3.0, 0.5),
            'acoustic_db': np.random.normal(82, 3),
            'proximity_mm': np.random.normal(6.5, 0.3)
        }
    elif state == 'critical':
        # Major faults
        return {
            'timestamp': datetime.now(),
            'vibration_x': np.random.normal(8.0, 2.0),
            'vibration_y': np.random.normal(8.0, 2.0),
            'vibration_z': np.random.normal(6.0, 1.0),
            'acoustic_db': np.random.normal(95, 5),
            'proximity_mm': np.random.normal(7.5, 1.0)
        }

def load_or_create_dataframe():
    """Load existing sensor data or create new DataFrame"""
    if DATA_FILE.exists():
        try:
            df = pd.read_excel(DATA_FILE)
            print(f"✓ Loaded existing data: {len(df)} records")
            return df
        except Exception as e:
            print(f"⚠ Error loading existing data: {e}")
            print("Creating new DataFrame...")
    
    # Create new DataFrame
    df = pd.DataFrame(columns=['timestamp', 'vibration_x', 'vibration_y', 'vibration_z', 
                                'acoustic_db', 'proximity_mm'])
    return df

def save_dataframe(df):
    """Save DataFrame to Excel file"""
    try:
        # Ensure data directory exists
        DATA_FILE.parent.mkdir(parents=True, exist_ok=True)
        df.to_excel(DATA_FILE, index=False)
        return True
    except Exception as e:
        print(f"✗ Error saving data: {e}")
        return False

def simulate_continuous(state='normal', interval=2, max_records=100):
    """Run continuous sensor simulation
    
    Args:
        state: Sensor state ('normal', 'warning', 'critical')
        interval: Seconds between readings
        max_records: Maximum records to keep in file
    """
    print(f"\n{'='*60}")
    print(f"  CONTINUOUS SIMULATION MODE - {state.upper()}")
    print(f"{'='*60}")
    print(f"  Interval: {interval}s | Max Records: {max_records}")
    print(f"  Data File: {DATA_FILE}")
    print(f"  Press Ctrl+C to stop")
    print(f"{'='*60}\n")
    
    df = load_or_create_dataframe()
    count = 0
    
    try:
        while True:
            # Generate new reading
            new_row = generate_reading(state)
            df = pd.concat([df, pd.DataFrame([new_row])], ignore_index=True)
            
            # Keep only last N rows
            if len(df) > max_records:
                df = df.tail(max_records)
            
            # Save to file
            if save_dataframe(df):
                count += 1
                timestamp = datetime.now().strftime('%H:%M:%S')
                print(f"[{timestamp}] ✓ Reading #{count} saved | Total records: {len(df)} | State: {state}")
            
            time.sleep(interval)
            
    except KeyboardInterrupt:
        print(f"\n\n{'='*60}")
        print(f"  Simulation stopped after {count} readings")
        print(f"  Total records in file: {len(df)}")
        print(f"{'='*60}\n")

def inject_fault_burst(count=10, state='critical'):
    """Inject a burst of fault data"""
    print(f"\n{'='*60}")
    print(f"  INJECTING {count} FAULT READINGS - {state.upper()}")
    print(f"{'='*60}\n")
    
    df = load_or_create_dataframe()
    
    for i in range(count):
        new_row = generate_reading(state)
        df = pd.concat([df, pd.DataFrame([new_row])], ignore_index=True)
        
        if save_dataframe(df):
            timestamp = datetime.now().strftime('%H:%M:%S')
            print(f"[{timestamp}] ✓ Fault reading {i+1}/{count} injected")
        
        time.sleep(0.5)
    
    print(f"\n✓ Injection complete! Total records: {len(df)}\n")

def manual_input():
    """Manually input sensor values"""
    print(f"\n{'='*60}")
    print(f"  MANUAL INPUT MODE")
    print(f"{'='*60}\n")
    
    try:
        vib_x = float(input("Enter Vibration X (0-10): "))
        vib_y = float(input("Enter Vibration Y (0-10): "))
        vib_z = float(input("Enter Vibration Z (0-10): "))
        acoustic = float(input("Enter Acoustic dB (60-100): "))
        proximity = float(input("Enter Proximity mm (5-8): "))
        
        new_row = {
            'timestamp': datetime.now(),
            'vibration_x': vib_x,
            'vibration_y': vib_y,
            'vibration_z': vib_z,
            'acoustic_db': acoustic,
            'proximity_mm': proximity
        }
        
        df = load_or_create_dataframe()
        df = pd.concat([df, pd.DataFrame([new_row])], ignore_index=True)
        
        if save_dataframe(df):
            print(f"\n✓ Manual reading saved! Total records: {len(df)}\n")
        
    except ValueError:
        print("\n✗ Invalid input. Please enter numeric values.\n")
    except Exception as e:
        print(f"\n✗ Error: {e}\n")

def show_menu():
    """Display main menu"""
    print("\n" + "="*60)
    print("  RotorGuard AI - Sensor Simulator")
    print("="*60)
    print("\n  CONTINUOUS SIMULATION:")
    print("    1. Normal Operation (Healthy)")
    print("    2. Warning State (Slight Issues)")
    print("    3. Critical State (Major Faults)")
    print("\n  FAULT INJECTION:")
    print("    4. Inject 10 Warning Readings")
    print("    5. Inject 10 Critical Readings")
    print("\n  OTHER:")
    print("    6. Manual Input")
    print("    7. View Current Data Stats")
    print("    8. Clear All Data")
    print("    9. Exit")
    print("\n" + "="*60)

def view_stats():
    """View statistics of current sensor data"""
    if not DATA_FILE.exists():
        print("\n⚠ No data file found.\n")
        return
    
    try:
        df = pd.read_excel(DATA_FILE)
        print(f"\n{'='*60}")
        print(f"  SENSOR DATA STATISTICS")
        print(f"{'='*60}")
        print(f"  Total Records: {len(df)}")
        print(f"  File: {DATA_FILE}")
        print(f"\n  Column Statistics:")
        print(df.describe().to_string())
        print(f"\n{'='*60}\n")
    except Exception as e:
        print(f"\n✗ Error reading data: {e}\n")

def clear_data():
    """Clear all sensor data"""
    confirm = input("\n⚠ Are you sure you want to clear all data? (yes/no): ")
    if confirm.lower() == 'yes':
        if DATA_FILE.exists():
            DATA_FILE.unlink()
            print("\n✓ All data cleared.\n")
        else:
            print("\n⚠ No data file to clear.\n")
    else:
        print("\n✓ Operation cancelled.\n")

def main():
    """Main simulator loop"""
    while True:
        show_menu()
        choice = input("\nSelect option (1-9): ").strip()
        
        if choice == '1':
            simulate_continuous(state='normal', interval=2)
        elif choice == '2':
            simulate_continuous(state='warning', interval=2)
        elif choice == '3':
            simulate_continuous(state='critical', interval=2)
        elif choice == '4':
            inject_fault_burst(count=10, state='warning')
        elif choice == '5':
            inject_fault_burst(count=10, state='critical')
        elif choice == '6':
            manual_input()
        elif choice == '7':
            view_stats()
        elif choice == '8':
            clear_data()
        elif choice == '9':
            print("\n✓ Exiting simulator. Goodbye!\n")
            sys.exit(0)
        else:
            print("\n✗ Invalid option. Please select 1-9.\n")
            time.sleep(1)

if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        print("\n\n✓ Simulator terminated by user.\n")
        sys.exit(0)
    except Exception as e:
        print(f"\n✗ Fatal error: {e}\n")
        sys.exit(1)
