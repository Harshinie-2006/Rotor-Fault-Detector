# Rotor Fault Detection System - Setup Guide

## Project Structure

```
rotor-project/
├── backend/                    # Python FastAPI backend
│   ├── main.py                 # FastAPI application
│   ├── requirements.txt         # Python dependencies
│   ├── models/
│   │   └── rotor_model.h5      # TensorFlow model (add your file here)
│   └── data/
│       └── sensor_data.xlsx    # Excel data (add your file here)
├── frontend/                   # Next.js React frontend
│   ├── app/
│   ├── components/
│   └── package.json
└── SETUP.md                    # This file
```

## Prerequisites

- Python 3.9+ (for backend)
- Node.js 18+ (for frontend)
- pip and npm/pnpm

## Backend Setup

### 1. Create Python Virtual Environment

```bash
cd backend

# Windows
python -m venv venv
venv\Scripts\activate

# macOS/Linux
python3 -m venv venv
source venv/bin/activate
```

### 2. Install Dependencies

```bash
pip install -r requirements.txt
```

### 3. Add Your Model and Data

- Place your `rotor_model.h5` in `backend/models/`
- Place your `sensor_data.xlsx` in `backend/data/`

### 4. Run FastAPI Server

```bash
python main.py
```

The backend will start at `http://localhost:8000`

**API Endpoints:**
- `GET /` - Health check
- `GET /health` - Detailed health status
- `GET /get-latest` - Get latest sensor data and predictions
- `GET /predict?vibration_x=5&vibration_y=4&vibration_z=3&acoustic_db=80&proximity_mm=6` - Single prediction
- `GET /data-summary` - Data statistics
- `GET /logs?limit=50` - Diagnostic logs

## Frontend Setup

### 1. Install Dependencies

```bash
# From the project root (v0-project directory)
cd frontend  # if needed
pnpm install
```

### 2. Configure Environment Variables

Create a `.env.local` file in the frontend directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### 3. Run Development Server

```bash
pnpm dev
```

The frontend will start at `http://localhost:3000`

## Running Both Services

### Option 1: Separate Terminal Windows

**Terminal 1 - Backend:**
```bash
cd backend
source venv/bin/activate  # Windows: venv\Scripts\activate
python main.py
```

**Terminal 2 - Frontend:**
```bash
# From root directory
pnpm dev
```

### Option 2: Using a Process Manager (Optional)

Install `concurrently` for simultaneous running:

```bash
pnpm install -D concurrently
```

Add to `package.json` scripts:
```json
{
  "scripts": {
    "dev:all": "concurrently \"cd backend && python main.py\" \"pnpm dev\""
  }
}
```

Then run:
```bash
pnpm dev:all
```

## Testing the Integration

1. **Start Backend:** `python backend/main.py`
2. **Start Frontend:** `pnpm dev`
3. **Open Browser:** `http://localhost:3000`

The dashboard should display:
- Real sensor data from your Excel file
- ML predictions from your TensorFlow model
- Live metrics and fault detection

## Troubleshooting

### Backend Issues

**"Module not found" errors:**
```bash
pip install -r requirements.txt
```

**Port 8000 already in use:**
```bash
# Use a different port
uvicorn main:app --host 0.0.0.0 --port 8001
```

**Model not loading:**
- Ensure `rotor_model.h5` exists in `backend/models/`
- Check file permissions
- Verify TensorFlow version compatibility

### Frontend Issues

**Cannot connect to backend:**
- Verify backend is running on port 8000
- Check `.env.local` configuration
- Look for CORS errors in browser console
- Verify `NEXT_PUBLIC_API_URL` is correct

**Dependencies not installing:**
```bash
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

## Production Deployment

### Backend (Example: Railway, Render, or Heroku)

1. Set environment variables:
   - `MODEL_PATH`: Path to rotor_model.h5
   - `DATA_PATH`: Path to sensor_data.xlsx

2. Deploy with:
```bash
uvicorn main:app --host 0.0.0.0 --port $PORT
```

### Frontend (Vercel)

```bash
# Push code to GitHub
git push origin main

# Import project in Vercel dashboard
# Set environment variable: NEXT_PUBLIC_API_URL=https://your-api.com
```

## File Descriptions

| File | Purpose |
|------|---------|
| `main.py` | FastAPI application with model loading and API endpoints |
| `requirements.txt` | Python package dependencies |
| `rotor_model.h5` | TensorFlow/Keras model (add your trained model) |
| `sensor_data.xlsx` | Historical sensor data (add your data) |
| `.env.local` | Frontend environment variables (local only) |

## Next Steps

1. ✅ Add your TensorFlow model (`rotor_model.h5`)
2. ✅ Add your sensor data (`sensor_data.xlsx`)
3. ✅ Start backend server
4. ✅ Start frontend server
5. ✅ View dashboard at `http://localhost:3000`

For issues or questions, check the logs in both terminal windows.
