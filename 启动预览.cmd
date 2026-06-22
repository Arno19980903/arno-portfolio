@echo off
cd /d "%~dp0"
start "Arno Portfolio Preview" /min "C:\Users\46826\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe" scripts\preview-server.mjs
start "" "http://localhost:4173"
