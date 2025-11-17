
import { useState, useEffect } from 'react';
import type { SensorData, HistoricalDataPoint } from '../types';

const generateRandomValue = (base: number, range: number) => {
  return base + (Math.random() - 0.5) * range;
};

export const useMockSensors = () => {
  const [sensorData, setSensorData] = useState<SensorData>({
    temperature: { value: 25, unit: '°C' },
    humidity: { value: 60, unit: '%' },
    soilMoisture: { value: 50, unit: '%' },
    leafWetness: { value: 15, unit: '%' },
  });

  const [historicalData, setHistoricalData] = useState<HistoricalDataPoint[]>(() => {
    const initialData: HistoricalDataPoint[] = [];
    const now = new Date();
    for (let i = 24; i >= 0; i--) {
        const time = new Date(now.getTime() - i * 60 * 60 * 1000);
        initialData.push({
            time: time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }),
            temperature: generateRandomValue(25, 5),
            humidity: generateRandomValue(60, 20),
            soilMoisture: generateRandomValue(50, 30),
        });
    }
    return initialData;
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setSensorData({
        temperature: { value: generateRandomValue(sensorData.temperature.value, 1), unit: '°C' },
        humidity: { value: generateRandomValue(sensorData.humidity.value, 5), unit: '%' },
        soilMoisture: { value: generateRandomValue(sensorData.soilMoisture.value, 4), unit: '%' },
        leafWetness: { value: Math.max(0, generateRandomValue(sensorData.leafWetness.value, 10)), unit: '%' },
      });

      setHistoricalData(prevData => {
        const now = new Date();
        const newDataPoint: HistoricalDataPoint = {
            time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }),
            temperature: sensorData.temperature.value,
            humidity: sensorData.humidity.value,
            soilMoisture: sensorData.soilMoisture.value,
        };
        const newHistory = [...prevData.slice(1), newDataPoint];
        return newHistory;
      });
    }, 5000); // Update every 5 seconds

    return () => clearInterval(interval);
     // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sensorData]);

  return { sensorData, historicalData };
};
