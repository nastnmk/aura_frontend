import React from 'react';
import { Home, Book, CheckSquare } from 'lucide-react';
import { Screen } from '../types';

interface BottomNavProps {
  currentScreen: Screen;
  onNavigate: (screen: Screen) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentScreen, onNavigate }) => {
  const navItems = [
    { id: 'tasks', label: 'Задачник', icon: CheckSquare },
    { id: 'home', label: 'Главная', icon: Home },
    { id: 'calendar', label: 'Дневник', icon: Book },
  ];

  return (
    <div className="absolute bottom-0 left-0 w-full bg-white border-t border-gray-100 pb-safe pt-2 px-6 flex justify-between items-end h-[80px] z-40 rounded-t-3xl shadow-[0_-4px_20px_rgba(0,0,0,0.03)]">
      {navItems.map((item) => {
        const isActive = currentScreen === item.id;
        const Icon = item.icon;
        
        return (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id as Screen)}
            className={`flex flex-col items-center gap-1 w-20 transition-all duration-300 pb-4 group`}
          >
            <div className={`p-2 rounded-2xl transition-all duration-300 ${isActive ? 'bg-aura-blue/10 -translate-y-2' : 'group-hover:bg-gray-50'}`}>
              <Icon 
                className={`w-6 h-6 transition-colors duration-300 ${isActive ? 'text-aura-blue fill-current' : 'text-gray-400'}`} 
                strokeWidth={isActive ? 2.5 : 2}
              />
            </div>
            <span className={`text-[10px] font-bold transition-colors duration-300 ${isActive ? 'text-aura-blue' : 'text-gray-400'}`}>
              {item.label}
            </span>
          </button>
        );
      })}
    </div>
  );
};