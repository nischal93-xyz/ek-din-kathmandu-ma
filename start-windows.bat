@echo off
title Ek Din Kathmandu Ma
cd /d "%~dp0"
if not exist "dist\index.html" (
  echo The game files are missing. Please make sure the "dist" folder is next to this file.
  pause
  exit /b 1
)
echo.
echo   Ek Din Kathmandu Ma - starting...
echo   Your browser will open in a moment. Keep this window open while you play.
echo   Close this window to stop the game.
echo.
set PORT=8642
where python >nul 2>nul
if %errorlevel%==0 (
  start "" http://localhost:%PORT%/
  python -m http.server %PORT% --directory dist
  goto :eof
)
where node >nul 2>nul
if %errorlevel%==0 (
  start "" http://localhost:%PORT%/
  node scripts\serve.mjs %PORT%
  goto :eof
)
rem No Python or Node: use the small PowerShell server that comes with this game
start "" http://localhost:%PORT%/
powershell -NoProfile -ExecutionPolicy Bypass -File "scripts\serve.ps1" -Port %PORT% -Root "%~dp0dist"
