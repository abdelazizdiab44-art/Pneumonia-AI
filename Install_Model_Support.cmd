@echo off
setlocal
cd /d "%~dp0"
if not exist ".venv\Scripts\python.exe" (
    python -m venv .venv
    if errorlevel 1 goto failed
)
".venv\Scripts\python.exe" -m pip install -r requirements.txt
if errorlevel 1 goto failed
echo Ready. Close Launch.cmd if it is open and run it again.
pause
exit /b 0
:failed
echo Model support could not be installed. See the error above.
pause
exit /b 1
