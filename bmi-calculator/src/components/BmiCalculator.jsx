import { useState } from "react";

export default function BmiCalculator() {
  const [weight, setWeight] = useState(0);
  const [height, setHeight] = useState(0);

  const bmi = (weight / (height / 100) ** 2).toFixed(1);

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-200 p-5">
      <div className="bg-white w-full max-w-md shadow-lg rounded-lg">
        <div className="bg-blue-800 text-white text-center py-4 rounded-t-lg">
          <h1 className="text-2xl font-bold">BMI CALCULATOR</h1>
        </div>

        <div className="p-6">
          <label className="font-medium block mb-1">
            Weight: <span className="font-semibold">{weight} kg</span>
          </label>
          <input
            type="range"
            min="40"
            max="200"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="w-full accent-blue-600 mb-6"
          />

          <label className="font-medium block mb-1">
            Height: <span className="font-semibold">{height} cm</span>
          </label>
          <input
            type="range"
            min="140"
            max="250"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            className="w-full accent-blue-600 mb-6"
          />

          <div className="text-center mt-6">
            <p className="text-lg font-medium">Your BMI is</p>
            <div className="mt-3 bg-blue-700 text-white inline-block px-6 py-2 rounded-full text-xl">
              {bmi}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
