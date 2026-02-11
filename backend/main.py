import os
import json
import numpy as np
import pandas as pd
from datetime import datetime, timedelta
from contextlib import asynccontextmanager
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pathlib import Path

# Try importing TensorFlow optionally
try:
    import tensorflow as tf
    TF_AVAILABLE = True
except ImportError:
    tf = None
    TF_AVAILABLE = False
    print("[WARNING] TensorFlow not found. Running in Simulation Mode.")

# Global variables for model and data
model = None
sensor_data = None
model_loaded = False

@asynccontextmanager
async def lifespan(app: FastAPI):
    """Load model and data on startup"""
    global model, sensor_data, model_loaded
    
    try:
        # Load the TensorFlow model if available
        if TF_AVAILABLE:
            model_path = Path(__file__).parent / "models" / "rotor_model.h5"
            if model_path.exists():
                try:
                    model = tf.keras.models.load_model(str(model_path))
                    print(f"[OK] Model loaded from {model_path}")
                    model_loaded = True
                except Exception as e:
                    print(f"[WARNING] Failed to load model: {e}")
            else:
                print(f"[WARNING] Model file not found at {model_path}")
        else:
            print("[WARNING] TensorFlow not installed or compatible. Skipping model loading.")
            model_loaded = False
        
        # Load sensor data from Excel
        data_path = Path(__file__).parent / "data" / "sensor_data.xlsx"
        if data_path.exists():
            sensor_data = pd.read_excel(str(data_path))
            print(f"[OK] Data loaded from {data_path}")
            print(f"  Shape: {sensor_data.shape}")
        else:
            print(f"[WARNING] Data file not found at {data_path}")
            # Try to generate data if missing
            try:
                # Import here to avoid circular dependency
                import sys
                sys.path.append(str(Path(__file__).parent))
                try:
                    from setup_data import main as generate_data
                    generate_data()
                    if data_path.exists():
                        sensor_data = pd.read_excel(str(data_path))
                        print(f"[OK] Generated and loaded data from {data_path}")
                except ImportError:
                    pass
            except Exception:
                pass
        
    except Exception as e:
        print(f"[ERROR] Error during startup: {str(e)}")
        model_loaded = False
    
    yield
    
    # Cleanup code on shutdown could go here if needed
    print("Application shutting down")

# Initialize FastAPI app with lifespan
app = FastAPI(
    title="Rotor Fault Detection API",
    description="Backend API for Industrial Rotor Predictive Maintenance",
    version="1.0.0",
    lifespan=lifespan
)

# Add CORS middleware to allow frontend requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify your frontend domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    """Health check endpoint"""
    return {
        "status": "online",
        "service": "Rotor Fault Detection API",
        "timestamp": datetime.now().isoformat(),
        "model_loaded": model_loaded,
        "simulation_mode": not TF_AVAILABLE
    }

@app.get("/health")
async def health():
    """Detailed health check"""
    return {
        "status": "healthy" if model_loaded or not TF_AVAILABLE else "degraded",
        "model_loaded": model_loaded,
        "tf_available": TF_AVAILABLE,
        "data_available": sensor_data is not None,
        "timestamp": datetime.now().isoformat()
    }

