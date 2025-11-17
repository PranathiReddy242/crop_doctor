
import React from 'react';
import { LayoutDashboard, LineChart, Bell } from 'lucide-react';

type View = 'dashboard' | 'monitor' | 'alerts';

interface BottomNavProps {
  activeView: View;
  setView: (view: View) => void;
  alertCount: number;
}

const NavItem = ({ icon, label, isActive, onClick, alertCount }: { icon: React.ReactNode; label: string; isActive: boolean; onClick: () => void; alertCount?: number }) => (
  <button onClick={onClick} className={`flex flex-col items-center justify-center w-full pt-2 pb-1 transition-colors duration-200 ${isActive ? 'text-green-600' : 'text-gray-500 hover:text-green-500'}`}>
    <div className="relative">
      {icon}
      {alertCount && alertCount > 0 && (
        <span className="absolute -top-1 -right-2 w-4 h-4 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
          {alertCount}
        </span>
      )}
    </div>
    <span className={`text-xs mt-1 ${isActive ? 'font-bold' : ''}`}>{label}</span>
  </button>
);


const BottomNav: React.FC<BottomNavProps> = ({ activeView, setView, alertCount }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white shadow-[0_-2px_5px_rgba(0,0,0,0.1)] flex justify-around">
      <NavItem
        icon={<LayoutDashboard />}
        label="Dashboard"
        isActive={activeView === 'dashboard'}
        onClick={() => setView('dashboard')}
      />
      <NavItem
        icon={<LineChart />}
        label="Monitor"
        isActive={activeView === 'monitor'}
        onClick={() => setView('monitor')}
      />
      <NavItem
        icon={<Bell />}
        label="Alerts"
        isActive={activeView === 'alerts'}
        onClick={() => setView('alerts')}
        alertCount={alertCount}
      />
    </div>
  );
};

export default BottomNav;
