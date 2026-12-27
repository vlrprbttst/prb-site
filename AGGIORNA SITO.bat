@echo off
title Aggiorna il sito PRB
chcp 65001 >nul
cd /d "%~dp0"
where node >nul 2>nul || (echo Manca Node.js. Scrivi a Claude. & pause & exit /b 1)
node tools\aggiorna.mjs %*
echo.
pause
