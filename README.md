# IRP Retirement Planner

A comprehensive web application for managing Individual Retirement Pension (IRP) investments and retirement planning.

## Features

- 🔐 **User Authentication** - Secure JWT-based authentication
- 📊 **Portfolio Management** - Track and manage your investment portfolios
- 💰 **IRP Plan Comparison** - Compare IRP plans from various financial institutions
- 🎯 **Retirement Simulator** - Project your retirement savings with different scenarios
- 📈 **Data Visualization** - Interactive charts for portfolio analysis
- 🤖 **Personalized Recommendations** - Get IRP suggestions based on your risk profile

## Tech Stack

### Backend
- Node.js with Express.js
- PostgreSQL database
- JWT authentication
- RESTful API architecture

### Frontend
- EJS templates (server-side rendering)
- Vanilla JavaScript
- Chart.js for visualizations
- Responsive CSS

### Deployment
- Backend: Railway
- Frontend: Vercel

## Project Structure

```
irp-retirement-planner/
├── backend/                 # Node.js/Express API
│   ├── src/
│   │   ├── config/         # Database configuration
│   │   ├── controllers/    # Route handlers
│   │   ├── middleware/     # Auth & error handling
│   │   ├── models/         # Database models
│   │   ├── routes/         # API routes
│   │   ├── services/       # Business logic
│   │   └── utils/          # Helper functions
│   ├── migrations/         # Database migrations
│   ├── seeds/             # Sample data
│   └── server.js          # Entry point
│
├── frontend/               # EJS frontend
│   ├── public/
│   │   ├── css/           # Stylesheets
│   │   ├── js/            # Client-side JavaScript
│   │   └── images/        # Static assets
│   ├── views/
│   │   ├── partials/      # Reusable components
│   │   ├── pages/         # Main pages
│   │   └── layouts/       # Layout templates
│   └── app.js             # Frontend server
│
└── prd.txt                # Product Requirements Document
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- PostgreSQL (v13 or higher)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

4. Update the `.env` file with your database credentials and JWT secret.

5. Create the database:
```bash
createdb irp_planner
```

6. Run migrations:
```bash
npm run migrate
```

7. (Optional) Seed the database with sample IRP plans:
```bash
psql -d irp_planner -f seeds/irp_plans.sql
```

8. Start the backend server:
```bash
npm run dev
```

The backend API will be running at `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

4. Update the `.env` file with your API URL.

5. Start the frontend server:
```bash
npm run dev
```

The frontend will be running at `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user

### Portfolios
- `POST /api/portfolios` - Create portfolio
- `GET /api/portfolios` - Get user's portfolios
- `GET /api/portfolios/:id` - Get portfolio details
- `DELETE /api/portfolios/:id` - Delete portfolio
- `POST /api/portfolios/:id/assets` - Add asset to portfolio
- `GET /api/portfolios/:id/allocation` - Get asset allocation

### IRP Plans
- `GET /api/irp/plans` - List all IRP plans (with filters)
- `GET /api/irp/plans/:id` - Get plan details
- `GET /api/irp/recommendations` - Get personalized recommendations
- `POST /api/irp/compare` - Compare multiple plans
- `POST /api/irp/simulate` - Run retirement simulation

## Database Schema

See `backend/migrations/001_create_tables.sql` for the complete schema.

Key tables:
- `users` - User accounts
- `user_profiles` - User retirement profiles
- `portfolios` - Investment portfolios
- `assets` - Portfolio assets
- `irp_plans` - IRP plan data
- `user_irp_selections` - User's IRP selections
- `retirement_simulations` - Saved simulations

## Deployment

### Backend (Railway)

1. Create a new project on Railway
2. Add PostgreSQL database
3. Connect your GitHub repository
4. Set environment variables
5. Deploy

### Frontend (Vercel)

1. Create a new project on Vercel
2. Connect your GitHub repository
3. Set the root directory to `frontend`
4. Set environment variables
5. Deploy

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License

## Support

For support, please open an issue in the GitHub repository.
