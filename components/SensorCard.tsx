
import React from 'react';
import { Card } from './common/Card';

interface SensorCardProps {
  title: string;
  value: string;
  unit: string;
  icon: React.ReactNode;
}

const SensorCard: React.FC<SensorCardProps> = ({ title, value, unit, icon }) => {
  return (
    <Card className="text-center p-3">
      <div className="flex justify-center items-center text-3xl mb-2">
        {icon}
      </div>
      <h4 className="text-sm font-semibold text-gray-600">{title}</h4>
      <p className="text-lg font-bold text-gray-800">
        {value} <span className="text-sm font-normal">{unit}</span>
      </p>
    </Card>
  );
};

export default SensorCard;
