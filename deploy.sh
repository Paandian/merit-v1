#!/bin/bash
# =============================================================================
# Merit Skills Academy - Production Deployment Script
# =============================================================================
# Usage:
#   First time:  git clone https://github.com/Paandian/merit-v1.git /var/www/merit-v1
#                cd /var/www/merit-v1 && chmod +x deploy.sh && ./deploy.sh
#   Updates:     cd /var/www/merit-v1 && ./deploy.sh
# =============================================================================

set -e

APP_NAME="merit-v1"
APP_DIR="$(cd "$(dirname "$0")" && pwd)"
NODE_MIN_VERSION=20

echo ""
echo "========================================="
echo "  Deploying $APP_NAME"
echo "  Directory: $APP_DIR"
echo "========================================="
echo ""

# --- Pre-flight checks ---

# Check Node.js
if ! command -v node &> /dev/null; then
  echo "[ERROR] Node.js is not installed. Install Node.js >= $NODE_MIN_VERSION first."
  exit 1
fi

NODE_VERSION=$(node -v | sed 's/v//' | cut -d. -f1)
if [ "$NODE_VERSION" -lt "$NODE_MIN_VERSION" ]; then
  echo "[ERROR] Node.js v$NODE_MIN_VERSION+ required. Current: $(node -v)"
  exit 1
fi

# Check npm
if ! command -v npm &> /dev/null; then
  echo "[ERROR] npm is not installed."
  exit 1
fi

# Check PM2
if ! command -v pm2 &> /dev/null; then
  echo "[WARN] PM2 is not installed globally. Installing..."
  npm install -g pm2
fi

echo "[1/5] Pulling latest changes..."
cd "$APP_DIR"
git pull origin main

echo ""
echo "[2/5] Installing dependencies..."
npm ci --production=false

echo ""
echo "[3/5] Building for production..."
npx nuxt build

echo ""
echo "[4/5] Starting/restarting PM2 process..."
if pm2 describe "$APP_NAME" > /dev/null 2>&1; then
  pm2 restart "$APP_NAME"
  echo "  -> Restarted existing PM2 process: $APP_NAME"
else
  pm2 start ecosystem.config.cjs
  echo "  -> Started new PM2 process: $APP_NAME"
fi

echo ""
echo "[5/5] Saving PM2 process list..."
pm2 save

echo ""
echo "========================================="
echo "  Deployment complete!"
echo "  App: $APP_NAME"
echo "  URL: https://merit.edu.my/v1/"
echo "========================================="
echo ""
echo "Useful commands:"
echo "  pm2 status          - View process status"
echo "  pm2 logs $APP_NAME  - View application logs"
echo "  pm2 monit           - Real-time monitoring"
echo ""
