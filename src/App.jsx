import "./App.css";
import CaloriesChart from "./components/CaloriesChart";
import FoodLog from "./components/FoodLog";
import Header from "./components/Header";
import SummaryCard from "./components/SummaryCard";
import { FoodProvider } from "./context/FoodProvider.jsx";
function App() {
  return (
    <FoodProvider>
      <Header />
      <div className="max-w-6xl mx-auto p-4">
        {/* Top row: FoodLog + Summary */}
        <div className="flex flex-col lg:flex-row gap-6 mb-6">
          <div className="flex-1">
            <FoodLog />
          </div>
          <div className="w-full lg:w-1/3">
            <SummaryCard />
          </div>
        </div>

        {/* Bottom row: CaloriesChart full width */}
        <div>
          <CaloriesChart />
        </div>
      </div>
    </FoodProvider>
  );
}

export default App;
