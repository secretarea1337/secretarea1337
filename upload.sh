#!/bin/sh
cd "$(dirname "$0")" && git init && git add . && git commit -m "New profile README" && git branch -M main && git remote add origin https://github.com/secretarea1337/secretarea1337.git && git push -u origin main
