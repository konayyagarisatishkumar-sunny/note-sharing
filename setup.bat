@echo off
REM Setup Script for NoteShare Application (Windows)
REM Run this from the notes sharing directory

echo.
echo 🚀 NoteShare - Full Stack Setup
echo ================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js is not installed. Please install it from https://nodejs.org/
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
echo ✅ Node.js version: %NODE_VERSION%

for /f "tokens=*" %%i in ('npm --version') do set NPM_VERSION=%%i
echo ✅ npm version: %NPM_VERSION%
echo.

REM Install Backend
echo 📦 Installing Backend Dependencies...
pushd backend
call npm install
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Backend installation failed
    pause
    exit /b 1
)
echo ✅ Backend dependencies installed
popd

REM Install Frontend
echo.
echo 📦 Installing Frontend Dependencies...
pushd frontend
call npm install
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Frontend installation failed
    pause
    exit /b 1
)
echo ✅ Frontend dependencies installed
popd

echo.
echo ✅ Setup Complete!
echo.
echo 🎯 Next Steps:
echo ==============
echo.
echo Terminal 1 - Start Backend:
echo   cd backend ^&^& npm start
echo.
echo Terminal 2 - Start Frontend:
echo   cd frontend ^&^& npm start
echo.
echo 🔑 Demo Credentials:
echo   Username: sati
echo   Password: password12345
echo.
echo 🌐 Application URL: http://localhost:3000
echo.
echo 📚 Documentation: Check README.md or PROJECT_SUMMARY.md
echo.
pause
