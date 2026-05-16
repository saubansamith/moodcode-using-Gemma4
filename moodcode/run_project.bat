@echo off
echo Starting MoodCode AI...

start cmd /k "echo Starting Backend... && cd server && npm install && npm start"
start cmd /k "echo Starting Frontend... && cd client && npm install && npm run dev"

echo.
echo Backend will run on http://localhost:3001
echo Frontend will run on http://localhost:3000
echo.
echo Ensure Ollama is running with: ollama run gemma4:e2b
pause
