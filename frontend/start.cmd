@echo off
REM filepath: c:\Users\Kanz Nazakath\OneDrive\文件\energy-recommender(Kanz)\frontend\start.cmd
REM This batch file starts the React development server
REM Make sure you're in the frontend directory

echo Starting Energy Recommender Frontend...
echo.
echo Checking if npm is installed...
where npm >nul 2>nul
if %errorlevel% neq 0 (
    echo ERROR: npm not found. Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo npm found. Starting React development server...
echo.
echo Opening http://localhost:3000 in your browser...
timeout /t 2
start http://localhost:3000

REM Run React with proper environment setup
set SKIP_PREFLIGHT_CHECK=true
set PORT=3000
npx react-scripts start

pause