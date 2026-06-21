/**
 * Nutritional Database
 * Contains base nutritional values for common foods with portion sizes
 * Values are per 100g baseline for easy scaling
 */

const nutritionDatabase = {
  // Proteins
  chicken_breast: {
    foodName: "Chicken Breast",
    basePortionSize: 100, // grams
    baseMacros: {
      calories: 165,
      protein: 31,
      carbs: 0,
      fats: 3.6
    }
  },
  salmon: {
    foodName: "Salmon",
    basePortionSize: 100,
    baseMacros: {
      calories: 208,
      protein: 22,
      carbs: 0,
      fats: 13
    }
  },
  ground_beef: {
    foodName: "Ground Beef (90%)",
    basePortionSize: 100,
    baseMacros: {
      calories: 176,
      protein: 23,
      carbs: 0,
      fats: 8.5
    }
  },
  eggs: {
    foodName: "Eggs",
    basePortionSize: 50, // one large egg ~50g
    baseMacros: {
      calories: 155,
      protein: 13,
      carbs: 1.1,
      fats: 11
    }
  },

  // Carbs
  rice: {
    foodName: "White Rice (cooked)",
    basePortionSize: 100,
    baseMacros: {
      calories: 130,
      protein: 2.7,
      carbs: 28,
      fats: 0.3
    }
  },
  oats: {
    foodName: "Oatmeal (dry)",
    basePortionSize: 100,
    baseMacros: {
      calories: 389,
      protein: 17,
      carbs: 66,
      fats: 7
    }
  },
  sweet_potato: {
    foodName: "Sweet Potato (baked)",
    basePortionSize: 100,
    baseMacros: {
      calories: 86,
      protein: 1.6,
      carbs: 20,
      fats: 0.1
    }
  },
  banana: {
    foodName: "Banana",
    basePortionSize: 100,
    baseMacros: {
      calories: 89,
      protein: 1.1,
      carbs: 23,
      fats: 0.3
    }
  },
  bread: {
    foodName: "Whole Wheat Bread",
    basePortionSize: 28, // one slice
    baseMacros: {
      calories: 80,
      protein: 4,
      carbs: 14,
      fats: 1.5
    }
  },

  // Fats
  olive_oil: {
    foodName: "Olive Oil",
    basePortionSize: 14, // 1 tablespoon
    baseMacros: {
      calories: 119,
      protein: 0,
      carbs: 0,
      fats: 14
    }
  },
  almond_butter: {
    foodName: "Almond Butter",
    basePortionSize: 32, // 2 tablespoons
    baseMacros: {
      calories: 190,
      protein: 7,
      carbs: 7,
      fats: 17
    }
  },
  avocado: {
    foodName: "Avocado",
    basePortionSize: 100,
    baseMacros: {
      calories: 160,
      protein: 2,
      carbs: 9,
      fats: 15
    }
  },

  // Vegetables
  broccoli: {
    foodName: "Broccoli (cooked)",
    basePortionSize: 100,
    baseMacros: {
      calories: 34,
      protein: 2.8,
      carbs: 7,
      fats: 0.4
    }
  },
  spinach: {
    foodName: "Spinach (raw)",
    basePortionSize: 100,
    baseMacros: {
      calories: 23,
      protein: 2.9,
      carbs: 3.6,
      fats: 0.4
    }
  },

  // Dairy
  greek_yogurt: {
    foodName: "Greek Yogurt (plain)",
    basePortionSize: 100,
    baseMacros: {
      calories: 59,
      protein: 10,
      carbs: 3.3,
      fats: 0.4
    }
  },
  cheese: {
    foodName: "Cheddar Cheese",
    basePortionSize: 28, // 1 ounce
    baseMacros: {
      calories: 113,
      protein: 7,
      carbs: 0.4,
      fats: 9.3
    }
  },

  // Snacks
  almonds: {
    foodName: "Almonds",
    basePortionSize: 28, // 1 ounce (~23 nuts)
    baseMacros: {
      calories: 161,
      protein: 6,
      carbs: 6,
      fats: 14
    }
  },
  protein_powder: {
    foodName: "Whey Protein Powder",
    basePortionSize: 30, // typical scoop
    baseMacros: {
      calories: 120,
      protein: 24,
      carbs: 2,
      fats: 2
    }
  }
};

/**
 * Get nutritional info for a food
 * @param {string} foodKey - The key of the food in the database
 * @param {number} portionGrams - The portion size in grams
 * @returns {object} Scaled nutritional information
 */
function getNutritionInfo(foodKey, portionGrams) {
  const food = nutritionDatabase[foodKey];
  if (!food) {
    return null;
  }

  const scaleFactor = portionGrams / food.basePortionSize;
  return {
    foodName: food.foodName,
    portionGrams: portionGrams,
    macros: {
      calories: Math.round(food.baseMacros.calories * scaleFactor),
      protein: Math.round(food.baseMacros.protein * scaleFactor * 10) / 10,
      carbs: Math.round(food.baseMacros.carbs * scaleFactor * 10) / 10,
      fats: Math.round(food.baseMacros.fats * scaleFactor * 10) / 10
    }
  };
}

/**
 * Get all available foods for the UI
 * @returns {array} List of food names and keys
 */
function getAllFoods() {
  return Object.keys(nutritionDatabase).map(key => ({
    key: key,
    name: nutritionDatabase[key].foodName
  }));
}

module.exports = {
  nutritionDatabase,
  getNutritionInfo,
  getAllFoods
};
