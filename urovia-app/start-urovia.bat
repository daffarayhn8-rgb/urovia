@echo off
title UROVIA AI Medical Learning Server
echo Menjalankan server UROVIA pada http://127.0.0.1:8765/ ...
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0server.ps1"
pause
