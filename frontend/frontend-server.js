/**
 * Frontend Server - Serves static files on separate port
 * This runs independently from the backend API server
 */

const express = require('express');
const path = require('path');

const app = express();
const FRONTEND_PORT = process.env.FRONTEND_PORT || 3001;

// Serve static files from public folder
app.use(express.static(path.join(__dirname, 'public')));

// Serve index.html for root path
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/index.html'));
});

// Catch-all to serve index.html for client-side routing
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/index.html'));
});

// Start server
app.listen(FRONTEND_PORT, () => {
  console.log(`
╔════════════════════════════════════════════════════════════╗
║   Calorie Tracker - Frontend Server                        ║
║   Frontend running at http://localhost:${FRONTEND_PORT}                    ║
║                                                            ║
║   Open your browser and navigate to http://localhost:${FRONTEND_PORT}      ║
║   Backend API: http://localhost:3000                       ║
╚════════════════════════════════════════════════════════════╝
  `);
});

module.exports = app;
