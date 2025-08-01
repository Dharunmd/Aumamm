import { useState, useEffect } from "react";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function CalculatorSection() {
  const [width, setWidth] = useState([1.5]);
  const [height, setHeight] = useState([1.0]);
  const [efficiency, setEfficiency] = useState([12]);
  const [weather, setWeather] = useState("1");

  const [calculations, setCalculations] = useState({
    powerOutput: 108,
    dailyOutput: 2.6,
    monthlyOutput: 78,
    co2Saved: 35,
    wasteProcessed: 1.5,
    panelArea: 1.5
  });

  useEffect(() => {
    const area = width[0] * height[0];
    const efficiencyDecimal = efficiency[0] / 100;
    const weatherFactor = parseFloat(weather);
    
    // Standard solar irradiance: 1000 W/m²
    const standardIrradiance = 1000;
    const peakPower = area * efficiencyDecimal * standardIrradiance * weatherFactor;
    
    // Daily generation (assuming 5 peak sun hours average)
    const dailyGen = (peakPower * 5) / 1000; // Convert to kWh
    
    // Monthly generation
    const monthlyGen = dailyGen * 30;
    
    // CO2 saved: ~0.45 kg per kWh
    const co2SavedValue = monthlyGen * 0.45;
    
    // Waste processed (estimated 1 kg per m²)
    const wasteValue = area;

    setCalculations({
      powerOutput: Math.round(peakPower),
      dailyOutput: parseFloat(dailyGen.toFixed(1)),
      monthlyOutput: Math.round(monthlyGen),
      co2Saved: Math.round(co2SavedValue),
      wasteProcessed: parseFloat(wasteValue.toFixed(1)),
      panelArea: parseFloat(area.toFixed(1))
    });
  }, [width, height, efficiency, weather]);

  return (
    <section id="calculator" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-forest mb-4">Power Output Calculator</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Estimate the electricity generation potential of your Aumamm solar panel based on size and efficiency parameters.
          </p>
        </div>

        <div className="bg-gradient-to-br from-sage/5 to-ocean/5 rounded-2xl p-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Calculator Inputs */}
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-forest mb-6">Panel Specifications</h3>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-4">
                    Panel Width: {width[0]}m
                  </label>
                  <Slider
                    value={width}
                    onValueChange={setWidth}
                    max={3}
                    min={0.5}
                    step={0.1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-gray-500 mt-1">
                    <span>0.5m</span>
                    <span>3.0m</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-4">
                    Panel Height: {height[0]}m
                  </label>
                  <Slider
                    value={height}
                    onValueChange={setHeight}
                    max={2}
                    min={0.5}
                    step={0.1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-gray-500 mt-1">
                    <span>0.5m</span>
                    <span>2.0m</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-4">
                    Efficiency: {efficiency[0]}%
                  </label>
                  <Slider
                    value={efficiency}
                    onValueChange={setEfficiency}
                    max={15}
                    min={8}
                    step={0.5}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-gray-500 mt-1">
                    <span>8%</span>
                    <span>15%</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Weather Condition</label>
                  <Select value={weather} onValueChange={setWeather}>
                    <SelectTrigger className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">Full Sun</SelectItem>
                      <SelectItem value="0.8">Partly Cloudy</SelectItem>
                      <SelectItem value="0.6">Overcast</SelectItem>
                      <SelectItem value="0.4">Heavy Clouds</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Calculator Results */}
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-forest mb-6">Estimated Output</h3>
              
              <div className="space-y-4">
                <div className="bg-white p-6 rounded-xl border border-gray-200">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-forest mb-2">
                      {calculations.powerOutput}<span className="text-2xl">W</span>
                    </div>
                    <div className="text-gray-600">Peak Power Output</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-sage/10 p-4 rounded-xl text-center">
                    <div className="text-2xl font-bold text-sage mb-1">
                      {calculations.dailyOutput}<span className="text-lg">kWh</span>
                    </div>
                    <div className="text-sm text-gray-600">Daily Generation</div>
                  </div>
                  <div className="bg-ocean/10 p-4 rounded-xl text-center">
                    <div className="text-2xl font-bold text-ocean mb-1">
                      {calculations.monthlyOutput}<span className="text-lg">kWh</span>
                    </div>
                    <div className="text-sm text-gray-600">Monthly Generation</div>
                  </div>
                </div>

                <div className="bg-sunshine/20 p-6 rounded-xl">
                  <h4 className="font-semibold text-forest mb-3">Environmental Impact</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">CO₂ Saved (Monthly):</span>
                      <span className="font-medium">{calculations.co2Saved} kg</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Waste Processed:</span>
                      <span className="font-medium">{calculations.wasteProcessed} kg</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Panel Area:</span>
                      <span className="font-medium">{calculations.panelArea} m²</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
