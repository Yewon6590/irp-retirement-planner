#!/bin/bash

# IRP Retirement Planner - Quick Start Script
# This script helps you set up and run the application quickly

echo "🚀 IRP Retirement Planner - Quick Start"
echo "========================================"
echo ""

# Check if PostgreSQL is installed
if ! command -v psql &> /dev/null; then
    echo "❌ PostgreSQL is not installed. Please install it first."
    exit 1
fi

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install it first."
    exit 1
fi

echo "✅ Prerequisites check passed"
echo ""

# Database setup
echo "📊 Setting up database..."
createdb irp_planner 2>/dev/null || echo "Database already exists"

# Backend setup
echo "🔧 Setting up backend..."
cd backend

if [ ! -d "node_modules" ]; then
    echo "Installing backend dependencies..."
    npm install
fi

if [ ! -f ".env" ]; then
    echo "Creating backend .env file..."
    cat > .env << EOF
PORT=5000
NODE_ENV=development

# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=irp_planner
DB_USER=postgres
DB_PASSWORD=postgres

# JWT
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d

# CORS
FRONTEND_URL=http://localhost:3000
EOF
    echo "⚠️  Please update backend/.env with your PostgreSQL password"
fi

echo "Running migrations..."
node migrations/run.js

echo "Seeding IRP plans..."
psql -d irp_planner -f seeds/irp_plans.sql -q

cd ..

# Frontend setup
echo "🎨 Setting up frontend..."
cd frontend

if [ ! -d "node_modules" ]; then
    echo "Installing frontend dependencies..."
    npm install
fi

if [ ! -f ".env" ]; then
    echo "Creating frontend .env file..."
    cat > .env << EOF
PORT=3000
NODE_ENV=development
API_URL=http://localhost:5000
EOF
fi

cd ..

echo ""
echo "✅ Setup complete!"
echo ""
echo "📝 To start the application:"
echo ""
echo "Terminal 1 (Backend):"
echo "  cd backend && npm run dev"
echo ""
echo "Terminal 2 (Frontend):"
echo "  cd frontend && npm run dev"
echo ""
echo "Then open http://localhost:3000 in your browser"
echo ""
echo "📚 For more details, see SETUP.md"
