# Quickstart Guide - Rotor Fault Detection System

## 5-Minute Setup

### Prerequisites
- Python 3.9+
- Node.js 18+
- Your model file: `rotor_model.h5`
- Your data file: `sensor_data.xlsx`

### Step 1: Backend Setup (2 minutes)

**Windows:**
```bash
# Double-click this file
start-backend.bat
```

**macOS/Linux:**
```bash
chmod +x start-backend.sh
./start-backend.sh
```

**Manual:**
```bash
cd backend
python -m venv venv

# Windows
venv\Scripts\activate

# macOS/Linux
source venv/bin/activate

pip install -r requirements.txt
python main.py
```

The backend will start at `http://localhost:8000`

### Step 2: Add Your Files (30 seconds)

1. Place `rotor_model.h5` in `backend/models/`
2. Place `sensor_data.xlsx` in `backend/data/`

The backend will automatically load them on restart.

### Step 3: Frontend Setup (2 minutes)

**Terminal 2:**
```bash
# From the root directory
pnpm install
pnpm dev
```

Frontend will start at `http://localhost:3000`

### Done! 

Open your browser to `http://localhost:3000` and see your dashboard live!

---

## API Endpoints Reference

### Available Endpoints

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/` | GET | Health check |
| `/health` | GET | Detailed status |
| `/get-latest` | GET | Latest sensor data + predictions |
| `/predict` | GET | Single prediction |
| `/data-summary` | GET | Data statistics |
| `/logs` | GET | System logs |

### Example Requests

**Get Latest Data:**
```bash
curl http://localhost:8000/get-latest
```

**Single Prediction:**
```bash
curl "http://localhost:8000/predict?vibration_x=5&vibration_y=4&vibration_z=3&acoustic_db=80&proximity_mm=6"
```

**Get Data Summary:**
```bash
curl http://localhost:8000/data-summary
```

---

## Environment Configuration

### Frontend (.env.local)

Create `.env.local` in the root directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_REFRESH_INTERVAL=5000
```

### Backend (.env)

Create `backend/.env`:

```env
HOST=0.0.0.0
PORT=8000
DEBUG=true
MODEL_PATH=models/rotor_model.h5
DATA_PATH=data/sensor_data.xlsx
```

---

## Expected Data Format

### Excel File (sensor_data.xlsx)

Your Excel file should contain these columns:

```
| vibration_x | vibration_y | vibration_z | acoustic_db | proximity_mm | timestamp       |
|-------------|-------------|-------------|-------------|--------------|-----------------|
| 4.5         | 3.2         | 2.1         | 78.5        | 6.2          | 2024-01-01 10:00|
| 5.1         | 3.8         | 2.3         | 79.2        | 6.1          | 2024-01-01 11:00|
| ...         | ...         | ...         | ...         | ...          | ...             |
```

**Required Columns:**
- `vibration_x` (float) - X-axis vibration
- `vibration_y` (float) - Y-axis vibration
- `vibration_z` (float) - Z-axis vibration
- `acoustic_db` (float) - Acoustic frequency in dB
- `proximity_mm` (float) - Proximity/gap in mm

Additional columns are ignored but not harmful.

### Model File (rotor_model.h5)

- **Type:** TensorFlow/Keras model
- **Format:** .h5 (HDF5)
- **Input:** 5 features (vibration_x, y, z, acoustic_db, proximity_mm)
- **Output:** Fault classification (softmax with 5 classes)
- **Classes:** Normal, Misalignment, Bearing Wear, Unbalance, Looseness

---

## Troubleshooting

### "Address already in use"
Backend port 8000 is taken. Kill the process or use a different port:

```bash
# Windows
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :8000
kill -9 <PID>
```

### "Module not found" (Python)
Reinstall dependencies:

```bash
cd backend
source venv/bin/activate  # or: venv\Scripts\activate
pip install --force-reinstall -r requirements.txt
```

### "Cannot connect to backend" (Frontend)
1. Check if backend is running: `http://localhost:8000`
2. Verify `.env.local` has correct `NEXT_PUBLIC_API_URL`
3. Check browser console for CORS errors
4. Ensure both are on same network

### Model not loading
1. Check file exists: `backend/models/rotor_model.h5`
2. Ensure it's a valid TensorFlow/Keras model
3. Check backend logs for errors
4. Try converting model to latest TF format

### Missing columns in Excel
1. Add required columns to your Excel file
2. Restart backend to reload data
3. Check column names match exactly (case-sensitive)

---

## Next Steps

1. [Customize the Dashboard](#customize-dashboard)
2. [Deploy to Production](#production-deployment)
3. [Add Authentication](#add-authentication)

### Customize Dashboard

Edit component files in `components/dashboard/`:
- `header.tsx` - Header and connection status
- `hero-kpis.tsx` - KPI cards and metrics
- `sensor-feeds.tsx` - Charts and visualizations
- `sensor-lifecycle-table.tsx` - Hardware management
- `diagnostic-log.tsx` - System logs

### Production Deployment

Backend:
```bash
uvicorn main:app --host 0.0.0.0 --port 8000
```

Frontend:
```bash
pnpm build
pnpm start
```

### Add Authentication

Update `main.py` with authentication middleware and `page.tsx` with login components.

---

## File Structure

```
rotor-project/
├── backend/
│   ├── main.py              ← FastAPI server
│   ├── requirements.txt      ← Python packages
│   ├── models/
│   │   └── rotor_model.h5   ← Your TensorFlow model
│   └── data/
│       └── sensor_data.xlsx ← Your sensor data
├── app/
│   ├── page.tsx             ← Main dashboard
│   └── layout.tsx
├── components/
│   └── dashboard/           ← Dashboard components
├── .env.local               ← Frontend config
├── SETUP.md                 ← Full setup guide
├── QUICKSTART.md            ← This file
├── start-backend.bat        ← Windows startup
└── start-backend.sh         ← Unix startup
```

---

Need help? Check `SETUP.md` for detailed instructions.
