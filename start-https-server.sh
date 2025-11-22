#!/bin/bash

# Hamrabazar HTTPS Server Startup Script with PM2
# This script starts both the Next.js app and configures HTTPS via Nginx

echo "🚀 Starting Hamrabazar HTTPS Server with PM2..."

# Check if PM2 is installed
if ! command -v pm2 &> /dev/null; then
    echo "📦 Installing PM2..."
    npm install -g pm2
fi

# Stop any existing PM2 processes
echo "🛑 Stopping existing PM2 processes..."
pm2 delete hamrabazar 2>/dev/null || true

# Start Next.js app with PM2 on port 3002
echo "📦 Starting Next.js development server on port 3002..."
cd ../nextjs-hamrabazar
pm2 start npm --name "hamrabazar" -- run dev -- -p 3002
sleep 5

# Check if Nginx is running
if ! systemctl is-active --quiet nginx; then
    echo "🔒 Starting Nginx with HTTPS configuration..."
    sudo systemctl start nginx
    sleep 2
else
    echo "✅ Nginx is already running"
fi

# Test HTTPS connection
echo "🔍 Testing HTTPS connection..."
curl -I https://localhost --insecure --max-time 5 > /dev/null 2>&1
if [ $? -eq 0 ]; then
    echo "✅ HTTPS server is running successfully!"
    echo "🌐 Access your app at: https://localhost"
    echo ""
    echo "📋 Server Information:"
    echo "   - HTTPS URL: https://localhost"
    echo "   - HTTP redirects to HTTPS"
    echo "   - Self-signed SSL certificate"
    echo "   - Reverse proxy to port 3002 (via PM2)"
    echo "   - Process managed by PM2"
    echo ""
    echo "⚠️  Note: Browser will show security warning for self-signed certificate"
    echo "   Click 'Advanced' > 'Proceed to localhost (unsafe)' to continue"
    echo ""
    echo "🛑 To stop the server:"
    echo "   pm2 stop hamrabazar"
    echo "   pm2 delete hamrabazar"
    echo "   sudo systemctl stop nginx"
    echo ""
    echo "📊 PM2 Commands:"
    echo "   pm2 list              # Show running processes"
    echo "   pm2 logs hamrabazar   # View logs"
    echo "   pm2 restart hamrabazar # Restart app"
else
    echo "❌ HTTPS connection failed"
    echo "🔧 Check PM2 status: pm2 list"
    echo "🔧 Check PM2 logs: pm2 logs hamrabazar"
    echo "🔧 Check Nginx configuration"
fi