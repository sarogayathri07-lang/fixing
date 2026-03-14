import { useState, useRef } from "react";
import { addMeal } from "../services/mealService";
import { getFoodNutrition } from "../services/foodApi";
import { calculateNutrition } from "../services/nutritionCalculator";
import { getFoodBenefits } from "../services/foodBenefits";
import { analyzeImage } from "../services/imageAnalyzer";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function AddMeal() {
  const [preview, setPreview] = useState(null);
  const [foodName, setFoodName] = useState("");
  const [amount, setAmount] = useState(100);
  const [unit, setUnit] = useState("g");
  const [nutrition, setNutrition] = useState(null);
  const [benefits, setBenefits] = useState([]);
  const [loading, setLoading] = useState(false);

  const imgRef = useRef();
  const navigate = useNavigate();
  const { user } = useAuth();

  // Upload image
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const url = URL.createObjectURL(file);
    setPreview(url);
  };

  // Auto detect food
  const detectFood = async () => {
    setLoading(true);
    const predictions = await analyzeImage(imgRef.current);
    if (predictions.length > 0) {
      setFoodName(predictions[0].className.split(",")[0]);
    }
    setLoading(false);
  };

  // 🔥 GET FULL NUTRITION INFO
  const handleGetNutrition = async () => {
    const food = await getFoodNutrition(foodName);
    if (!food) return;

    const calculated = calculateNutrition(
      food.nutriments,
      amount,
      unit
    );

    setNutrition({
      ...calculated,
     energy: Math.round(calculated.calories * 4.184), // kcal → kJ
    });

    setBenefits(getFoodBenefits(foodName));
  };

  // Save to DB
  const handleSave = async () => {
    if (!user) return;

    await addMeal({
      name: foodName,
      amount,
      unit,
      ...nutrition,
      benefits,
      image: preview,
      date: new Date().toLocaleString(),
    }, user.uid);

    navigate("/");
  };

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h2 className="text-2xl font-bold mb-4">Add New Meal</h2>

      <input
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handleImageUpload}
        className="mb-3"
      />

      {preview && (
        <img
          ref={imgRef}
          src={preview}
          alt="meal"
          className="w-full h-48 object-cover rounded mb-3"
          onLoad={detectFood}
        />
      )}

      {loading && <p className="text-sm">Analysing image…</p>}

      <input
        className="border p-2 w-full mb-3"
        value={foodName}
        onChange={(e) => setFoodName(e.target.value)}
        placeholder="Food name"
      />

      {/* Amount + Unit */}
      <div className="flex gap-3 mb-3">
        <input
          type="number"
          className="border p-2 flex-1"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <select
          className="border p-2"
          value={unit}
          onChange={(e) => setUnit(e.target.value)}
        >
          <option value="g">grams</option>
          <option value="kg">kilograms</option>
        </select>
      </div>

      <button
        onClick={handleGetNutrition}
        className="bg-blue-600 text-white w-full py-2 rounded mb-4"
      >
        Get Nutrition Info
      </button>

      {/* Nutrition Display */}
      {nutrition && (
        <div className="bg-white shadow p-4 rounded mb-4">
          <h3 className="font-bold mb-2">Nutrition Details</h3>
          <p>Calories: {nutrition.calories} kcal</p>
          <p>Energy: {nutrition.energy.toFixed(1)} kJ</p>
          <p>Protein: {nutrition.protein} g</p>
          <p>Carbs: {nutrition.carbs} g</p>
          <p>Fat: {nutrition.fat} g</p>
          <p>Fiber: {nutrition.fiber} g</p>
        </div>
      )}

      {/* Benefits */}
      {benefits.length > 0 && (
        <div className="bg-green-50 p-4 rounded mb-4">
          <h3 className="font-bold mb-2">Health Benefits</h3>
          <ul className="list-disc list-inside text-sm">
            {benefits.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ul>
        </div>
      )}

      <button
        onClick={handleSave}
        className="bg-green-600 text-white w-full py-2 rounded"
      >
        Save Meal
      </button>
    </div>
  );
}
