export const foodBenefits = {
  apple: [
    "Rich in dietary fiber",
    "Supports heart health",
    "Helps in digestion",
  ],
  banana: [
    "High in potassium",
    "Boosts energy",
    "Good for digestion",
  ],
  rice: [
    "Primary energy source",
    "Easy to digest",
    "Low fat food",
  ],
  bread: [
    "Provides carbohydrates",
    "Quick energy source",
  ],
};

export const getFoodBenefits = (foodName) => {
  const key = foodName.toLowerCase();
  return foodBenefits[key] || [
    "Provides essential nutrients",
    "Supports daily energy needs",
  ];
};
