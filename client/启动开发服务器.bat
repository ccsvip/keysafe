@echo off
echo ================================
echo   KeySafe 开发服务器启动脚本
echo ================================
echo.
echo 正在启动开发服务器...
echo.
cd /d "%~dp0"
npm run dev
pause
