@echo off
cd /d "%~dp0.."
call node_modules\.bin\next.cmd dev --hostname 127.0.0.1 --port 3000
