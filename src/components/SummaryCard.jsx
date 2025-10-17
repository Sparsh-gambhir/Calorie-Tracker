import { useContext } from "react";
import { FoodContext } from "../context/FoodContext.jsx";

export default function SummaryCard() {
  const { dailyLog, totalCalories } = useContext(FoodContext);
  const totalProtein = dailyLog.reduce((sum, meal) => sum + meal.protein, 0);
  const totalFat = dailyLog.reduce((sum, meal) => sum + meal.fat, 0);
  const totalCarbs = dailyLog.reduce((sum, meal) => sum + meal.carbs, 0);
  const proteinPercent = Math.min((totalProtein / 100) * 100, 100);
  const fatPercent = Math.min((totalFat / 100) * 100, 100);
  const carbsPercent = Math.min((totalCarbs / 100) * 100, 100);

  return (
    <div className="p-6 bg-white rounded-lg shadow-md w-80">
      <h2 className="text-lg font-semibold mb-2">Daily Summary</h2>
      <p className="text-4xl font-bold">{Math.round(totalCalories)}</p>
      <p className="text-gray-600 mb-4">Total Calories</p>
      <div className="mb-3">
        <div className="flex justify-between text-sm mb-1">
          <span>Protein</span>
          <span>{Math.round(totalProtein)}g</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-500 h-2 rounded-full"
            style={{ width: `${proteinPercent}%` }}
          ></div>
        </div>
      </div>
      <div className="mb-3">
        <div className="flex justify-between text-sm mb-1">
          <span>Fat</span>
          <span>{Math.round(totalFat)}g</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-pink-500 h-2 rounded-full"
            style={{ width: `${fatPercent}%` }}
          ></div>
        </div>
      </div>
      <div>
        <div className="flex justify-between text-sm mb-1">
          <span>Carbs</span>
          <span>{Math.round(totalCarbs)}g</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-cyan-500 h-2 rounded-full"
            style={{ width: `${carbsPercent}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
}
