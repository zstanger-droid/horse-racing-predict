@echo off
REM Proxy Server Starter Script for Windows
REM This script helps you start the proxy server with proper configuration

echo.
echo Starting Racing API Proxy Server
echo.

REM Check if proxy-server.js exists
if not exist "proxy-server.js" (
    echo Error: proxy-server.js not found in current directory
    echo Make sure you're in the project root directory
    pause
    exit /b 1
)

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo Error: Node.js is not installed
    echo Install Node.js from https://nodejs.org
    pause
    exit /b 1
)

REM Check if .env file exists, if not create it
if not exist ".env" (
    echo Creating .env file with proxy configuration...
    (
        echo # Proxy Configuration
        echo VITE_USE_PROXY=true
        echo VITE_PROXY_URL=http://localhost:3001/api
        echo.
        echo # Note: After creating this file, restart your Spark app!
    ) > .env
    echo Created .env file
    echo.
    echo IMPORTANT: You must restart your Spark app for changes to take effect!
    echo.
)

REM Get port from environment or use default
if "%PORT%"=="" set PORT=3001

echo Configuration:
echo    Port: %PORT%
echo    API: https://api.theracingapi.com/v1
echo.
echo Keep this window open while using the app
echo Press Ctrl+C to stop the server
echo.
echo ========================================
echo.

REM Start the proxy server
node proxy-server.js

pause
