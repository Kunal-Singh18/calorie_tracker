/**
 * Calorie Tracker & Macro Dashboard - Express Server
 * Handles all API endpoints and serves the frontend
 */

const express = require('express');
const path = require('path');
const { CalorieTracker } = require('./calorieTracker');
const { getNutritionInfo, getAllFoods } = require('./nutritionDb');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

// Initialize tracker
const tracker = new CalorieTracker();

// ============= API ROUTES =============

/**
 * GET / - Serve the main HTML page
 */
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

/**
 * POST /api/meals - Add a new meal
 * Body: { foodKey: string, portionGrams: number, foodName?: string, macros?: object, manualEntry?: boolean }
 * macros can contain: { calories: number, protein: number, carbs: number, fats: number }
 */
app.post('/api/meals', (req, res) => {
  try {
    const { foodKey, portionGrams, foodName, macros, manualEntry } = req.body;

    if (!foodKey || !portionGrams || portionGrams <= 0) {
      return res.status(400).json({
        error: 'Invalid request. Please provide foodKey and portionGrams > 0.'
      });
    }

    // Check if macros are provided directly (for custom foods)
    let mealMacros;
    if (macros && typeof macros === 'object') {
      // Use provided macros
      mealMacros = {
        calories: macros.calories || 0,
        protein: macros.protein || 0,
        carbs: macros.carbs || 0,
        fats: macros.fats || 0
      };
    } else {
      // Try to get nutrition info from database
      const nutritionInfo = getNutritionInfo(foodKey, portionGrams);
      if (!nutritionInfo && !manualEntry) {
        return res.status(404).json({
          error: 'Food not found in database.'
        });
      }
      mealMacros = nutritionInfo ? nutritionInfo.macros : {
        calories: 0,
        protein: 0,
        carbs: 0,
        fats: 0
      };
    }

    const meal = {
      foodKey: foodKey,
      foodName: foodName || 'Custom Food',
      portionGrams: portionGrams,
      macros: mealMacros
    };

    const addedMeal = tracker.addMeal(meal);
    res.status(201).json(addedMeal);
  } catch (error) {
    console.error('Error adding meal:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

/**
 * GET /api/meals - Get all logged meals
 */
app.get('/api/meals', (req, res) => {
  try {
    const meals = tracker.getMeals();
    res.json(meals);
  } catch (error) {
    console.error('Error fetching meals:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

/**
 * DELETE /api/meals/:id - Delete a specific meal
 */
app.delete('/api/meals/:id', (req, res) => {
  try {
    const mealId = req.params.id;
    const removed = tracker.removeMeal(mealId);

    if (!removed) {
      return res.status(404).json({ error: 'Meal not found.' });
    }

    res.json({ success: true, message: 'Meal deleted successfully.' });
  } catch (error) {
    console.error('Error deleting meal:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

/**
 * GET /api/meals/:id - Get a specific meal
 */
app.get('/api/meals/:id', (req, res) => {
  try {
    const meal = tracker.getMealById(req.params.id);
    if (!meal) {
      return res.status(404).json({ error: 'Meal not found.' });
    }
    res.json(meal);
  } catch (error) {
    console.error('Error fetching meal:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

/**
 * GET /api/goal - Get current fitness goal
 */
app.get('/api/goal', (req, res) => {
  try {
    const goal = tracker.getCurrentGoal();
    res.json(goal);
  } catch (error) {
    console.error('Error fetching goal:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

/**
 * PUT /api/goal - Update fitness goal
 * Body: { goal: 'weightLoss' | 'maintenance' | 'muscleGain' }
 */
app.put('/api/goal', (req, res) => {
  try {
    const { goal } = req.body;

    if (!goal) {
      return res.status(400).json({ error: 'Please provide a goal.' });
    }

    const updatedGoal = tracker.setFitnessGoal(goal);
    res.json({ success: true, goal: updatedGoal, currentGoal: goal });
  } catch (error) {
    console.error('Error updating goal:', error);
    res.status(400).json({ error: error.message });
  }
});

/**
 * GET /api/summary - Get complete budget summary
 */
app.get('/api/summary', (req, res) => {
  try {
    const summary = tracker.getBudgetSummary();
    const currentGoal = tracker.getCurrentGoal();
    res.json({
      ...summary,
      currentGoal: currentGoal.goal
    });
  } catch (error) {
    console.error('Error calculating summary:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

/**
 * GET /api/foods - Get all available foods
 */
app.get('/api/foods', (req, res) => {
  try {
    const foods = getAllFoods();
    res.json(foods);
  } catch (error) {
    console.error('Error fetching foods:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

/**
 * POST /api/meals/mock-upload - Simulate image upload with mock data
 */
app.post('/api/meals/mock-upload', (req, res) => {
  try {
    // Mock meal data - simulates what an AI would recognize
    const mockMeal = {
      foodKey: 'chicken_breast',
      portionGrams: 150,
      manualEntry: false
    };

    const nutritionInfo = getNutritionInfo(mockMeal.foodKey, mockMeal.portionGrams);

    const meal = {
      ...mockMeal,
      foodName: nutritionInfo.foodName,
      macros: nutritionInfo.macros
    };

    const addedMeal = tracker.addMeal(meal);
    res.status(201).json({
      success: true,
      message: 'Mock meal added from simulated image upload',
      meal: addedMeal
    });
  } catch (error) {
    console.error('Error in mock upload:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

/**
 * DELETE /api/meals - Clear all meals (for daily reset)
 * Optional query param: ?confirmation=yes
 */
app.delete('/api/meals', (req, res) => {
  try {
    const confirmation = req.query.confirmation;

    if (confirmation !== 'yes') {
      return res.status(400).json({
        error: 'Confirmation required. Use ?confirmation=yes parameter.'
      });
    }

    tracker.clearMeals();
    res.json({ success: true, message: 'All meals cleared.' });
  } catch (error) {
    console.error('Error clearing meals:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

/**
 * Error handling middleware
 */
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({
    error: 'Internal server error',
    message: err.message
  });
});

// ============= START SERVER =============

app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════════════════════╗
║   Calorie Tracker & Macro Dashboard                        ║
║   Server running at http://localhost:${PORT}                     ║
║                                                            ║
║   Open your browser and navigate to http://localhost:${PORT}    ║
╚════════════════════════════════════════════════════════════╝
  `);
});

module.exports = app;
