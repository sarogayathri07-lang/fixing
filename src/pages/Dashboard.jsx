import { useEffect, useState } from "react";
import { getMeals } from "../services/mealService";
import { useAuth } from "../auth/AuthContext";

export default function Dashboard() {
  const [meals, setMeals] = useState([]);
   const { user } = useAuth();

  useEffect(() => {
    if (!user) return;
    getMeals(user.uid).then(setMeals);
  }, [user]);

  const totalCalories = meals.reduce(
    (sum, m) => sum + Number(m.calories || 0),
    0
  );

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">🍽 Diet & Calorie Tracker</h1>

      {/* Summary Card */}
      <div className="bg-green-600 text-white p-6 rounded-xl mb-6">
        <p className="text-lg">Total Calories Today</p>
        <h2 className="text-4xl font-bold">{totalCalories} kcal</h2>
      </div>

      {/* Recent Meals */}
      <h3 className="text-xl font-semibold mb-3">Today’s Meals</h3>

      {meals.length === 0 && (
        <p className="text-gray-500">No meals added yet.</p>
      )}

      <div className="grid md:grid-cols-2 gap-4">
        {meals.map((meal) => (
          <div
            key={meal.id}
            className="bg-white shadow rounded-lg p-4 flex gap-4"
          >
            {meal.image && (
              <img
                src={meal.image}
                alt="meal"
                className="w-20 h-20 object-cover rounded"
              />
            )}

            <div>
              <p className="font-semibold">{meal.name}</p>
              <p className="text-sm text-gray-600">
                {meal.quantity} g • {meal.calories} kcal
              </p>
              <p className="text-xs text-gray-400">{meal.date}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
