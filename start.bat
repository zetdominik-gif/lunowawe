@echo off
setlocal
cd /d "%~dp0"
where py >nul 2>nul
if not errorlevel 1 (
  start "muse — local server" cmd /k "py -m http.server 8765 --bind 127.0.0.1"
) else (
  where python >nul 2>nul
  if errorlevel 1 goto no_python
  start "muse — local server" cmd /k "python -m http.server 8765 --bind 127.0.0.1"
)
timeout /t 2 /nobreak >nul
start "" "http://127.0.0.1:8765"
exit /b 0

:no_python
echo Python was not found. Install Python and run this file again.
pause
exit /b 1
