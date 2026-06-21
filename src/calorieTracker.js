/**
 * Calorie Tracker - Budget Tracking and State Management
 * Handles all logic related to meal tracking, budget management, and fitness goals
 */

/**
 * Fitness goal configurations
 * Defines calorie and macro targets for each fitness goal
 */
const fitnessGoals = {
  weightLoss: {
    dailyCalorieTarget: 1800,
    proteinTarget: 150,
    carbsTarget: 180,
    fatsTarget: 50,
    description: "Weight Loss"
  },
  maintenance: {
    dailyCalorieTarget: 2200,
    proteinTarget: 165,
    carbsTarget: 220,
    fatsTarget: 61,
    description: "Maintenance"
  },
  muscleGain: {
    dailyCalorieTarget: 2800,
    proteinTarget: 210,
    carbsTarget: 280,
    fatsTarget: 78,
    description: "Muscle Gain"
  }
};

/**
 * CalorieTracker class
 * Manages meal data and budget calculations
 */
class CalorieTracker {
  constructor() {
    this.meals = [];
    this.currentGoal = 'maintenance';
  }

  /**
   * Add a meal to the tracker
   * @param {object} meal - Meal object with foodName, portionGrams, and macros
   * @returns {object} Added meal with ID and timestamp
   */
  addMeal(meal) {
    const mealEntry = {
      id: this._generateId(),
      timestamp: new Date().toISOString(),
      ...meal
    };
    this.meals.push(mealEntry);
    return mealEntry;
  }

  /**
   * Remove a meal by ID
   * @param {string} mealId - The ID of the meal to remove
   * @returns {boolean} True if meal was removed, false if not found
   */
  removeMeal(mealId) {
    const index = this.meals.findIndex(meal => meal.id === mealId);
    if (index !== -1) {
      this.meals.splice(index, 1);
      return true;
    }
    return false;
  }

  /**
   * Get all meals
   * @returns {array} Array of all meals
   */
  getMeals() {
    return [...this.meals];
  }

  /**
   * Set the current fitness goal
   * @param {string} goal - The fitness goal key (weightLoss, maintenance, muscleGain)
   * @returns {object} The new fitness goal configuration
   */
  setFitnessGoal(goal) {
    if (!fitnessGoals[goal]) {
      throw new Error(`Invalid fitness goal: ${goal}`);
    }
    this.currentGoal = goal;
    return fitnessGoals[goal];
  }

  /**
   * Get the current fitness goal
   * @returns {object} Current fitness goal configuration
   */
  getCurrentGoal() {
    return {
      goal: this.currentGoal,
      ...fitnessGoals[this.currentGoal]
    };
  }

  /**
   * Calculate daily totals from all meals
   * @returns {object} Daily totals for all nutrients
   */
  calculateDailyTotals() {
    const totals = {
      calories: 0,
      protein: 0,
      carbs: 0,
      fats: 0
    };

    this.meals.forEach(meal => {
      totals.calories += meal.macros.calories || 0;
      totals.protein += meal.macros.protein || 0;
      totals.carbs += meal.macros.carbs || 0;
      totals.fats += meal.macros.fats || 0;
    });

    return totals;
  }

  /**
   * Get budget summary
   * @returns {object} Complete budget status including remaining calories and budget exceeded flag
   */
  getBudgetSummary() {
    const currentGoal = fitnessGoals[this.currentGoal];
    const totals = this.calculateDailyTotals();

    const remainingCalories = currentGoal.dailyCalorieTarget - totals.calories;
    const remainingProtein = currentGoal.proteinTarget - totals.protein;
    const remainingCarbs = currentGoal.carbsTarget - totals.carbs;
    const remainingFats = currentGoal.fatsTarget - totals.fats;

    return {
      // Current values
      totalCalories: totals.calories,
      totalProtein: Math.round(totals.protein * 10) / 10,
      totalCarbs: Math.round(totals.carbs * 10) / 10,
      totalFats: Math.round(totals.fats * 10) / 10,

      // Targets
      calorieTarget: currentGoal.dailyCalorieTarget,
      proteinTarget: currentGoal.proteinTarget,
      carbsTarget: currentGoal.carbsTarget,
      fatsTarget: currentGoal.fatsTarget,

      // Remaining
      remainingCalories: remainingCalories,
      remainingProtein: Math.round(remainingProtein * 10) / 10,
      remainingCarbs: Math.round(remainingCarbs * 10) / 10,
      remainingFats: Math.round(remainingFats * 10) / 10,

      // Percentages for progress bars
      caloriePercentage: Math.min((totals.calories / currentGoal.dailyCalorieTarget) * 100, 100),
      proteinPercentage: Math.min((totals.protein / currentGoal.proteinTarget) * 100, 100),
      carbsPercentage: Math.min((totals.carbs / currentGoal.carbsTarget) * 100, 100),
      fatsPercentage: Math.min((totals.fats / currentGoal.fatsTarget) * 100, 100),

      // Budget status
      isOverBudget: remainingCalories < 0,
      budgetExceededBy: Math.max(0, -remainingCalories),
      mealCount: this.meals.length
    };
  }

  /**
   * Generate a unique ID for a meal
   * @private
   * @returns {string} Unique ID
   */
  _generateId() {
    return `meal_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Clear all meals (useful for daily reset)
   */
  clearMeals() {
    this.meals = [];
  }

  /**
   * Get a specific meal by ID
   * @param {string} mealId - The meal ID
   * @returns {object|null} The meal if found, null otherwise
   */
  getMealById(mealId) {
    return this.meals.find(meal => meal.id === mealId) || null;
  }
}

module.exports = {
  CalorieTracker,
  fitnessGoals
};
