import { useContext, useMemo, useState, useEffect } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { FoodContext } from "../context/FoodContext.jsx";

export default function CaloriesChart() {
  const { dailyLog } = useContext(FoodContext);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  // Update isMobile on resize
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const chartData = useMemo(() => {
    const hours = Array.from({ length: 24 }, (_, i) => i);
    const data = hours.map(hour => ({ hour, calories: 0 }));

    dailyLog.forEach(meal => {
      if (meal.timestamp) {
        const mealDate = new Date(meal.timestamp);
        const hour = mealDate.getHours();
        data[hour].calories += meal.calories;
      }
    });

    return data;
  }, [dailyLog]);

  const formatTick = hour => {
    const suffix = hour >= 12 ? "PM" : "AM";
    const h = hour % 12 === 0 ? 12 : hour % 12;
    return `${h} ${suffix}`;
  };

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const hour = payload[0].payload.hour;
      const mealsInHour = dailyLog.filter(meal => {
        const mealDate = new Date(meal.timestamp);
        return mealDate.getHours() === hour;
      });

      return (
        <div className="bg-white p-2 rounded shadow border text-sm">
          <strong>{formatTick(hour)}</strong>
          {mealsInHour.map((meal, idx) => {
            const mealDate = new Date(meal.timestamp);
            const h = mealDate.getHours() % 12 || 12;
            const m = mealDate.getMinutes().toString().padStart(2, "0");
            const suffix = mealDate.getHours() >= 12 ? "PM" : "AM";
            return (
              <div key={idx}>
                {meal.name} - {Math.round(meal.calories)} kcal ({h}:{m} {suffix})
              </div>
            );
          })}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="p-4 bg-white rounded-lg shadow-md mt-6">
      <h2 className="text-xl font-bold mb-4">Calories Throughout the Day</h2>

      <div className="w-full h-64 md:h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis
              dataKey="hour"
              tickFormatter={formatTick}
              ticks={isMobile ? [0, 6, 12, 18] : [0, 3, 6, 9, 12, 15, 18, 21]}
              interval={0}
              angle={isMobile ? -30 : 0}
              textAnchor={isMobile ? "end" : "middle"}
            />
            <YAxis />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="calories" fill="#3b82f6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
