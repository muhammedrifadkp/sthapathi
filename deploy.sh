#!/bin/bash
# =============================================================
# deploy.sh — Full VPS deployment + fix script for sthapathi.co.in
# Run as root on VPS: bash deploy.sh
# =============================================================

set -e  # Exit immediately on any error

# ── CONFIG — adjust these paths if your setup differs ──────
PROJECT_ROOT="/var/www/sthapathi"
SERVER_DIR="$PROJECT_ROOT/server"
CLIENT_DIR="$PROJECT_ROOT/client"
NGINX_CONF="/etc/nginx/sites-available/sthapathi"
NGINX_ENABLED="/etc/nginx/sites-enabled/sthapathi"
PM2_LOG_DIR="/var/log/pm2"

echo ""
echo "======================================================"
echo "  Sthapathi VPS Deployment & Fix Script"
echo "======================================================"
echo ""

# ── STEP 1: Create upload directories ──────────────────────
echo "📁 [1/8] Creating upload directories..."
mkdir -p "$SERVER_DIR/public/uploads/cv"
mkdir -p "$SERVER_DIR/public/uploads/images"
touch "$SERVER_DIR/public/uploads/cv/.gitkeep"
touch "$SERVER_DIR/public/uploads/images/.gitkeep"

# Fix permissions so Node.js (and www-data) can read/write
chown -R www-data:www-data "$SERVER_DIR/public/uploads" 2>/dev/null || true
chmod -R 755 "$SERVER_DIR/public/uploads"
echo "   ✅ Upload directories ready"

# ── STEP 2: Create PM2 log directory ───────────────────────
echo "📝 [2/8] Setting up PM2 log directory..."
mkdir -p "$PM2_LOG_DIR"
echo "   ✅ PM2 log directory: $PM2_LOG_DIR"

# ── STEP 3: Install server dependencies ────────────────────
echo "📦 [3/8] Installing server dependencies..."
cd "$SERVER_DIR"
npm install --omit=dev
echo "   ✅ Server dependencies installed"

# ── STEP 4: Run database migrations ────────────────────────
echo "🗄️  [4/8] Running database migrations..."
cd "$SERVER_DIR"
npm run migrate
echo "   ✅ Migrations complete"

# ── STEP 5: Build frontend ──────────────────────────────────
echo "🔨 [5/8] Building React frontend..."
cd "$CLIENT_DIR"
npm install
npm run build
echo "   ✅ Frontend built → $CLIENT_DIR/dist"

# ── STEP 6: Install + configure Nginx ──────────────────────
echo "🌐 [6/8] Setting up Nginx..."

# Copy our nginx config (the file from git repo)
cp "$PROJECT_ROOT/nginx/sthapathi.conf" "$NGINX_CONF"

# Enable site
if [ ! -L "$NGINX_ENABLED" ]; then
  ln -s "$NGINX_CONF" "$NGINX_ENABLED"
  echo "   ✅ Nginx site enabled"
else
  echo "   ✔  Nginx site already enabled"
fi

# Test and reload
nginx -t && nginx -s reload
echo "   ✅ Nginx reloaded"

# ── STEP 7: Start/Restart PM2 ──────────────────────────────
echo "🚀 [7/8] Starting application with PM2..."
cd "$SERVER_DIR"

# Stop old process if running
pm2 delete sthapathi-api 2>/dev/null || true

# Start fresh with ecosystem config
pm2 start ecosystem.config.js --env production
pm2 save
echo "   ✅ PM2 process started"

# ── STEP 8: Health check ───────────────────────────────────
echo "🏥 [8/8] Health check..."
sleep 3

if curl -s -o /dev/null -w "%{http_code}" http://localhost:5000 | grep -q "200"; then
  echo "   ✅ API is responding on port 5000"
else
  echo "   ⚠️  API not responding — check: pm2 logs sthapathi-api"
fi

echo ""
echo "======================================================"
echo "  ✅ Deployment complete!"
echo ""
echo "  Useful commands:"
echo "    pm2 list                  — check process status"
echo "    pm2 logs sthapathi-api    — view live logs"
echo "    pm2 monit                 — live CPU/memory monitor"
echo "    nginx -t                  — test nginx config"
echo "    nginx -s reload           — reload nginx"
echo "    npm run migrate           — run DB migrations"
echo "======================================================"
