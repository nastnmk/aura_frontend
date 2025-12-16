import React, { useState } from 'react';
import { DiaryEntry } from '../types';
import { Plus, ArrowLeft, X } from 'lucide-react';
import { Button } from '../components/Button';

interface CalendarPageProps {
  entries: DiaryEntry[];
  onNewEntry: () => void;
  onBack: () => void;

  selectedDate: Date;
  onSelectDate: (d: Date) => void;
  loading?: boolean;
}

export const CalendarPage: React.FC<CalendarPageProps> = ({
  entries,
  onNewEntry,
  onBack,
  selectedDate,
  onSelectDate,
  loading = false
}) => {


  // Generate week days centered around selected date or fixed week
  const weekDays = [];
  const startOfWeek = new Date(selectedDate);
  startOfWeek.setDate(selectedDate.getDate() - selectedDate.getDay() + 1); // Start Monday
  
  for (let i = 0; i < 7; i++) {
    const d = new Date(startOfWeek);
    d.setDate(startOfWeek.getDate() + i);
    weekDays.push(d);
  }

  const safeEntries = Array.isArray(entries) ? entries : [];
const dayEntries = safeEntries.filter(e => {
    const d = new Date(e.date);
    return d.getDate() === selectedDate.getDate() && 
           d.getMonth() === selectedDate.getMonth() && 
           d.getFullYear() === selectedDate.getFullYear();
  });

  const weekDayNames = ['ВС', 'ПН', 'ВТ', 'СР', 'ЧТ', 'ПТ', 'СБ'];

  return (
    <div className="flex flex-col h-full bg-white relative pb-[80px]">
      
      {/* Header */}
      <div className="px-6 pt-8 pb-4 flex items-center justify-between">
         <div className="flex items-center gap-4">
            <button onClick={onBack} className="p-2 -ml-2 text-gray-400 hover:text-gray-600">
               <ArrowLeft className="w-6 h-6" />
            </button>
         </div>
         <button className="text-gray-400">
             <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>
         </button>
      </div>

      <div className="px-6 mb-2">
        <h1 className="text-3xl font-extrabold text-aura-black mb-1">Дневник</h1>
        <div className="flex items-center gap-2 text-gray-400 text-sm font-medium">
           <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m15 18-6-6 6-6"/></svg>
           <span className="capitalize">{selectedDate.toLocaleString('default', { month: 'long', year: 'numeric' })}</span>
           <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 18 6-6-6-6"/></svg>
        </div>
      </div>

      {/* Week Strip */}
      <div className="px-4 mb-6">
         <div className="flex justify-between items-center">
            {weekDays.map((date, idx) => {
               const isSelected = date.getDate() === selectedDate.getDate();
               return (
                  <div key={idx} className="flex flex-col items-center gap-2">
                     <span className="text-xs font-bold text-gray-300 uppercase">{weekDayNames[date.getDay()]}</span>
                     <button
                        onClick={() => onSelectDate(date)}
                        className={`w-10 h-10 flex items-center justify-center rounded-xl font-bold text-lg transition-all ${
                           isSelected 
                             ? 'bg-aura-blue text-white shadow-md shadow-blue-200' 
                             : 'bg-white text-aura-black border border-gray-100'
                        }`}
                     >
                        {date.getDate()}
                     </button>
                  </div>
               );
            })}
         </div>
      </div>

      {/* Entries List */}
      <div className="flex-1 overflow-y-auto px-6 space-y-4 pb-20">
        {dayEntries.length === 0 ? (
          <div className="text-center mt-10 opacity-50">
            <p className="text-gray-400">На этот день записей нет</p>
          </div>
        ) : (
          dayEntries.map((entry, idx) => (
             <div key={entry.id} className="w-full bg-gradient-to-r from-[#9F9FFF] to-[#C8BFFF] rounded-[24px] p-5 text-white relative shadow-lg shadow-indigo-100">
                <button className="absolute top-4 right-4 text-white/70 hover:text-white">
                   <X className="w-5 h-5" />
                </button>
                
                {/* Decor Heart */}
                <div className="absolute right-[-10px] bottom-[-10px] w-32 h-32 text-white/10 fill-current">
                   <svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
                </div>

                <div className="mb-3">
                   <div className="text-xs font-bold opacity-80 mb-1">Событие</div>
                   <div className="text-sm font-medium leading-snug">{entry.trigger || 'Без описания'}</div>
                </div>

                <div className="mb-4">
                   <div className="text-xs font-bold opacity-80 mb-1">Вывод</div>
                   <div className="text-xs leading-snug opacity-90">{entry.reframe || entry.automaticThought || '...'}</div>
                </div>

                {/* Progress Bar Mockup */}
                <div className="flex items-center gap-2">
                   <div className="flex-1 h-2 bg-white/30 rounded-full overflow-hidden flex gap-1 p-0.5">
                      <div className="h-full bg-white rounded-full flex-1"></div>
                      <div className="h-full bg-white rounded-full flex-1"></div>
                      <div className="h-full bg-white rounded-full flex-1"></div>
                      <div className="h-full bg-white rounded-full flex-1"></div>
                      <div className="h-full bg-white/50 rounded-full flex-1"></div>
                   </div>
                   <span className="text-xs font-bold">5/5</span>
                </div>
             </div>
          ))
        )}
      </div>

      {/* FAB */}
      <div className="absolute bottom-[100px] right-6 z-20">
         <button 
           onClick={onNewEntry}
           className="w-16 h-16 bg-aura-blue rounded-full flex items-center justify-center text-white shadow-xl shadow-blue-300 active:scale-95 transition-transform"
         >
            <Plus className="w-8 h-8" />
         </button>
      </div>

    </div>
  );
};