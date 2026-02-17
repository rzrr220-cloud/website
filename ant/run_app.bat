@echo off
title Campus Navigation System
echo Starting server...
echo.
echo Please wait while the browser opens...
echo.

:: Open browser after a slight delay to ensure server is ready
timeout /t 2 >nul
start http://localhost:8000

:: Start Python server
python -m http.server 8000

pause
