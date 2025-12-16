import React from 'react';
import { ArrowLeft, Settings, ArrowRight } from 'lucide-react';

interface TasksPageProps {
  onBack: () => void;
}

export const TasksPage: React.FC<TasksPageProps> = ({ onBack }) => {
  return (
    <div className="flex flex-col h-full bg-white relative pb-[80px]">
      {/* Header */}
      <div className="px-6 pt-8 pb-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 -ml-2 text-gray-400 hover:text-gray-600">
            <ArrowLeft className="w-6 h-6" />
          </button>
        </div>
        <button className="text-gray-400 hover:text-gray-600">
          <div className="w-6 h-6 rounded-full border-2 border-gray-300 flex items-center justify-center">
             <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
             {/* Bell icon placeholder or similar */}
             <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>
          </div>
        </button>
      </div>

      <div className="px-6 mb-6">
        <h1 className="text-3xl font-extrabold text-aura-black">Задачник</h1>
      </div>

      <div className="flex-1 overflow-y-auto px-6 space-y-4">
        
        {/* Red Card */}
        <div className="w-full bg-[#FF8E8E] rounded-[32px] p-6 relative overflow-hidden text-white shadow-lg shadow-red-200">
           {/* Background Cross Decor */}
           <div className="absolute right-0 bottom-0 w-32 h-32 opacity-20 translate-x-1/4 translate-y-1/4">
              <div className="w-full h-4 bg-white rotate-45 absolute top-1/2 left-0 -translate-y-1/2"></div>
              <div className="w-full h-4 bg-white -rotate-45 absolute top-1/2 left-0 -translate-y-1/2"></div>
           </div>

           <div className="flex justify-between items-start mb-2">
              <h3 className="text-xl font-bold">Работа с ошибками</h3>
              <Settings className="w-5 h-5 opacity-80" />
           </div>
           
           <div className="inline-block bg-white/30 backdrop-blur-sm px-3 py-1 rounded-lg text-xs font-bold mb-4">
             Просрочено
           </div>

           <p className="text-sm opacity-90 mb-8 leading-relaxed max-w-[85%]">
             Расписать причины поражения в конкурсе, чтобы исправиться в следующий раз<br/>
             <span className="opacity-75">До: 3 сентября 2025</span>
           </p>

           <div className="flex items-center gap-2 font-bold cursor-pointer hover:opacity-80 transition-opacity">
             Узнать причину просрочки <ArrowRight className="w-5 h-5" />
           </div>
        </div>

        {/* Blue Card */}
        <div className="w-full bg-[#A5B4FC] rounded-[32px] p-6 relative overflow-hidden text-white shadow-lg shadow-indigo-200">
           {/* Background Heart/Cloud Decor */}
           <div className="absolute right-[-20px] bottom-[-20px] w-40 h-40 bg-white/20 rounded-full blur-xl"></div>
           <div className="absolute right-4 bottom-4 w-24 h-24 bg-white/20 rounded-full blur-md"></div>

           <div className="flex justify-between items-start mb-2">
              <h3 className="text-xl font-bold">Школа</h3>
              <Settings className="w-5 h-5 opacity-80" />
           </div>
           
           <div className="inline-block bg-white/30 backdrop-blur-sm px-3 py-1 rounded-lg text-xs font-bold mb-4">
             Ждёт выполнения
           </div>

           <p className="text-sm opacity-90 mb-8 leading-relaxed max-w-[85%]">
             Выполнить домашку по русскому языку<br/>
             <span className="opacity-75">До: 21 сентября 2025</span>
           </p>

           <div className="flex items-center gap-2 font-bold cursor-pointer hover:opacity-80 transition-opacity">
             Выполнить <ArrowRight className="w-5 h-5" />
           </div>
        </div>

      </div>
    </div>
  );
};