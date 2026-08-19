@echo off
setlocal
if not exist node_modules (
  echo Installing dependencies...
  npm install
)
if not exist data\hotwheels.db (
  echo Initializing database...
  npm run db:init
)
echo Starting Hot Wheels Stock Monitor...
npm run dev
