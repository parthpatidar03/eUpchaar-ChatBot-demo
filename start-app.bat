@echo off
echo ========================================
echo Starting eSathi Medical Chatbot
echo ========================================
echo.
echo Starting all services...
echo.

start "AI Service" cmd /k "cd ai-service && venv\Scripts\activate && python app.py"
timeout /t 3 /nobreak >nul

start "Backend Server" cmd /k "cd server && npm start"
timeout /t 3 /nobreak >nul

start "Frontend" cmd /k "cd client && npm run dev"

echo.
echo ========================================
echo ✅ All services started!
echo ========================================
echo.
echo AI Service:  http://localhost:8000
echo Backend:     http://localhost:5000  
echo Frontend:    http://localhost:3000
echo.
echo Open http://localhost:3000 in your browser
echo.
echo Press any key to stop all services...
pause >nul

taskkill /FI "WindowTitle eq AI Service*" /T /F
taskkill /FI "WindowTitle eq Backend Server*" /T /F
taskkill /FI "WindowTitle eq Frontend*" /T /F
