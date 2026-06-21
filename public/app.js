/**
 * Calorie Tracker & Macro Dashboard - Frontend Application
 * Handles all UI interactions, real-time updates, and API communication
 */

class CalorieTrackerApp {
  constructor() {
    // API configuration
    this.API_BASE_URL = 'http://localhost:3000/api';

    this.meals = [];
    this.currentGoal = 'maintenance';
    this.budgetExceeded = false;
    this.foods = [];
    this.lastBudgetExceededStatus = false;

    this.initElements();
    this.setupEventListeners();
    this.loadFoods();
    this.updateSummary();
  }

  /**
   * Initialize DOM elements for caching
   */
  initElements() {
    // Food logging elements
    this.foodSelect = document.getElementById('foodSelect');
    this.customFoodName = document.getElementById('customFoodName');
    this.portionGrams = document.getElementById('portionGrams');
    this.logMealBtn = document.getElementById('logMealBtn');
    this.imageUploadBtn = document.getElementById('imageUploadBtn');

    // Custom macro elements
    this.customMacroSection = document.getElementById('customMacroSection');
    this.customCalories = document.getElementById('customCalories');
    this.customProtein = document.getElementById('customProtein');
    this.customCarbs = document.getElementById('customCarbs');
    this.customFats = document.getElementById('customFats');

    // Display elements
    this.calorieDisplay = document.getElementById('calorieDisplay');
    this.calorieTarget = document.getElementById('calorieTarget');
    this.remainingCalories = document.getElementById('remainingCalories');
    this.calorieProgressFill = document.getElementById('calorieProgressFill');
    this.calorieProgressBar = document.getElementById('calorieProgressBar');

    // Macro display elements
    this.proteinDisplay = document.getElementById('proteinDisplay');
    this.carbsDisplay = document.getElementById('carbsDisplay');
    this.fatsDisplay = document.getElementById('fatsDisplay');
    this.proteinTarget = document.getElementById('proteinTarget');
    this.carbsTarget = document.getElementById('carbsTarget');
    this.fatsTarget = document.getElementById('fatsTarget');

    // Progress fills
    this.proteinProgressFill = document.getElementById('proteinProgressFill');
    this.carbsProgressFill = document.getElementById('carbsProgressFill');
    this.fatsProgressFill = document.getElementById('fatsProgressFill');

    // Meals container
    this.mealsContainer = document.getElementById('mealsContainer');
    this.emptyState = document.getElementById('emptyState');

    // Modal elements
    this.budgetModal = document.getElementById('budgetModal');
    this.modalOverlay = document.getElementById('modalOverlay');
    this.modalClose = document.getElementById('modalClose');
    this.modalOkBtn = document.getElementById('modalOkBtn');
    this.excessCalories = document.getElementById('excessCalories');

    // Fitness goal buttons
    this.goalButtons = document.querySelectorAll('.goal-btn');
  }

