# Rotor Fault Detection System - Complete Guide

Industrial predictive maintenance dashboard combining TensorFlow ML models with real-time sensor data visualization.

## Features

- **Real-time Sensor Data**: Live streaming vibration, acoustic, and proximity measurements
- **ML-Powered Predictions**: TensorFlow/Keras model for fault classification
- **Industrial Dashboard**: Professional dark-themed interface with KPIs and charts
- **Multi-Sensor Support**: Simultaneous X/Y/Z vibration + acoustic + proximity monitoring
- **Predictive Maintenance**: Days-to-maintenance forecasting
- **Full-Stack Integration**: Python backend + React frontend seamlessly connected

## Quick Links

- **Getting Started**: See [QUICKSTART.md](./QUICKSTART.md) (5-minute setup)
- **Detailed Setup**: See [SETUP.md](./SETUP.md) (full documentation)
- **API Reference**: See [SETUP.md#api-endpoints](./SETUP.md) section

## Architecture

```
┌─────────────────────────────────┐
│   React Frontend (Next.js)      │
│  - Dashboard Components          │
│  - Charts & Visualizations       │
│  - Real-time Updates             │
└────────────────┬────────────────┘
                 │
              HTTP API
            (Axios/Fetch)
                 │
┌────────────────▼────────────────┐
│   FastAPI Backend (Python)      │
│  - TensorFlow Model Loading     │
│  - Pandas Data Processing       │
│  - ML Predictions               │
│  - API Endpoints                │
└────────────────┬────────────────┘
                 │
        ┌────────┴────────┐
        │                 │
    ┌───▼──┐         ┌────▼────┐
    │Model │         │  Data   │
    │  .h5 │         │.xlsx    │
    └──────┘         └─────────┘
```

## Tech Stack

### Frontend
- **Framework**: Next.js 16 (React 19)
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **API Client**: Fetch API with SWR
- **UI Components**: shadcn/ui

### Backend
- **Framework**: FastAPI (Python 3.9+)
- **ML**: TensorFlow/Keras
- **Data**: Pandas, NumPy
- **Server**: Uvicorn
- **CORS**: Enabled for frontend

## System Requirements

### Minimum
- Python 3.9+
- Node.js 18+
- 4GB RAM
- 2GB disk space

### Recommended
- Python 3.10+
- Node.js 20 LTS
- 8GB RAM
- SSD with 5GB free space

## Installation

### Option 1: Quickstart (Recommended)
```bash
# Windows
start-backend.bat

# macOS/Linux
./start-backend.sh
```

### Option 2: Manual Setup
```bash
# Backend
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
python main.py

# Frontend (in new terminal)
pnpm install
pnpm dev
```

## Configuration

### Frontend Environment
Create `.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_REFRESH_INTERVAL=5000
```

### Backend Environment
Create `backend/.env`:
```env
HOST=0.0.0.0
PORT=8000
MODEL_PATH=models/rotor_model.h5
DATA_PATH=data/sensor_data.xlsx
```

## 🔧 Sensor Simulation (No Physical Sensors Required)

**Don't have physical sensors?** No problem! Use our built-in sensor simulator.

### Quick Start Simulator

**Windows:**
```bash
start-simulator.bat
```

**macOS/Linux:**
```bash
cd backend
python simulate_sensors.py
```

### Simulator Features
- ✅ **Normal Operation**: Simulate healthy rotor
- ⚠️ **Warning State**: Simulate slight issues
- 🚨 **Critical State**: Simulate major faults
- 💉 **Fault Injection**: Quickly inject fault bursts
- ✏️ **Manual Input**: Enter custom sensor values
- 📊 **Data Stats**: View current data statistics

**📖 For detailed guide, see [SENSOR_SIMULATION_GUIDE.md](./SENSOR_SIMULATION_GUIDE.md)**

### Typical Workflow
1. Start simulator: `python backend/simulate_sensors.py`
2. Select option 1 (Normal Operation)
3. Let it run for 30-60 seconds
4. Open dashboard at http://localhost:3000
5. Watch live data streaming!

## Usage

1. **Place Your Files**:
   - `backend/models/rotor_model.h5` (TensorFlow model)
   - `backend/data/sensor_data.xlsx` (Sensor data)

2. **Start Backend**:
   ```bash
   python backend/main.py
   ```

3. **Start Frontend**:
   ```bash
   pnpm dev
   ```

4. **Open Dashboard**:
   - Navigate to `http://localhost:3000`

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/` | GET | Health check |
| `/health` | GET | Detailed status |
| `/get-latest` | GET | Latest sensor data + ML predictions |
| `/predict` | GET | Single prediction request |
| `/data-summary` | GET | Statistical summary of data |
| `/logs` | GET | System diagnostic logs |

### Example: Get Latest Data
```bash
curl http://localhost:8000/get-latest
```

Response:
```json
{
  "vibration_x": [4.5, 5.1, ...],
  "vibration_y": [3.2, 3.8, ...],
  "vibration_z": [2.1, 2.3, ...],
  "acoustic_db": [78.5, 79.2, ...],
  "proximity_mm": [6.2, 6.1, ...],
  "timestamps": ["00:00", "01:00", ...],
  "health_score": 85.4,
  "fault_type": "Normal",
  "confidence": 98.4,
  "days_to_maintenance": 12
}
```

## File Structure

```
rotor-project/
├── backend/
│   ├── main.py                    # FastAPI application
│   ├── requirements.txt            # Python dependencies
│   ├── .env.example               # Environment template
│   ├── models/
│   │   └── rotor_model.h5        # Your TensorFlow model
│   └── data/
│       └── sensor_data.xlsx      # Your sensor data
├── app/
│   ├── page.tsx                  # Dashboard page
│   ├── layout.tsx                # Root layout
│   └── globals.css               # Global styles
├── components/
│   └── dashboard/
│       ├── header.tsx            # Header + status
│       ├── hero-kpis.tsx         # KPI cards
│       ├── sensor-feeds.tsx      # Charts
│       ├── sensor-lifecycle-table.tsx  # Table
│       └── diagnostic-log.tsx    # Logs
├── .env.local.example            # Frontend env template
├── QUICKSTART.md                 # 5-minute setup
├── SETUP.md                      # Full documentation
├── start-backend.bat             # Windows startup
├── start-backend.sh              # Unix startup
└── README.md                     # This file
```

## Dashboard Components

### 1. Header
- Connection status indicator
- Real-time online/offline status
- System timestamp

### 2. Hero KPIs
- **Health Score**: Overall system health (0-100)
- **Fault Type**: Predicted fault classification
- **Confidence**: ML prediction confidence
- **Maintenance Days**: Forecasted maintenance window

### 3. Sensor Feeds
Three synchronized line charts:
- Vibration (X/Y/Z axes)
- Acoustic Frequency (dB)
- Proximity/Gap (mm)

### 4. Sensor Lifecycle
Table showing:
- Sensor name and status
- Last replacement date
- Health score per sensor
- Order replacement button

### 5. Diagnostic Log
Scrollable system event log:
- Timestamped events
- Color-coded severity
- Real-time updates

## Data Format Requirements

### Excel File (sensor_data.xlsx)

**Required Columns:**
| Column | Type | Unit | Range |
|--------|------|------|-------|
| vibration_x | float | m/s² | 0-20 |
| vibration_y | float | m/s² | 0-20 |
| vibration_z | float | m/s² | 0-20 |
| acoustic_db | float | dB | 60-110 |
| proximity_mm | float | mm | 0-10 |

Example:
```
vibration_x, vibration_y, vibration_z, acoustic_db, proximity_mm
4.5, 3.2, 2.1, 78.5, 6.2
5.1, 3.8, 2.3, 79.2, 6.1
```

### Model File (rotor_model.h5)

- **Format**: TensorFlow/Keras HDF5
- **Input Shape**: (batch_size, 5)
- **Input Features**: [vibration_x, vibration_y, vibration_z, acoustic_db, proximity_mm]
- **Output**: Softmax probabilities for 5 fault classes
- **Classes**: [Normal, Misalignment, Bearing Wear, Unbalance, Looseness]

Trained model should use normalization/scaling appropriate to your data ranges.

## Troubleshooting

### Backend Won't Start
```bash
# Check Python version
python --version  # Should be 3.9+

# Reinstall dependencies
pip install --force-reinstall -r backend/requirements.txt

# Use different port
uvicorn main:app --port 8001
```

### Frontend Can't Connect to Backend
```bash
# Verify backend is running
curl http://localhost:8000

# Check .env.local configuration
cat .env.local

# Clear browser cache and restart
```

### Model Not Loading
```bash
# Verify model file exists and is valid
file backend/models/rotor_model.h5

# Check model format
python -c "import tensorflow as tf; model = tf.keras.models.load_model('backend/models/rotor_model.h5')"
```

### Port Already in Use
```bash
# Find process using port
lsof -i :8000  # macOS/Linux
netstat -ano | findstr :8000  # Windows

# Kill process
kill -9 <PID>  # macOS/Linux
taskkill /PID <PID> /F  # Windows
```

## Performance Tips

1. **Data Loading**: Keep Excel file < 100MB
2. **Model Size**: Optimize TensorFlow model for inference speed
3. **Refresh Rate**: Adjust `NEXT_PUBLIC_REFRESH_INTERVAL` (default 5000ms)
4. **Chart Points**: Limit displayed data points to 24-48 for performance

## Advanced Configuration

### Custom Fault Classes
Edit `main.py`:
```python
fault_types = ["Normal", "Misalignment", "Bearing Wear", "Unbalance", "Looseness"]
```

### Database Integration
Replace mock logs with persistent storage:
```python
# Add SQLite/PostgreSQL
from sqlalchemy import create_engine
```

### Authentication
Add JWT tokens for API protection:
```python
from fastapi.security import HTTPBearer
```

## Deployment

### Local Network
```bash
# Backend
uvicorn main:app --host 0.0.0.0 --port 8000

# Frontend
pnpm build && pnpm start
```

### Cloud Deployment

**Backend (Railway/Render/Heroku):**
1. Push to GitHub
2. Connect repository
3. Set environment variables
4. Deploy

**Frontend (Vercel):**
1. Import project from GitHub
2. Set `NEXT_PUBLIC_API_URL` to your backend URL
3. Deploy

## Development Workflow

### Making Changes
1. Edit component in `components/dashboard/`
2. Changes auto-reload in dev server
3. Test in browser at `http://localhost:3000`

### Adding New Endpoints
1. Add function to `backend/main.py`
2. Use `@app.get()` or `@app.post()` decorator
3. Frontend will call with `fetch()` or `axios`

### Updating Model
1. Replace `rotor_model.h5`
2. Restart backend
3. Update fault types if needed

## Security Considerations

- Currently CORS allows all origins (configure for production)
- No authentication implemented (add for production)
- Model/data files should be secured
- API key/token authentication recommended

## Contributing

To add features:
1. Create feature branch
2. Make changes to frontend and/or backend
3. Test thoroughly
4. Submit pull request

## Support

- **Quick Setup**: [QUICKSTART.md](./QUICKSTART.md)
- **Full Guide**: [SETUP.md](./SETUP.md)
- **Issues**: Check troubleshooting section above

## License

This project is provided as-is for industrial predictive maintenance applications.

## Version

- **Current**: 1.0.0
- **Last Updated**: 2026-02-10
- **Status**: Production Ready

---

**Ready to start?** See [QUICKSTART.md](./QUICKSTART.md) for 5-minute setup!
