export const calculateNutrition = (nutriments, amount, unit) => {
  // Convert to grams
  const grams = unit === "kg" ? amount * 1000 : amount;

  // Per gram factor (values are per 100g)
  const factor = grams / 100;

  // ✅ SAFELY READ CALORIES
  const kcal =
    nutriments["energy-kcal_100g"] ||
    (nutriments.energy_100g
      ? nutriments.energy_100g / 4.184
      : 0);

  return {
    calories: Math.round(kcal * factor),
    protein: Math.round((nutriments.proteins_100g || 0) * factor),
    carbs: Math.round((nutriments.carbohydrates_100g || 0) * factor),
    fat: Math.round((nutriments.fat_100g || 0) * factor),
    fiber: Math.round((nutriments.fiber_100g || 0) * factor),
  };
};
