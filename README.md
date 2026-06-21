# Calorie Tracker & Macro Dashboard

A real-time health-tracking prototype designed as a daily food journal with dynamic nutritional calculations and visual budget management.

## Features

### Core Functionality
- **Food Logging Panel**: Input food name, portion weight (grams), or upload food images (simulated)
- **Daily Calorie Budget Tracking**: Large progress bar showing daily calorie consumption with real-time updates
- **Macronutrient Breakdown**: Three progress meters for Protein, Carbs, and Fats
- **Dynamic Color Warnings**: Green/Blue when within budget, Crimson Red when exceeding limit
- **Budget Exceeded Alert**: Modal notification when daily limit is exceeded
- **Meal History**: Grid display of all logged meals with delete functionality
- **Fitness Goal Toggle**: Weight Loss, Maintenance, or Muscle Gain with automatic budget recalculation

### Advanced Features
- **Nutrient Scaling Algorithm**: Calculates exact macros based on portion weight relative to baseline
- **Mock Image Upload**: Simulated AI food photo scanner with predefined meal values
- **Real-time Updates**: Instant recalculation of all values when meals are added or removed
- **Dynamic Goal Adjustment**: Changing fitness goals instantly updates calorie targets without affecting logged meals
- **Persistent State**: All meals and preferences maintained during session

## Installation

```bash
# Clone the repository
cd calorie-tracker-macro-dashboard

# Install dependencies
npm install
```

## Running the Application

```bash
# Start the development server
npm start

# The application will be available at http://localhost:3000
```

## Usage

1. **Select Fitness Goal**: Choose from Weight Loss, Maintenance, or Muscle Gain at the top
2. **Log a Meal**: 
   - Enter food name in the text input
   - Enter portion weight in grams
   - Click "Log Meal" to add to tracker
3. **Simulate Image Upload**: Click the "Image Upload" button to auto-fill sample meal data
4. **View Progress**: Monitor the main progress bar and macro breakdown bars
5. **Delete Meals**: Click the trash icon next to any meal to remove it
6. **Budget Alert**: If you exceed your daily limit, a warning modal appears and the progress bar turns red

## API Endpoints

### Meals
- `POST /api/meals` - Add a new meal
  - Body: `{ foodName, portionGrams }`
- `GET /api/meals` - Get all logged meals
- `DELETE /api/meals/:id` - Delete a specific meal

### Fitness Goal
- `PUT /api/goal` - Update fitness goal
  - Body: `{ goal: 'weightLoss' | 'maintenance' | 'muscleGain' }`
- `GET /api/goal` - Get current fitness goal

### Summary
- `GET /api/summary` - Get daily totals and budget status
  - Response: `{ totalCalories, totalProtein, totalCarbs, totalFats, remainingCalories, isOverBudget }`

## Calorie Budgets by Goal

| Goal | Base Calories | Protein Goal | Carbs Goal | Fats Goal |
|------|---------------|--------------|------------|-----------|
| Weight Loss | 1800 | 150g | 180g | 50g |
| Maintenance | 2200 | 165g | 220g | 61g |
| Muscle Gain | 2800 | 210g | 280g | 78g |

## Technical Details

### Nutrient Scaling
Each food item's macros are scaled based on the portion weight:
```javascript
scaledMacro = (baseMacro / basePortionSize) * userPortionSize
```

### Budget Calculation
- Daily budget is determined by the selected fitness goal
- Running total is calculated from all logged meals
- Remaining budget = Daily Budget - Total Consumed
- Budget Exceeded flag triggers when remaining budget < 0

### State Management
- Frontend maintains local state for meals and current goal
- Backend API provides single source of truth for calculations
- All changes propagate in real-time across UI components

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## File Structure

```
calorie-tracker-macro-dashboard/
├── public/
│   ├── index.html          # Main HTML template
│   ├── styles.css          # Application styling
│   └── app.js              # Frontend JavaScript logic
├── src/
│   ├── server.js           # Express server setup
│   ├── nutritionDb.js      # Nutritional database
│   └── calorieTracker.js   # Budget tracking logic
├── data/
│   └── (runtime data files)
├── package.json            # Dependencies
└── README.md               # This file
```

## Future Enhancements

- User authentication and profile system
- Actual AI image recognition for food photos
- Database integration for persistent storage
- Mobile responsive design improvements
- Barcode scanning for quick meal logging
- Recipe builder and meal planning
- Weekly/monthly statistics and charts
- Export meal history as PDF
- Integration with fitness wearables

## License

MIT

## Support

For issues or feature requests, please create an issue in the project repository.
