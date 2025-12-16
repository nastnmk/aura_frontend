import React from 'react';

interface CalendarMonthProps {
  currentDate: Date;
  entries: any[];
  onSelectDate: (date: Date) => void;
  selectedDate: Date;
}

export const CalendarMonth: React.FC<CalendarMonthProps> = ({ currentDate, entries, onSelectDate, selectedDate }) => {
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const days = new Date(year, month + 1, 0).getDate();
    const firstDay = new Date(year, month, 1).getDay(); // 0 = Sunday
    const firstDayAdjusted = firstDay === 0 ? 6 : firstDay - 1; 
    return { days, firstDay: firstDayAdjusted };
  };

  const { days, firstDay } = getDaysInMonth(currentDate);
  const weekDays = ['ПН', 'ВТ', 'СР', 'ЧТ', 'ПТ', 'СБ', 'ВС'];
  const monthNames = [
    'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
    'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'
  ];

  const hasEntry = (day: number) => {
    return entries.some(e => {
      const d = new Date(e.date);
      return d.getDate() === day && d.getMonth() === currentDate.getMonth() && d.getFullYear() === currentDate.getFullYear();
    });
  };

  const isSelected = (day: number) => {
    return selectedDate.getDate() === day && selectedDate.getMonth() === currentDate.getMonth() && selectedDate.getFullYear() === currentDate.getFullYear();
  };

  return (
    <div className="w-full">
      <h2 className="text-xl font-bold text-gray-800 mb-4 capitalize">
        {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
      </h2>
      
      <div className="grid grid-cols-7 gap-1 mb-2">
        {weekDays.map(d => (
          <div key={d} className="text-center text-xs font-bold text-gray-400 uppercase py-2">
            {d}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-y-2 gap-x-1">
        {Array.from({ length: firstDay }).map((_, i) => (
          <div key={`empty-${i}`} />
        ))}
        {Array.from({ length: days }).map((_, i) => {
          const day = i + 1;
          const active = hasEntry(day);
          const selected = isSelected(day);
          
          return (
            <button
              key={day}
              onClick={() => {
                const newDate = new Date(currentDate);
                newDate.setDate(day);
                onSelectDate(newDate);
              }}
              className={`
                h-10 w-10 mx-auto rounded-xl flex flex-col items-center justify-center text-sm font-semibold transition-all relative
                ${selected 
                  ? 'bg-aura-blue text-white shadow-lg shadow-blue-200' 
                  : 'text-gray-700 hover:bg-gray-100'}
              `}
            >
              {day}
              {active && !selected && (
                <div className="absolute bottom-1 w-1 h-1 bg-aura-blue rounded-full"></div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};