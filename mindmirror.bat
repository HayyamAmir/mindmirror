
@echo off
cd /d "%~dp0"

start "MindMirror Server" cmd /k "cd /d ""%~dp0"" && npm start"

timeout /t 7 /nobreak >nul

start "" "http://localhost:5000"

exit

