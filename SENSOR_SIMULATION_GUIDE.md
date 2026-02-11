# 🔧 Sensor Simulation Guide

## Overview
Since you don't have physical sensors, this guide explains how to simulate sensor data for the Rotor Fault Detection Dashboard.

---

## ✅ All Mock Data Removed
- ❌ No more random mock data generation
- ✅ Backend now requires real sensor data
- ✅ Proper error messages when data is missing
- ✅ Heuristic-based predictions when TensorFlow is unavailable

---

## 🚀 How to Simulate Sensors

### Step 1: Start the Sensor Simulator

Open a **new terminal** and run:

```bash
cd backend
python simulate_sensors.py
```

You'll see an interactive menu:

```
============================================================
  RotorGuard AI - Sensor Simulator
============================================================

  CONTINUOUS SIMULATION:
    1. Normal Operation (Healthy)
    2. Warning State (Slight Issues)
    3. Critical State (Major Faults)

  FAULT INJECTION:
    4. Inject 10 Warning Readings
    5. Inject 10 Critical Readings

  OTHER:
    6. Manual Input
    7. View Current Data Stats
    8. Clear All Data
    9. Exit

============================================================
```

---

## 📊 Simulation Modes Explained

### 1. **Normal Operation** (Option 1)
- Simulates healthy rotor operation
- Generates readings every 2 seconds
- **Sensor Ranges:**
  - Vibration X/Y: ~2.0 ± 0.5
  - Vibration Z: ~1.5 ± 0.3
  - Acoustic: ~75 ± 2 dB
  - Proximity: ~6.0 ± 0.1 mm
- **Dashboard will show:** Green status, high health score (90-95%)

**When to use:** Testing normal dashboard operation

---

### 2. **Warning State** (Option 2)
- Simulates slight deviations
- Generates readings every 2 seconds
- **Sensor Ranges:**
  - Vibration X/Y: ~5.0 ± 1.0
  - Vibration Z: ~3.0 ± 0.5
  - Acoustic: ~82 ± 3 dB
  - Proximity: ~6.5 ± 0.3 mm
- **Dashboard will show:** Yellow/Orange status, medium health score (70%)

**When to use:** Testing warning alerts and notifications

---

### 3. **Critical State** (Option 3)
- Simulates major faults
- Generates readings every 2 seconds
- **Sensor Ranges:**
  - Vibration X/Y: ~8.0 ± 2.0
  - Vibration Z: ~6.0 ± 1.0
  - Acoustic: ~95 ± 5 dB
  - Proximity: ~7.5 ± 1.0 mm
- **Dashboard will show:** Red status, low health score (40%)

**When to use:** Testing critical fault detection and emergency alerts

---

### 4. **Inject Warning Burst** (Option 4)
- Quickly adds 10 warning-level readings
- Useful for testing fault detection without waiting
- Takes ~5 seconds to complete

---

### 5. **Inject Critical Burst** (Option 5)
- Quickly adds 10 critical-level readings
- Simulates sudden fault occurrence
- Takes ~5 seconds to complete

---

### 6. **Manual Input** (Option 6)
- Enter custom sensor values
- Useful for testing specific scenarios
- You'll be prompted for each sensor value:
  ```
  Enter Vibration X (0-10): 7.5
  Enter Vibration Y (0-10): 7.2
  Enter Vibration Z (0-10): 5.8
  Enter Acoustic dB (60-100): 92
  Enter Proximity mm (5-8): 7.0
  ```

---

### 7. **View Stats** (Option 7)
- Shows statistics of current sensor data
- Displays total records, mean, std, min, max for each sensor

---

### 8. **Clear All Data** (Option 8)
- Deletes all sensor data
- Requires confirmation
- Use this to start fresh

---

## 🎯 Recommended Workflow

### For Testing the Dashboard:

1. **Start Backend Server** (if not already running):
   ```bash
   python backend/main.py
   ```

2. **Start Frontend** (if not already running):
   ```bash
   pnpm run dev
   ```

3. **Start Sensor Simulator** (new terminal):
   ```bash
   cd backend
   python simulate_sensors.py
   ```

4. **Select Option 1** (Normal Operation)
   - Let it run for 30-60 seconds to generate data
   - Open dashboard at http://localhost:3000
   - You should see live sensor feeds updating

5. **Test Fault Detection:**
   - Press `Ctrl+C` to stop normal simulation
   - Select **Option 5** (Inject Critical Burst)
   - Watch the dashboard update with critical alerts

6. **Test Recovery:**
   - Select **Option 1** again (Normal Operation)
   - Watch health score improve over time

---

## 📁 Data Storage

- **Location:** `backend/data/sensor_data.xlsx`
- **Format:** Excel file with columns:
  - timestamp
  - vibration_x
  - vibration_y
  - vibration_z
  - acoustic_db
  - proximity_mm
- **Max Records:** 100 (automatically keeps latest 100)
- **Auto-created:** Directory and file created automatically

---

## 🔄 How the System Works

```
┌─────────────────────┐
│ Sensor Simulator    │
│ (simulate_sensors)  │
└──────────┬──────────┘
           │
           │ Writes to
           ▼
┌─────────────────────┐
│ sensor_data.xlsx    │
└──────────┬──────────┘
           │
           │ Reads from
           ▼
┌─────────────────────┐
│ Backend API         │
│ (main.py)           │
└──────────┬──────────┘
           │
           │ HTTP API
           ▼
┌─────────────────────┐
│ Frontend Dashboard  │
│ (Next.js)           │
└─────────────────────┘
```

---

## ⚠️ Important Notes

1. **No Mock Data:** The backend will return HTTP 503 error if no sensor data exists
2. **Real-time Updates:** Dashboard polls the API every few seconds
3. **Data Persistence:** Sensor data persists between restarts
4. **Multiple Simulators:** Don't run multiple simulators simultaneously (file conflicts)

---

## 🐛 Troubleshooting

### "No sensor data available" error
**Solution:** Run the simulator and generate some data first

### Dashboard shows empty charts
**Solution:** 
1. Check if `backend/data/sensor_data.xlsx` exists
2. Run simulator to generate data
3. Refresh the dashboard

### Simulator won't start
**Solution:**
1. Make sure you're in the `backend` directory
2. Check if pandas and openpyxl are installed:
   ```bash
   pip install pandas openpyxl numpy
   ```

### Data not updating in dashboard
**Solution:**
1. Check if backend server is running
2. Check browser console for API errors
3. Verify simulator is actually writing data (check file timestamp)

---

## 💡 Tips for Presentations

1. **Start with Normal:** Begin demo with normal operation
2. **Inject Fault:** Use Option 5 to create dramatic fault scenario
3. **Show Recovery:** Switch back to normal to show system recovery
4. **Use Manual Input:** For specific demo scenarios, use manual input for precise control

---

## 📊 Sensor Value Reference

### Normal Operation Thresholds:
- Vibration (avg): < 3.0
- Acoustic: < 80 dB
- Proximity: 5.5 - 6.5 mm

### Warning Thresholds:
- Vibration (avg): 3.0 - 6.0
- Acoustic: 80 - 85 dB
- Proximity: outside normal range

### Critical Thresholds:
- Vibration (avg): > 6.0
- Acoustic: > 85 dB
- Proximity: significantly outside normal range

---

## 🎓 Next Steps

1. Run the simulator in normal mode
2. Open the dashboard and verify data is flowing
3. Experiment with different states
4. Try manual input for custom scenarios
5. Use fault injection for testing alerts

**Happy Simulating! 🚀**
