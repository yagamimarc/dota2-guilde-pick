@echo off
echo 正在启动 DOTA2 选英雄辅助工具...
echo.

:: 检查Python是否安装
python --version >nul 2>&1
if errorlevel 1 (
    echo 请先安装Python: https://www.python.org/downloads/
    pause
    exit /b 1
)

echo 请在浏览器访问: http://localhost:8000
echo 按 Ctrl+C 停止服务器
echo.

python -m http.server 8000