  /**
   * Setup all event listeners
   */
  setupEventListeners() {
    this.logMealBtn.addEventListener('click', () => this.logMeal());
    this.imageUploadBtn.addEventListener('click', () => this.mockImageUpload());
    this.portionGrams.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') this.logMeal();
    });

    // Food selection change handler
    this.foodSelect.addEventListener('change', (e) => this.handleFoodSelection(e));

    // Fitness goal buttons
    this.goalButtons.forEach(btn => {
      btn.addEventListener('click', () => this.changeGoal(btn.dataset.goal));
    });

    // Modal event listeners
    this.modalClose.addEventListener('click', () => this.closeModal());
    this.modalOkBtn.addEventListener('click', () => this.closeModal());
    this.modalOverlay.addEventListener('click', () => this.closeModal());
  }

  /**
   * Load available foods from API
   */
  async loadFoods() {
    try {
      const response = await fetch(`${this.API_BASE_URL}/foods`);
      this.foods = await response.json();

      // Populate dropdown
      this.foods.forEach(food => {
        const option = document.createElement('option');
        option.value = food.key;
        option.textContent = food.name;
        this.foodSelect.appendChild(option);
      });
    } catch (error) {
      console.error('Error loading foods:', error);
    }
  }

  /**
   * Handle food selection change - show/hide custom macro inputs
   */
  handleFoodSelection(event) {
    const selectedValue = event.target.value;
    
    if (selectedValue === 'other') {
      // Show custom food name and macro inputs
      this.customFoodName.classList.remove('hidden');
      this.customMacroSection.classList.remove('hidden');
    } else {
      // Hide custom inputs
      this.customFoodName.classList.add('hidden');
      this.customMacroSection.classList.add('hidden');
      // Clear custom inputs
      this.customFoodName.value = '';
      this.customCalories.value = '';
      this.customProtein.value = '';
      this.customCarbs.value = '';
      this.customFats.value = '';
    }
  }

  /**
   * Log a meal
   */
  async logMeal() {
    const foodKey = this.foodSelect.value;
    const portionGrams = parseInt(this.portionGrams.value);
    const customFoodName = this.customFoodName.value.trim();

    // Validation
    if (!foodKey || !portionGrams || portionGrams <= 0) {
      alert('Please select a food and enter a valid portion size.');
      return;
    }

    // If custom food is selected, validate custom macro inputs
    if (foodKey === 'other') {
      if (!customFoodName) {
        alert('Please enter a custom food name.');
        return;
      }

      const calories = parseInt(this.customCalories.value);
      const protein = parseFloat(this.customProtein.value);
      const carbs = parseFloat(this.customCarbs.value);
      const fats = parseFloat(this.customFats.value);

      if (isNaN(calories) || calories < 0) {
        alert('Please enter valid calorie value.');
        return;
      }

      try {
        const response = await fetch(`${this.API_BASE_URL}/meals`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            foodKey: 'custom',
            portionGrams: portionGrams,
            foodName: customFoodName,
            macros: {
              calories: calories,
              protein: isNaN(protein) ? 0 : protein,
              carbs: isNaN(carbs) ? 0 : carbs,
              fats: isNaN(fats) ? 0 : fats
            },
            manualEntry: true
          })
        });

        if (!response.ok) {
          throw new Error('Failed to add meal');
        }

        // Clear form
        this.foodSelect.value = '';
        this.customFoodName.value = '';
        this.portionGrams.value = '';
        this.customCalories.value = '';
        this.customProtein.value = '';
        this.customCarbs.value = '';
        this.customFats.value = '';
        this.customMacroSection.classList.add('hidden');

        // Update display
        await this.updateSummary();
      } catch (error) {
        console.error('Error logging meal:', error);
        alert('Error logging meal. Please try again.');
      }
    } else {
      // Handle standard food selection
      try {
        const response = await fetch(`${this.API_BASE_URL}/meals`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            foodKey,
            portionGrams,
            foodName: customFoodName || undefined,
            manualEntry: !foodKey
          })
        });

        if (!response.ok) {
          throw new Error('Failed to add meal');
        }

        // Clear form
        this.foodSelect.value = '';
        this.customFoodName.value = '';
        this.portionGrams.value = '';

        // Update display
        await this.updateSummary();
      } catch (error) {
        console.error('Error logging meal:', error);
        alert('Error logging meal. Please try again.');
      }
    }
  }

  /**
   * Mock image upload - simulates AI food recognition
   */
  async mockImageUpload() {
    try {
      const response = await fetch(`${this.API_BASE_URL}/meals/mock-upload`, {
        method: 'POST'
      });

      if (!response.ok) {
        throw new Error('Failed to add meal from mock upload');
      }

      const data = await response.json();
      console.log('Mock upload successful:', data);

      // Update display
      await this.updateSummary();
    } catch (error) {
      console.error('Error in mock upload:', error);
      alert('Error simulating image upload. Please try again.');
    }
  }

  /**
   * Change fitness goal
   */
  async changeGoal(goal) {
    try {
      const response = await fetch(`${this.API_BASE_URL}/goal`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ goal })
      });

      if (!response.ok) {
        throw new Error('Failed to update goal');
      }

      this.currentGoal = goal;

      // Update active button state
      this.goalButtons.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.goal === goal);
      });

      // Update summary (which will recalculate with new targets)
      await this.updateSummary();
    } catch (error) {
      console.error('Error changing goal:', error);
      alert('Error changing fitness goal. Please try again.');
    }
  }

  /**
   * Delete a meal
   */
  async deleteMeal(mealId) {
    try {
      const response = await fetch(`${this.API_BASE_URL}/meals/${mealId}`, {
        method: 'DELETE'
      });

      if (!response.ok) {
        throw new Error('Failed to delete meal');
      }

      await this.updateSummary();
    } catch (error) {
      console.error('Error deleting meal:', error);
      alert('Error deleting meal. Please try again.');
    }
  }

  /**
   * Update the entire summary and UI
   */
  async updateSummary() {
    try {
      const summaryResponse = await fetch(`${this.API_BASE_URL}/summary`);
      const summary = await summaryResponse.json();

      const mealsResponse = await fetch(`${this.API_BASE_URL}/meals`);
      this.meals = await mealsResponse.json();

      // Update displays
      this.updateCalorieDisplay(summary);
      this.updateMacroDisplays(summary);
      this.updateProgressBars(summary);
      this.renderMeals();
      this.checkBudgetExceeded(summary);
    } catch (error) {
      console.error('Error updating summary:', error);
    }
  }

  /**
   * Update calorie display
   */
  updateCalorieDisplay(summary) {
    this.calorieDisplay.textContent = summary.totalCalories;
    this.calorieTarget.textContent = summary.calorieTarget;
    this.remainingCalories.textContent = summary.remainingCalories;

    // Change color based on budget status
    if (summary.isOverBudget) {
      this.calorieProgressBar.classList.add('over-budget');
    } else {
      this.calorieProgressBar.classList.remove('over-budget');
    }
  }

  /**
   * Update macro displays
   */
  updateMacroDisplays(summary) {
    this.proteinDisplay.textContent = `${Math.round(summary.totalProtein)} / ${summary.proteinTarget}g`;
    this.carbsDisplay.textContent = `${Math.round(summary.totalCarbs)} / ${summary.carbsTarget}g`;
    this.fatsDisplay.textContent = `${Math.round(summary.totalFats)} / ${summary.fatsTarget}g`;

    this.proteinTarget.textContent = summary.proteinTarget;
    this.carbsTarget.textContent = summary.carbsTarget;
    this.fatsTarget.textContent = summary.fatsTarget;
  }

  /**
   * Update progress bars
   */
  updateProgressBars(summary) {
    // Calorie progress
    this.calorieProgressFill.style.width = `${summary.caloriePercentage}%`;

    // Macro progresses
    this.proteinProgressFill.style.width = `${summary.proteinPercentage}%`;
    this.carbsProgressFill.style.width = `${summary.carbsPercentage}%`;
    this.fatsProgressFill.style.width = `${summary.fatsPercentage}%`;
  }

  /**
   * Check if budget is exceeded and show modal if so
   */
  checkBudgetExceeded(summary) {
    if (summary.isOverBudget && !this.lastBudgetExceededStatus) {
      this.excessCalories.textContent = summary.budgetExceededBy;
      this.openModal();
    }
    this.lastBudgetExceededStatus = summary.isOverBudget;
  }

  /**
   * Render meals list
   */
  renderMeals() {
    if (this.meals.length === 0) {
      this.mealsContainer.innerHTML = '';
      this.emptyState.style.display = 'block';
      return;
    }

    this.emptyState.style.display = 'none';
    this.mealsContainer.innerHTML = this.meals
      .map(meal => this.createMealRow(meal))
      .join('');

    // Attach delete event listeners
    document.querySelectorAll('.delete-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const mealId = e.target.closest('.delete-btn').dataset.mealId;
        if (confirm('Are you sure you want to delete this meal?')) {
          this.deleteMeal(mealId);
        }
      });
    });
  }

  /**
   * Create a meal row HTML
   */
  createMealRow(meal) {
    const time = new Date(meal.timestamp).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });

    return `
      <div class="meal-item">
        <div class="meal-info">
          <div class="meal-name-time">
            <h4>${this.escapeHtml(meal.foodName)}</h4>
            <span class="meal-time">${time}</span>
          </div>
          <div class="meal-details">
            <span class="meal-portion">${meal.portionGrams}g</span>
            <span class="meal-macros">
              ${meal.macros.calories} kcal • 
              P: ${Math.round(meal.macros.protein)}g • 
              C: ${Math.round(meal.macros.carbs)}g • 
              F: ${Math.round(meal.macros.fats)}g
            </span>
          </div>
        </div>
        <button class="delete-btn" data-meal-id="${meal.id}" title="Delete meal">
          🗑️
        </button>
      </div>
    `;
  }

  /**
   * Escape HTML special characters
   */
  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  /**
   * Open modal
   */
  openModal() {
    this.budgetModal.classList.remove('hidden');
    this.modalOverlay.classList.remove('hidden');
  }

  /**
   * Close modal
   */
  closeModal() {
    this.budgetModal.classList.add('hidden');
    this.modalOverlay.classList.add('hidden');
  }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  window.app = new CalorieTrackerApp();
});
