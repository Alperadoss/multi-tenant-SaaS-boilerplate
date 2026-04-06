#!/bin/bash

echo "Starting resource monitoring..."
echo "Press Ctrl+C to stop monitoring"

while true; do
    echo "----------------------------------------"
    date
    echo "Memory Usage:"
    free -h
    echo ""
    echo "CPU Usage:"
    top -bn1 | head -n 3
    echo ""
    echo "Node.js Process Memory:"
    ps aux | grep node | grep -v grep
    echo ""
    echo "Swap Usage:"
    swapon --show
    echo "----------------------------------------"
    sleep 5
done 