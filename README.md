# Calorie Tracker & Macro Dashboard

A real-time nutrition tracking application that helps users monitor daily calorie intake, macronutrient consumption, and fitness goals through an interactive dashboard.

## Features

* Log food items with custom portion sizes (grams)
* Real-time calorie and macronutrient calculations
* Daily calorie budget tracking with progress visualization
* Protein, Carbohydrate, and Fat progress indicators
* Dynamic warning system when calorie targets are exceeded
* Fitness goal selection:

  * Weight Loss
  * Maintenance
  * Muscle Gain
* Mock image upload for AI-assisted food logging simulation
* Meal history with instant add/remove functionality
* Automatic recalculation of targets and progress metrics

## Tech Stack

* Frontend: HTML, CSS, JavaScript
* Backend: Node.js, Express.js
* State Management: In-memory application state
* Data Source: Mock nutritional database

## Installation

```bash
git clone https://github.com/Kunal-Singh18/calorie_tracker.git
cd calorie_tracker
npm install
```

## Run

The application now consists of separate backend and frontend folders, each with their own servers and dependencies.

**Installation:**
```bash
npm run install:all
```

**Start Backend Server (Port 3000):**
```bash
npm run start:backend
```

**Start Frontend Server (Port 3001):**
```bash
npm run start:frontend
```

**Run Both Servers:**
Open two terminal windows and run:
- Terminal 1: `npm run start:backend`
- Terminal 2: `npm run start:frontend`

Frontend will be available at: `http://localhost:3001`
Backend API will be available at: `http://localhost:3000/api`

### Architecture

- **`backend/`** - Express.js API server
  - `src/server.js` - Main API server
  - `src/calorieTracker.js` - Business logic
  - `src/nutritionDb.js` - Food database
  - `package.json` - Backend dependencies

- **`frontend/`** - Static frontend server
  - `public/index.html` - Main HTML
  - `public/app.js` - Frontend JavaScript
  - `public/styles.css` - Styling
  - `frontend-server.js` - Static file server
  - `package.json` - Frontend dependencies

The frontend and backend communicate via REST API with CORS enabled.

## API Endpoints

### Meals

| Method | Endpoint       | Description        |
| ------ | -------------- | ------------------ |
| POST   | /api/meals     | Add a meal         |
| GET    | /api/meals     | Retrieve all meals |
| DELETE | /api/meals/:id | Delete a meal      |

### Fitness Goal

| Method | Endpoint  | Description         |
| ------ | --------- | ------------------- |
| GET    | /api/goal | Get current goal    |
| PUT    | /api/goal | Update fitness goal |

### Summary

| Method | Endpoint     | Description                      |
| ------ | ------------ | -------------------------------- |
| GET    | /api/summary | Retrieve daily nutrition summary |

## Fitness Goals

| Goal        | Calories  | Protein | Carbs | Fat  |
| ----------- | --------- | ------- | ----- | ---- |
| Weight Loss | 1800 kcal | 150 g   | 180 g | 50 g |
| Maintenance | 2200 kcal | 165 g   | 220 g | 61 g |
| Muscle Gain | 2800 kcal | 210 g   | 280 g | 78 g |

## Nutritional Calculation

Nutritional values are scaled proportionally based on user-entered serving size.

```text
Scaled Value =
(Base Value / Base Serving Size) × User Serving Size
```

## Project Structure

```text
calorie_tracker/
│
├── public/
│   ├── index.html
│   ├── styles.css
│   └── app.js
│
├── src/
│   ├── server.js
│   ├── calorieTracker.js
│   └── nutritionDb.js
│
├── package.json
└── README.md
```

## Future Improvements

* Database persistence
* User authentication
* AI-based food recognition
* Barcode scanning
* Meal planning and recipe management
* Historical analytics and reports
* Mobile-responsive enhancements

## License

MIT License
