@echo off
title LUXORA Hotels - local server
cd /d "%~dp0"
set LOG=%~dp0start-log.txt
echo ===== %date% %time% ===== > "%LOG%"
where node >> "%LOG%" 2>&1
if errorlevel 1 (
  echo NODE NOT FOUND >> "%LOG%"
  echo  Node.js is not installed or not on PATH. Install LTS from https://nodejs.org and restart the PC.
  echo  Meanwhile you can double-click LUXORA-Hotels-Demo.html to view the site.
  pause
  exit /b 1
)
node -v >> "%LOG%" 2>&1
if not exist node_modules (
  echo  Installing dependencies, please wait...
  call npm install >> "%LOG%" 2>&1
  if errorlevel 1 (
    echo  npm install failed. Details in start-log.txt
    type "%LOG%"
    pause
    exit /b 1
  )
)
echo  Starting LUXORA Hotels... your browser will open at http://localhost:5173
echo  Keep this window open while you use the site.
call npm run dev
echo.
echo  The server stopped. Details above.
pause
