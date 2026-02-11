@echo off
echo ============================================================
echo   Starting Rotor Fault Detection Dashboard
echo ============================================================
echo.

echo [1/2] Starting Backend Server...
start "Backend Server" cmd /k "python backend/main.py"
timeout /t 3 /nobreak > nul

echo [2/2] Starting Frontend Server...
start "Frontend Server" cmd /k "pnpm run dev"

echo.
echo ============================================================
echo   Both servers are starting in separate windows!
echo ============================================================
echo.
echo   Backend:  http://localhost:8000
echo   Frontend: http://localhost:3000
echo.
echo   To start the sensor simulator, run:
echo   start-simulator.bat
echo.
echo ============================================================

pause
