import { useEffect, useState } from "react";
import { getMeals, deleteMeal } from "../services/mealService";
import { useAuth } from "../auth/AuthContext";

export default function History() {
  const [meals, setMeals] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    loadMeals();
  }, [user]);

  const loadMeals = async () => {
    if (!user) return;
    setMeals(await getMeals(user.uid));
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Meal History</h2>

      {meals.map((meal) => (
        <div key={meal.id} className="border p-3 mb-2 rounded">
          <p className="font-semibold">{meal.name}</p>
          <p>{meal.calories} kcal</p>
          <p className="text-sm text-gray-500">{meal.date}</p>

          <button
            onClick={() => {
              deleteMeal(meal.id);
              loadMeals();
            }}
            className="text-red-600 mt-2"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}
