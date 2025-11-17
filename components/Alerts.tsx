
import React from 'react';
import type { Alert } from '../types';
import { AlertTriangle, Info, Bell } from 'lucide-react';
import { Card } from './common/Card';

interface AlertsProps {
  alerts: Alert[];
}

const AlertIcon = ({ type }: { type: Alert['type'] }) => {
  switch (type) {
    case 'warning':
      return <AlertTriangle className="text-yellow-500" />;
    case 'danger':
      return <AlertTriangle className="text-red-500" />;
    case 'info':
    default:
      return <Info className="text-blue-500" />;
  }
};

const Alerts: React.FC<AlertsProps> = ({ alerts }) => {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-green-800 text-center">Notifications</h2>
      {alerts.length === 0 ? (
        <Card>
            <div className="text-center text-gray-500 py-8">
                <Bell size={48} className="mx-auto mb-4" />
                <p>No new alerts.</p>
                <p>We'll notify you of any important updates.</p>
            </div>
        </Card>
      ) : (
        <div className="space-y-3">
          {alerts.map(alert => (
            <div key={alert.id} className="bg-white p-4 rounded-lg shadow flex items-start gap-4">
              <div className="flex-shrink-0">
                <AlertIcon type={alert.type} />
              </div>
              <div className="flex-grow">
                <p className="font-medium text-gray-800">{alert.message}</p>
                <p className="text-xs text-gray-500 mt-1">
                  {alert.timestamp.toLocaleString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Alerts;
