import { useMemo, useState } from "react";

const SUGGESTIONS = {
  diet: {
    breakfast: [
      {
        title: "Oats with Greek yogurt & berries",
        calories: "250–300 kcal",
        note: "High fiber, high protein, keeps you full longer.",
      },
      {
        title: "Boiled eggs with whole‑grain toast",
        calories: "250–350 kcal",
        note: "Good protein + complex carbs for steady energy.",
      },
    ],
    lunch: [
      {
        title: "Grilled chicken salad",
        calories: "350–450 kcal",
        note: "Lots of vegetables, lean protein, light dressing.",
      },
      {
        title: "Brown rice with dal & mixed veggies",
        calories: "400–500 kcal",
        note: "Balanced Indian style meal with fiber and protein.",
      },
    ],
    dinner: [
      {
        title: "Paneer / tofu stir‑fry with veggies",
        calories: "300–400 kcal",
        note: "Low carb, high protein, great for late meal.",
      },
      {
        title: "Soup (vegetable or chicken) + salad",
        calories: "250–350 kcal",
        note: "Light, easy to digest before sleep.",
      },
    ],
  },
  bulk: {
    breakfast: [
      {
        title: "Oats with milk, banana & peanut butter",
        calories: "450–600 kcal",
        note: "Great carb + healthy fat + protein mix.",
      },
      {
        title: "Egg omelette with cheese & 2–3 rotis",
        calories: "500–650 kcal",
        note: "High protein and calories for muscle gain.",
      },
    ],
    lunch: [
      {
        title: "Rice, chicken/fish, dal & veggies",
        calories: "600–800 kcal",
        note: "Classic bulk meal with good carbs and protein.",
      },
      {
        title: "Chapati, paneer sabzi & curd",
        calories: "550–750 kcal",
        note: "Vegetarian option with high protein.",
      },
    ],
    dinner: [
      {
        title: "Whole‑wheat pasta with chicken / paneer",
        calories: "600–800 kcal",
        note: "Carb heavy meal for extra calories.",
      },
      {
        title: "Rice + rajma / chole + salad",
        calories: "550–750 kcal",
        note: "Good plant protein and carbs for bulking.",
      },
    ],
  },
};

export default function DietSuggestions() {
  const [goal, setGoal] = useState("diet");
  const [mealType, setMealType] = useState("breakfast");

  const list = useMemo(
    () => SUGGESTIONS[goal]?.[mealType] || [],
    [goal, mealType],
  );

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">Diet Suggestions</h1>
      <p className="text-gray-600 mb-6">
        Choose your goal and meal type to see simple food ideas you can use.
      </p>

      <div className="bg-white shadow rounded-xl p-4 mb-6 flex flex-col md:flex-row gap-4">
        <div className="flex-1">
          <p className="text-sm font-semibold text-gray-700 mb-2">
            Goal
          </p>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setGoal("diet")}
              className={`px-3 py-2 rounded border text-sm ${
                goal === "diet"
                  ? "bg-green-600 text-white border-green-600"
                  : "bg-white text-gray-700 border-gray-300"
              }`}
            >
              Fat loss / Diet
            </button>
            <button
              type="button"
              onClick={() => setGoal("bulk")}
              className={`px-3 py-2 rounded border text-sm ${
                goal === "bulk"
                  ? "bg-green-600 text-white border-green-600"
                  : "bg-white text-gray-700 border-gray-300"
              }`}
            >
              Muscle gain / Bulk
            </button>
          </div>
        </div>

        <div className="flex-1">
          <p className="text-sm font-semibold text-gray-700 mb-2">
            Meal type
          </p>
          <div className="flex flex-wrap gap-3">
            {["breakfast", "lunch", "dinner"].map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setMealType(type)}
                className={`px-3 py-2 rounded border text-sm capitalize ${
                  mealType === type
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-white text-gray-700 border-gray-300"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {list.map((item, idx) => (
          <div
            key={idx}
            className="bg-white shadow rounded-lg p-4 border border-gray-100"
          >
            <p className="font-semibold">{item.title}</p>
            <p className="text-sm text-gray-600">{item.calories}</p>
            <p className="text-sm text-gray-500 mt-1">{item.note}</p>
          </div>
        ))}

        {list.length === 0 && (
          <p className="text-gray-500">
            No suggestions yet for this combination.
          </p>
        )}
      </div>
    </div>
  );
}

