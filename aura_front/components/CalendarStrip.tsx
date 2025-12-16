import React from 'react';

interface CalendarStripProps {
  selectedDate: Date;
  onSelectDate: (date: Date) => void;
}

export const CalendarStrip: React.FC<CalendarStripProps> = ({ selectedDate, onSelectDate }) => {
  const generateDays = () => {
    const days = [];
    const today = new Date();
    for (let i = -3; i <= 3; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      days.push(d);
    }
    return days;
  };

  const days = generateDays();
  const weekDays = ['ВС', 'ПН', 'ВТ', 'СР', 'ЧТ', 'ПТ', 'СБ'];

  const isSameDay = (d1: Date, d2: Date) => {
    return d1.getDate() === d2.getDate() && 
           d1.getMonth() === d2.getMonth() && 
           d1.getFullYear() === d2.getFullYear();
  };

  return (
    <div className="w-full overflow-x-auto no-scrollbar py-4">
      <div className="flex justify-between px-4 gap-2 min-w-max">
        {days.map((date, index) => {
          const isSelected = isSameDay(date, selectedDate);
          const isToday = isSameDay(date, new Date());
          
          return (
            <button
              key={index}
              onClick={() => onSelectDate(date)}
              className={`flex flex-col items-center justify-center w-12 h-16 rounded-xl transition-all duration-200 ${
                isSelected 
                  ? 'bg-aura-deepBlue text-white shadow-lg shadow-blue-200 scale-105' 
                  : 'bg-white text-gray-400 border border-gray-100'
              }`}
            >
              <span className="text-[10px] font-medium mb-1">
                {weekDays[date.getDay()]}
              </span>
              <span className={`text-lg font-bold ${isSelected ? 'text-white' : 'text-gray-800'}`}>
                {date.getDate()}
              </span>
              {isToday && !isSelected && (
                <div className="w-1 h-1 rounded-full bg-aura-deepBlue mt-1"></div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};