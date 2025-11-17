import React, { useRef } from 'react';
import type { SensorData } from '../types';
import SensorCard from './SensorCard';
import RiskMeter from './RiskMeter';
import { Camera, Wind, Droplets, Thermometer } from 'lucide-react';

interface DashboardProps {
  sensorData: SensorData;
  onAnalyze: (imageDataUrl: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ sensorData, onAnalyze }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleScanClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageDataUrl = e.target?.result as string;
        onAnalyze(imageDataUrl);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-6">
      <button
        onClick={handleScanClick}
        className="w-full flex items-center justify-center gap-3 bg-green-600 text-white font-bold py-4 px-4 rounded-xl shadow-lg hover:bg-green-700 transition-transform transform hover:scale-105"
      >
        <Camera size={28} />
        <span className="text-xl">Scan Leaf Now</span>
      </button>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept="image/*"
        capture="environment"
      />
      
      <div className="text-center">
        <h2 className="text-lg font-semibold text-gray-700 mb-2">Overall Disease Risk</h2>
        <RiskMeter sensorData={sensorData} />
      </div>

      <div>
        <h2 className="text-lg font-semibold text-gray-700 mb-3">Live Environmental Data</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <SensorCard
            title="Temperature"
            value={sensorData.temperature.value.toFixed(1)}
            unit={sensorData.temperature.unit}
            icon={<Thermometer className="text-red-500" />}
          />
          <SensorCard
            title="Humidity"
            value={sensorData.humidity.value.toFixed(1)}
            unit={sensorData.humidity.unit}
            icon={<Droplets className="text-blue-500" />}
          />
          <SensorCard
            title="Soil Moisture"
            value={sensorData.soilMoisture.value.toFixed(1)}
            unit={sensorData.soilMoisture.unit}
            icon={<div className="text-orange-500">💧</div>}
          />
          <SensorCard
            title="Leaf Wetness"
            value={sensorData.leafWetness.value.toFixed(1)}
            unit={sensorData.leafWetness.unit}
            icon={<Wind className="text-gray-500" />}
          />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;