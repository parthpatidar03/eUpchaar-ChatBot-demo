@echo off
echo ========================================
echo eSathi - EUpchaar Medical Chatbot
echo Quick Start Script
echo ========================================
echo.

echo [1/3] Installing Frontend Dependencies...
cd client
call npm install
echo ✅ Frontend dependencies installed
echo.

echo [2/3] Installing Backend Dependencies...
cd ../server
call npm install
echo ✅ Backend dependencies installed
echo.

echo [3/3] Installing AI Service Dependencies...
cd ../ai-service
python -m venv venv
call venv\Scripts\activate
pip install -r requirements.txt
echo ✅ AI Service dependencies installed
echo.

echo ========================================
echo ⚠️  IMPORTANT: Setup Complete!
echo ========================================
echo.
echo Next steps:
echo 1. Get your Gemini API key from: https://makersuite.google.com/app/apikey
echo 2. Create ai-service\.env file and add: GEMINI_API_KEY=your_key_here
echo 3. Run the app using start-app.bat
echo.
pause
