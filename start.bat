@echo off
echo Menyalakan Backend Python (FastAPI) dan Frontend Next.js...
start "Backend FastAPI (Port 8000)" cmd /k "cd /d %~dp0backend && .\venv\Scripts\uvicorn.exe main:app --reload --port 8000"
start "Frontend Next.js (Port 3000)" cmd /k "cd /d %~dp0frontend && npm.cmd run dev"
echo.
echo Keduanya sedang berjalan!
echo - Frontend: http://localhost:3000
echo - Backend : http://127.0.0.1:8000/docs
pause
