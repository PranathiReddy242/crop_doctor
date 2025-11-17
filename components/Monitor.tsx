
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { HistoricalDataPoint } from '../types';
import { Card } from './common/Card';

interface MonitorProps {
  historicalData: HistoricalDataPoint[];
}

const Monitor: React.FC<MonitorProps> = ({ historicalData }) => {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-green-800 text-center">24-Hour Sensor Readings</h2>
      
      <Card>
        <h3 className="text-lg font-semibold text-gray-700 mb-4">Temperature (°C)</h3>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={historicalData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" fontSize={12} />
            <YAxis domain={['dataMin - 2', 'dataMax + 2']} fontSize={12}/>
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="temperature" stroke="#ef4444" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </Card>
      
      <Card>
        <h3 className="text-lg font-semibold text-gray-700 mb-4">Humidity (%)</h3>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={historicalData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" fontSize={12}/>
            <YAxis domain={[0, 100]} fontSize={12}/>
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="humidity" stroke="#3b82f6" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      <Card>
        <h3 className="text-lg font-semibold text-gray-700 mb-4">Soil Moisture (%)</h3>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={historicalData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" fontSize={12} />
            <YAxis domain={[0, 100]} fontSize={12}/>
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="soilMoisture" stroke="#f97316" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </Card>

    </div>
  );
};

export default Monitor;
