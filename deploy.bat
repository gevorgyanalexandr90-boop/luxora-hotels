@echo off
title Deploy LUXORA Hotels to Vercel
cd /d "%~dp0"
set LOG=%~dp0deploy-log.txt
echo ===== %date% %time% ===== > "%LOG%"
echo Folder: %cd% >> "%LOG%"

where node >> "%LOG%" 2>&1
if errorlevel 1 (
  echo NODE NOT FOUND >> "%LOG%"
  echo.
  echo  Node.js is not installed or not on PATH.
  echo  Install the LTS version from https://nodejs.org , restart the PC, then run this file again.
  echo.
  pause
  exit /b 1
)
node -v >> "%LOG%" 2>&1
call npm -v >> "%LOG%" 2>&1

echo.
echo  [1/2] Checking your Vercel login...
call npx --yes vercel@latest whoami >> "%LOG%" 2>&1
if errorlevel 1 (
  echo  You are not signed in. A browser window will open - sign in to Vercel, then come back here.
  echo.
  call npx --yes vercel@latest login
)

echo.
echo  [2/2] Building and deploying... this takes 1-2 minutes.
call npx --yes vercel@latest --prod --yes >> "%LOG%" 2>&1
echo.
type "%LOG%"
echo.
echo  ---------------------------------------------------------------
echo  If it worked, your live link is the "Production: https://..." line above.
echo  Everything is also saved in deploy-log.txt in this folder.
echo  ---------------------------------------------------------------
echo.
pause
