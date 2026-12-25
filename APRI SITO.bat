@echo off
title Sito PRB
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo.
  echo   Manca Node.js. Si scarica gratis da https://nodejs.org
  echo.
  pause
  exit /b 1
)
node tools\serve.mjs
if errorlevel 1 pause
