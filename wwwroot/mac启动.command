#!/bin/bash
echo "正在启动 DOTA2 选英雄辅助工具..."
echo ""

# 检查Python是否安装
if ! command -v python3 &> /dev/null; then
    echo "请先安装Python: https://www.python.org/downloads/"
    read -p "按回车键退出..."
    exit 1
fi

echo "请在浏览器访问: http://localhost:8000"
echo "按 Ctrl+C 停止服务器"
echo ""

python3 -m http.server 8000