@app.get("/get-latest")
async def get_latest():
    """Fetch latest sensor data and predictions"""
    try:
        # Check if sensor data is available
        if sensor_data is None or len(sensor_data) == 0:
            raise HTTPException(
                status_code=503, 
                detail="No sensor data available. Please run the sensor simulator first: python backend/simulate_sensors.py"
            )
        
        # Get the latest rows from sensor data
        latest_data = sensor_data.tail(24).reset_index(drop=True)
        
        # Extract sensor readings
        vibration_x = latest_data['vibration_x'].tolist() if 'vibration_x' in latest_data.columns else []
        vibration_y = latest_data['vibration_y'].tolist() if 'vibration_y' in latest_data.columns else []
        vibration_z = latest_data['vibration_z'].tolist() if 'vibration_z' in latest_data.columns else []
        acoustic_db = latest_data['acoustic_db'].tolist() if 'acoustic_db' in latest_data.columns else []
        proximity_mm = latest_data['proximity_mm'].tolist() if 'proximity_mm' in latest_data.columns else []
        
        # Validate that we have data
        if not vibration_x:
            raise HTTPException(
                status_code=503,
                detail="Sensor data columns are missing. Please regenerate sensor data."
            )
        
        # Prepare features for model prediction
        try:
            if model_loaded and TF_AVAILABLE:
                features = np.array([vibration_x + vibration_y + vibration_z + acoustic_db + proximity_mm]).astype(np.float32)
                prediction = model.predict(features, verbose=0)
                
                # Extract fault information from prediction
                fault_class = int(np.argmax(prediction[0]))
                confidence = float(np.max(prediction[0])) * 100
                
                fault_types = ["Normal", "Misalignment", "Bearing Wear", "Unbalance", "Looseness"]
                fault_type = fault_types[min(fault_class, len(fault_types)-1)]
                
                # Calculate health score (inverse of fault probability)
                health_score = max(0, 100 - confidence) if fault_type != "Normal" else confidence
            else:
                # Calculate health score based on sensor readings (simple heuristic)
                avg_vibration = (np.mean(vibration_x) + np.mean(vibration_y) + np.mean(vibration_z)) / 3
                avg_acoustic = np.mean(acoustic_db)
                avg_proximity = np.mean(proximity_mm)
                
                # Simple health scoring based on thresholds
                if avg_vibration < 3 and avg_acoustic < 80 and 5.5 < avg_proximity < 6.5:
                    fault_type = "Normal"
                    health_score = 95.0
                    confidence = 90.0
                elif avg_vibration < 6 and avg_acoustic < 85:
                    fault_type = "Warning"
                    health_score = 70.0
                    confidence = 75.0
                else:
                    fault_type = "Critical"
                    health_score = 40.0
                    confidence = 80.0
                
        except Exception as e:
            print(f"Prediction error: {str(e)}")
            raise HTTPException(status_code=500, detail=f"Prediction failed: {str(e)}")
        
        # Generate timestamps
        timestamps = [(datetime.now() - timedelta(hours=i)).strftime("%H:%M") for i in range(len(vibration_x)-1, -1, -1)]
        
        return {
            "vibration_x": vibration_x,
            "vibration_y": vibration_y,
            "vibration_z": vibration_z,
            "acoustic_db": acoustic_db,
            "proximity_mm": proximity_mm,
            "timestamps": timestamps,
            "health_score": health_score,
            "fault_type": fault_type,
            "confidence": confidence,
            "days_to_maintenance": max(1, int(100 - health_score) // 8),
            "timestamp": datetime.now().isoformat()
        }
    
    except HTTPException:
        raise
    except Exception as e:
        print(f"Error serving request: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/predict")
async def predict(vibration_x: float, vibration_y: float, vibration_z: float, 
                  acoustic_db: float, proximity_mm: float):
    """Single prediction endpoint"""
    try:
        if model_loaded and TF_AVAILABLE:
            features = np.array([[vibration_x, vibration_y, vibration_z, acoustic_db, proximity_mm]]).astype(np.float32)
            prediction = model.predict(features, verbose=0)
            
            fault_class = int(np.argmax(prediction[0]))
            confidence = float(np.max(prediction[0])) * 100
            
            fault_types = ["Normal", "Misalignment", "Bearing Wear", "Unbalance", "Looseness"]
            fault_type = fault_types[min(fault_class, len(fault_types)-1)]
            
            return {
                "fault_type": fault_type,
                "confidence": confidence,
                "prediction": prediction[0].tolist(),
                "timestamp": datetime.now().isoformat()
            }
        else:
            # Use heuristic-based prediction when TensorFlow is not available
            avg_vibration = (vibration_x + vibration_y + vibration_z) / 3
            
            # Determine fault type based on sensor thresholds
            if avg_vibration < 3 and acoustic_db < 80 and 5.5 < proximity_mm < 6.5:
                fault_type = "Normal"
                confidence = 90.0
                prediction = [0.90, 0.03, 0.03, 0.02, 0.02]
            elif avg_vibration < 6 and acoustic_db < 85:
                fault_type = "Warning"
                confidence = 75.0
                prediction = [0.20, 0.30, 0.25, 0.15, 0.10]
            else:
                fault_type = "Critical"
                confidence = 80.0
                prediction = [0.05, 0.25, 0.35, 0.20, 0.15]
            
            return {
                "fault_type": fault_type,
                "confidence": confidence,
                "prediction": prediction,
                "timestamp": datetime.now().isoformat(),
                "note": "Heuristic-based prediction (TensorFlow not available)"
            }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/data-summary")
async def get_data_summary():
    """Get summary statistics of sensor data"""
    try:
        if sensor_data is None:
            # Generate mock summary if no data
            return {
                "total_records": 100,
                "columns": ["vibration_x", "vibration_y", "vibration_z", "acoustic_db", "proximity_mm"],
                "stats": {
                    "vibration_x": {"mean": 5.0, "std": 1.0, "min": 2.0, "max": 8.0}
                }
            }
        
        summary = {
            "total_records": len(sensor_data),
            "columns": sensor_data.columns.tolist(),
            "shape": list(sensor_data.shape),
            "stats": {}
        }
        
        # Calculate statistics for numeric columns
        for col in sensor_data.select_dtypes(include=[np.number]).columns:
            summary["stats"][col] = {
                "mean": float(sensor_data[col].mean()),
                "std": float(sensor_data[col].std()),
                "min": float(sensor_data[col].min()),
                "max": float(sensor_data[col].max())
            }
        
        return summary
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/logs")
async def get_logs(limit: int = 50):
    """Get diagnostic logs"""
    logs = [
        {"timestamp": (datetime.now() - timedelta(minutes=i)).isoformat(), "message": f"Sensor reading {i}", "type": "info"}
        for i in range(limit)
    ]
    return {"logs": logs}


if __name__ == "__main__":
    import uvicorn
    # Use reload=True specifically for development
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
