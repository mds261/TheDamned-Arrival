@echo off
cd /d "%~dp0game"
echo Starting The Damned - Arrival...
start "" "http://127.0.0.1:8137/"
node serve.mjs
if errorlevel 1 pause
