-- Users table
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  date_of_birth DATE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- User profiles table
CREATE TABLE IF NOT EXISTS user_profiles (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  current_age INTEGER,
  retirement_age INTEGER DEFAULT 65,
  risk_tolerance VARCHAR(50) CHECK (risk_tolerance IN ('conservative', 'moderate', 'aggressive')),
  desired_monthly_income DECIMAL(12,2),
  current_savings DECIMAL(12,2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Portfolios table
CREATE TABLE IF NOT EXISTS portfolios (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  total_value DECIMAL(12,2) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Assets table
CREATE TABLE IF NOT EXISTS assets (
  id SERIAL PRIMARY KEY,
  portfolio_id INTEGER REFERENCES portfolios(id) ON DELETE CASCADE,
  asset_type VARCHAR(100) NOT NULL,
  asset_name VARCHAR(255) NOT NULL,
  current_value DECIMAL(12,2) NOT NULL,
  allocation_percentage DECIMAL(5,2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- IRP Plans table
CREATE TABLE IF NOT EXISTS irp_plans (
  id SERIAL PRIMARY KEY,
  provider_name VARCHAR(255) NOT NULL,
  plan_name VARCHAR(255) NOT NULL,
  plan_type VARCHAR(100),
  management_fee DECIMAL(5,2),
  historical_return DECIMAL(5,2),
  min_contribution DECIMAL(10,2),
  max_contribution DECIMAL(10,2),
  risk_level VARCHAR(50) CHECK (risk_level IN ('low', 'medium', 'high')),
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- User IRP selections table
CREATE TABLE IF NOT EXISTS user_irp_selections (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  irp_plan_id INTEGER REFERENCES irp_plans(id) ON DELETE CASCADE,
  monthly_contribution DECIMAL(10,2),
  start_date DATE,
  status VARCHAR(50) DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Retirement simulations table
CREATE TABLE IF NOT EXISTS retirement_simulations (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  simulation_name VARCHAR(255),
  monthly_contribution DECIMAL(10,2),
  years_to_retirement INTEGER,
  expected_return DECIMAL(5,2),
  projected_value DECIMAL(12,2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX idx_portfolios_user_id ON portfolios(user_id);
CREATE INDEX idx_assets_portfolio_id ON assets(portfolio_id);
CREATE INDEX idx_user_profiles_user_id ON user_profiles(user_id);
CREATE INDEX idx_user_irp_selections_user_id ON user_irp_selections(user_id);
CREATE INDEX idx_retirement_simulations_user_id ON retirement_simulations(user_id);
