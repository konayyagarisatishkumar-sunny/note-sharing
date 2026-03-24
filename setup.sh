#!/bin/bash
# Setup Script for NoteShare Application
# Run this from the notes sharing directory

echo "🚀 NoteShare - Full Stack Setup"
echo "================================"

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install it from https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo "✅ npm version: $(npm --version)"
echo ""

# Install Backend
echo "📦 Installing Backend Dependencies..."
cd backend
npm install
if [ $? -ne 0 ]; then
    echo "❌ Backend installation failed"
    exit 1
fi
echo "✅ Backend dependencies installed"
cd ..

# Install Frontend
echo ""
echo "📦 Installing Frontend Dependencies..."
cd frontend
npm install
if [ $? -ne 0 ]; then
    echo "❌ Frontend installation failed"
    exit 1
fi
echo "✅ Frontend dependencies installed"
cd ..

echo ""
echo "✅ Setup Complete!"
echo ""
echo "🎯 Next Steps:"
echo "=============="
echo ""
echo "Terminal 1 - Start Backend:"
echo "  cd backend && npm start"
echo ""
echo "Terminal 2 - Start Frontend:"
echo "  cd frontend && npm start"
echo ""
echo "🔑 Demo Credentials:"
echo "  Username: sati"
echo "  Password: password12345"
echo ""
echo "🌐 Application URL: http://localhost:3000"
echo ""
echo "📚 Documentation: Check README.md or PROJECT_SUMMARY.md"
echo ""
