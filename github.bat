@echo off
title Upload LUXORA Hotels to GitHub
cd /d "%~dp0"
set LOG=%~dp0github-log.txt
set REPO=https://github.com/gevorgyanalexandr90-boop/luxora-hotels.git
echo ===== %date% %time% ===== > "%LOG%"

where git >> "%LOG%" 2>&1
if errorlevel 1 (
  echo GIT NOT FOUND >> "%LOG%"
  echo.
  echo  Git is not installed. Download it from https://git-scm.com/download/win
  echo  Install with the default options, then run this file again.
  echo.
  pause
  exit /b 1
)
git --version >> "%LOG%" 2>&1

if not exist .git (
  git init >> "%LOG%" 2>&1
)
git config user.name >nul 2>&1 || git config user.name "gevorgyanalexandr90-boop"
git config user.email >nul 2>&1 || git config user.email "gevorgyanalexandr90-boop@users.noreply.github.com"

git add -A >> "%LOG%" 2>&1
git commit -m "LUXORA Hotels: premium hotel booking front-end (React, Vite, Tailwind)" >> "%LOG%" 2>&1
git branch -M main >> "%LOG%" 2>&1
git remote remove origin >nul 2>&1
git remote add origin %REPO% >> "%LOG%" 2>&1

echo.
echo  Uploading to GitHub... If a GitHub sign-in window opens, choose "Sign in with your browser".
echo.
git push -u origin main >> "%LOG%" 2>&1
if errorlevel 1 (
  echo  PUSH FAILED >> "%LOG%"
  echo  Upload failed. Details:
  type "%LOG%"
) else (
  echo  Done! Your code is at https://github.com/gevorgyanalexandr90-boop/luxora-hotels
)
echo.
pause
