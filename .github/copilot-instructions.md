# Calorie Tracker & Macro Dashboard - Development Guidelines

## Project Overview
A health-tracking prototype that serves as a daily food journal with real-time nutritional calculations, calorie budget management, and dynamic fitness goal adjustments.

## Key Features
- Real-time calorie and macro tracking
- Dynamic fitness goal selection (Weight Loss, Maintenance, Muscle Gain)
- Visual progress bars with color warnings
- Meal history with deletion functionality
- Image upload simulation for AI food photo scanner
- Nutritional scaling based on portion weight

## Technology Stack
- **Backend**: Node.js with Express.js
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Data**: In-memory storage with nutritional database

## Development Workflow
1. Start backend server: `npm start`
2. Access frontend at: http://localhost:3000
3. Real-time updates via REST API calls
4. State management on both frontend and backend

## Project Structure
```
├── public/                 # Static frontend files
│   ├── index.html         # Main HTML page
│   ├── styles.css         # Styling
│   └── app.js             # Frontend JavaScript
├── src/                    # Backend source code
│   ├── server.js          # Express server setup
│   ├── nutritionDb.js     # Nutritional database
│   └── calorieTracker.js  # Budget tracking logic
├── data/                   # Data storage
└── package.json           # Project dependencies
```

## Key Endpoints
- `GET /` - Serve frontend
- `POST /api/meals` - Add meal
- `GET /api/meals` - Get all meals
- `DELETE /api/meals/:id` - Delete meal
- `PUT /api/goal` - Update fitness goal
- `GET /api/summary` - Get daily totals

## Important Notes
- Fitness goal changes should preserve existing meals
- Calorie budget updates dynamically based on fitness goal
- Progress bar turns red when daily limit is exceeded
- All changes update frontend in real-time
