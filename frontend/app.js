const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// View engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// Make API_URL available to all views
app.use((req, res, next) => {
  res.locals.apiUrl = process.env.API_URL || 'http://localhost:5000';
  res.locals.user = null; // Will be set by auth middleware
  next();
});

// Routes
app.get('/', (req, res) => {
  res.render('pages/home', { title: 'IRP Retirement Planner' });
});

app.get('/register', (req, res) => {
  res.render('pages/register', { title: 'Register' });
});

app.get('/login', (req, res) => {
  res.render('pages/login', { title: 'Login' });
});

app.get('/dashboard', (req, res) => {
  res.render('pages/dashboard', { title: 'Dashboard' });
});

app.get('/portfolio', (req, res) => {
  res.render('pages/portfolio', { title: 'My Portfolio' });
});

app.get('/irp-plans', (req, res) => {
  res.render('pages/irp-plans', { title: 'IRP Plans' });
});

app.get('/simulator', (req, res) => {
  res.render('pages/simulator', { title: 'Retirement Simulator' });
});

app.listen(PORT, () => {
  console.log(`🌐 Frontend server running on http://localhost:${PORT}`);
});

module.exports = app;
