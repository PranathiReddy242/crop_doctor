
import React from 'react';
import type { SensorData } from '../types';
import { TEMP_THRESHOLD, HUMIDITY_THRESHOLD } from '../constants';

interface RiskMeterProps {
  sensorData: SensorData;
}

const RiskMeter: React.FC<RiskMeterProps> = ({ sensorData }) => {
  const calculateRisk = () => {
    let riskScore = 0;
    if (sensorData.temperature.value > TEMP_THRESHOLD.high || sensorData.temperature.value < TEMP_THRESHOLD.low) {
      riskScore += 1;
    }
    if (sensorData.humidity.value > HUMIDITY_THRESHOLD.high || sensorData.humidity.value < HUMIDITY_THRESHOLD.low) {
      riskScore += 2;
    }
    if (sensorData.leafWetness.value > 50) {
      riskScore += 1;
    }
    
    if (riskScore >= 3) return { level: 'High', color: 'bg-red-500', width: '100%' };
    if (riskScore >= 2) return { level: 'Medium', color: 'bg-yellow-500', width: '66%' };
    return { level: 'Low', color: 'bg-green-500', width: '33%' };
  };

  const risk = calculateRisk();

  return (
    <div className="w-full max-w-sm mx-auto">
      <div className="w-full bg-gray-200 rounded-full h-4">
        <div
          className={`h-4 rounded-full transition-all duration-500 ${risk.color}`}
          style={{ width: risk.width }}
        ></div>
      </div>
      <p className={`text-center mt-2 font-bold text-lg ${risk.color.replace('bg','text')}`}>
        {risk.level} Risk
      </p>
    </div>
  );
};

export default RiskMeter;
