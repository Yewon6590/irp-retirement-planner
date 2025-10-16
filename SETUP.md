# Quick Setup Guide

## Prerequisites
- Node.js v16+ installed
- PostgreSQL installed and running
- Terminal/Command line access

## Step-by-Step Setup

### 1. Database Setup

```bash
# Create the database
createdb irp_planner

# Or using psql
psql -U postgres
CREATE DATABASE irp_planner;
\q
```

### 2. Backend Setup

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file
cat > .env << EOF
PORT=5000
NODE_ENV=development

# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=irp_planner
DB_USER=postgres
DB_PASSWORD=your_postgres_password

# JWT
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d

# CORS
FRONTEND_URL=http://localhost:3000
EOF

# Run migrations
npm run migrate

# Seed IRP plans data
psql -d irp_planner -f seeds/irp_plans.sql

# Start backend server
npm run dev
```

Backend should now be running at http://localhost:5000

### 3. Frontend Setup

Open a new terminal window:

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Create .env file
cat > .env << EOF
PORT=3000
NODE_ENV=development
API_URL=http://localhost:5000
EOF

# Start frontend server
npm run dev
```

Frontend should now be running at http://localhost:3000

### 4. Test the Application

1. Open your browser and go to http://localhost:3000
2. Click "회원가입" (Register) to create an account
3. Fill in the registration form
4. After registration, you'll be redirected to the dashboard
5. Explore the features:
   - Dashboard: View your portfolio summary
   - IRP 플랜: Browse and compare IRP plans
   - 시뮬레이터: Run retirement simulations
   - 포트폴리오: Manage your investment portfolios

## Troubleshooting

### Database Connection Error
- Make sure PostgreSQL is running
- Check your database credentials in backend/.env
- Verify the database exists: `psql -l | grep irp_planner`

### Port Already in Use
- Backend: Change PORT in backend/.env
- Frontend: Change PORT in frontend/.env

### Migration Errors
- Drop and recreate the database:
  ```bash
  dropdb irp_planner
  createdb irp_planner
  cd backend && npm run migrate
  ```

### Module Not Found
- Delete node_modules and reinstall:
  ```bash
  rm -rf node_modules package-lock.json
  npm install
  ```

## Default Test Data

After seeding, you'll have 16 sample IRP plans from various Korean financial institutions including:
- 삼성증권
- 미래에셋증권
- NH투자증권
- KB증권
- 한국투자증권
- 신한금융투자
- 하나금융투자

## Next Steps

1. Customize the IRP plans data in `backend/seeds/irp_plans.sql`
2. Add your own styling in `frontend/public/css/style.css`
3. Implement additional features like:
   - Email notifications
   - PDF report generation
   - Social sharing
   - Mobile app

## Production Deployment

See README.md for deployment instructions to Railway (backend) and Vercel (frontend).
