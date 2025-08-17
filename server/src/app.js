require('dotenv').config({ quiet: true });
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const { ensureDb } = require('./db');
const routes = require('./routes');
const { notFound, errorHandler } = require('./middleware/error');

// Initialize database (ensure tables) once
let dbReady = ensureDb().catch((err) => {
  console.error('Failed to ensure database:', err);
});

const app = express();

// Global middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Wait for DB before handling routes
app.use(async (_req, _res, next) => {
  try {
    await dbReady;
    next();
  } catch (e) {
    next(e);
  }
});

// Static public assets (e.g., test HTML page)
app.use(express.static(path.join(__dirname, 'public')));

// API routes
app.use('/api', routes);

// Healthcheck
app.get('/healthz', (_req, res) => res.json({ status: 'ok' }));

// 404 and error middleware
app.use(notFound);
app.use(errorHandler);

module.exports = app;
