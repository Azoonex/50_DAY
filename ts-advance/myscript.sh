#!/bin/bash

read -p "Please select number" NUM

if [ "$NUM" -gt 10 ]; then
    echo "10"
elif [ "$NUM" -eq 10 ]; then
    echo "10"
else
    echo "3"
fi
