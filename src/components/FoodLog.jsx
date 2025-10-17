import { useContext, useState } from "react";
import { FoodContext } from "../context/FoodContext.jsx";

export default function FoodLog() {
  const { foods, dailyLog, addMeal, removeMeal } = useContext(FoodContext);
  const [search, setSearch] = useState("");
  const [grams, setGrams] = useState(100); 

  const filteredFoods =
    foods && foods.length > 0
      ? foods.filter(f =>
          f.name.toLowerCase().includes(search.toLowerCase())
        )
      : [];

  return (
    <div className="w-full max-w-2xl mx-auto px-2">
      {/* Search Inputs */}
      <input
        type="text"
        placeholder="Search foods..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        className="border p-2 rounded w-full mb-2"
      />
      <input
        type="number"
        min="1"
        value={grams}
        onChange={e => setGrams(e.target.value)}
        placeholder="100g"
        className="border p-2 rounded w-full mb-4"
      />

      {/* Search Suggestions */}
      {search && (
        <div className="border rounded mb-6 bg-white shadow max-h-60 overflow-y-auto">
          {filteredFoods.length > 0 ? (
            filteredFoods.map(food => (
              <div
                key={food.name}
                className="flex justify-between items-center p-2 hover:bg-gray-100 cursor-pointer"
              >
                <div>
                  <p className="font-bold">{food.name}</p>
                  <p className="text-sm">{food.calories} kcal</p>
                </div>
                <button
                  onClick={() => addMeal(food, Number(grams))}
                  className="text-3xl px-3 py-1 rounded"
                >
                  +
                </button>
              </div>
            ))
          ) : (
            <p className="p-2 text-gray-500">No matches found</p>
          )}
        </div>
      )}

      <h2 className="text-xl font-bold mb-2">Food Log</h2>

      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto border rounded">
        <table className="min-w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2">Food</th>
              <th className="px-4 py-2">Qty</th>
              <th className="px-4 py-2">Grams</th>
              <th className="px-4 py-2">Calories</th>
              <th className="px-4 py-2">Protein</th>
              <th className="px-4 py-2">Fat</th>
              <th className="px-4 py-2">Carbs</th>
              <th className="px-4 py-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {dailyLog && dailyLog.length > 0 ? (
              dailyLog.map((food, idx) => (
                <tr key={idx} className="border-t">
                  <td className="px-4 py-2">{food.name}</td>
                  <td className="px-4 py-2">{food.quantity}</td>
                  <td className="px-4 py-2">{food.grams}g</td>
                  <td className="px-4 py-2">{Math.round(food.calories)}</td>
                  <td className="px-4 py-2">{Math.round(food.protein)}g</td>
                  <td className="px-4 py-2">{Math.round(food.fat)}g</td>
                  <td className="px-4 py-2">{Math.round(food.carbs)}g</td>
                  <td className="px-4 py-2 flex gap-1">
                    <button
                      onClick={() => removeMeal(food.name)}
                      className="text-2xl px-2 py-1 rounded bg-red-200"
                    >
                      -
                    </button>
                    <button
                      onClick={() => addMeal(food, food.lastAddedGrams || 100)}
                      className="text-2xl px-2 py-1 rounded bg-green-200"
                    >
                      +
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className="text-center text-gray-500 py-4">
                  No meals logged yet
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden space-y-2">
        {dailyLog && dailyLog.length > 0 ? (
          dailyLog.map(food => (
            <div key={food.name} className="border p-3 rounded shadow">
              <p className="font-bold">{food.name}</p>
              <p>{food.grams}g • {Math.round(food.calories)} kcal</p>
              <p>
                Protein: {Math.round(food.protein)}g | Fat: {Math.round(food.fat)}g | Carbs: {Math.round(food.carbs)}g
              </p>
              <div className="flex mt-2 gap-2">
                <button
                  onClick={() => removeMeal(food.name)}
                  className="flex-1 py-1 rounded bg-red-200"
                >
                  -
                </button>
                <button
                  onClick={() => addMeal(food, food.lastAddedGrams || 100)}
                  className="flex-1 py-1 rounded bg-green-200"
                >
                  +
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500 py-4">No meals logged yet</p>
        )}
      </div>
    </div>
  );
}
