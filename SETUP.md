# Setup Guide - Split Frontend & Backend Architecture

## Overview

The Calorie Tracker application now runs with **separate frontend and backend servers** on different ports:

- **Frontend Server**: Runs on `http://localhost:3001`
- **Backend API Server**: Runs on `http://localhost:3000`
- **Communication**: Frontend calls backend API via CORS-enabled requests

## Architecture Changes

### Before
- Single Express server serving both frontend (static) and API endpoints
- Frontend and backend on same port (3000)

### After
- **Backend** (`src/server.js`): Pure API server with Express, handles all data logic
- **Frontend** (`frontend-server.js`): Lightweight static file server, serves HTML/CSS/JS
- **CORS**: Enabled on backend to allow cross-origin requests from frontend

## Installation & Running

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Backend Server (Terminal 1)
```bash
npm run start:backend
```

Expected output:
```
╔════════════════════════════════════════════════════════════╗
║   Calorie Tracker - Backend API Server                     ║
║   API Server running at http://localhost:3000                ║
║                                                            ║
║   Frontend runs on http://localhost:3001 (separate port)   ║
║   CORS enabled for cross-origin requests                   ║
╚════════════════════════════════════════════════════════════╝
```

### 3. Start Frontend Server (Terminal 2)
```bash
npm run start:frontend
```

Expected output:
```
╔════════════════════════════════════════════════════════════╗
║   Calorie Tracker - Frontend Server                        ║
║   Frontend running at http://localhost:3001                ║
║                                                            ║
║   Open your browser and navigate to http://localhost:3001 ║
║   Backend API: http://localhost:3000                       ║
╚════════════════════════════════════════════════════════════╝
```

### 4. Access Application
Open your browser and navigate to:
```
http://localhost:3001
```

## Environment Configuration

### API Base URL
The frontend is configured to use the backend API at:
```javascript
this.API_BASE_URL = 'http://localhost:3000/api';
```

To change the backend URL (e.g., for production), modify this in `public/app.js`:
```javascript
this.API_BASE_URL = 'https://api.example.com/api'; // or your backend URL
```

Alternatively, you can update the environment variable if we add `.env` support in the future.

## Port Configuration

### Change Frontend Port
Edit `frontend-server.js`:
```javascript
const FRONTEND_PORT = process.env.FRONTEND_PORT || 3001;
```

Or set environment variable:
```bash
set FRONTEND_PORT=8080 && npm run start:frontend  # Windows
FRONTEND_PORT=8080 npm run start:frontend        # Mac/Linux
```

### Change Backend Port
Edit `src/server.js`:
```javascript
const PORT = process.env.PORT || 3000;
```

Or set environment variable:
```bash
set PORT=8000 && npm run start:backend  # Windows
PORT=8000 npm run start:backend        # Mac/Linux
```

## API Endpoints

All API endpoints are now on port 3000:

- `GET http://localhost:3000/api/foods` - Get available foods
- `POST http://localhost:3000/api/meals` - Add a meal
- `GET http://localhost:3000/api/meals` - Get all meals
- `DELETE http://localhost:3000/api/meals/:id` - Delete a meal
- `PUT http://localhost:3000/api/goal` - Update fitness goal
- `GET http://localhost:3000/api/summary` - Get daily summary

## Troubleshooting

### Port Already in Use
If port 3000 or 3001 is already in use:

```bash
# Find process using port 3000 (Windows)
netstat -ano | findstr :3000

# Find process using port 3000 (Mac/Linux)
lsof -i :3000

# Kill process (get PID from above, then)
taskkill /PID <PID> /F  # Windows
kill -9 <PID>           # Mac/Linux
```

### CORS Errors
If you see CORS errors:
1. Ensure backend is running on port 3000
2. Check that `app.use(cors())` is enabled in `src/server.js`
3. Verify frontend API URL in `public/app.js` is correct

### Fetch Errors
If frontend can't reach backend:
1. Check both servers are running
2. Verify `API_BASE_URL` in `public/app.js` matches your backend URL
3. Check browser console (F12) for detailed error messages

## Development Tips

### Hot Reload
Currently, the servers don't auto-reload on file changes. To test changes:
1. **Frontend changes**: Refresh the browser (Ctrl+R)
2. **Backend changes**: Restart the backend server (Ctrl+C, then `npm run start:backend`)

### Testing API Directly
Use curl or Postman to test backend API without frontend:
```bash
# Get all meals
curl http://localhost:3000/api/meals

# Get available foods
curl http://localhost:3000/api/foods

# Add a meal
curl -X POST http://localhost:3000/api/meals \
  -H "Content-Type: application/json" \
  -d '{"foodKey":"chicken_breast","portionGrams":150}'
```

## File Structure

```
├── frontend-server.js          # NEW: Frontend static server
├── src/
│   ├── server.js              # MODIFIED: API-only backend
│   ├── calorieTracker.js      # Backend logic
│   └── nutritionDb.js         # Food database
├── public/
│   ├── index.html             # Frontend HTML
│   ├── app.js                 # MODIFIED: Uses API_BASE_URL
│   └── styles.css             # Styling
├── package.json               # MODIFIED: New npm scripts
└── README.md                  # MODIFIED: Updated instructions
```

## Next Steps

### For Production Deployment
- Use a proper static hosting service (Vercel, Netlify) for frontend
- Deploy backend to a server (Heroku, AWS, DigitalOcean)
- Update `API_BASE_URL` to point to production backend
- Set up environment variables for configuration

### For Development Enhancement
- Add `.env` file support using `dotenv` package
- Implement hot-reload with `nodemon`
- Add request logging middleware
- Implement proper error handling and validation

## Support

For issues or questions about the new architecture, refer to the main README.md.
