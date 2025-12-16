import React from 'react';
import { User } from '../types';
import { Settings, User as UserIcon, ArrowRight, Plus } from 'lucide-react';

interface HomeProps {
  user: User;
  onNavigate: (screen: string) => void;
}

export const Home: React.FC<HomeProps> = ({ user, onNavigate }) => {
  return (
    <div className="flex flex-col h-full bg-white relative overflow-hidden">
       {/* Background Decor */}
       <div className="absolute top-0 left-0 w-full h-[300px] bg-gradient-to-b from-blue-50/50 to-transparent pointer-events-none"></div>

      {/* Header */}
      <div className="flex justify-between items-center px-6 pt-8 pb-4 z-10">
        <div className="flex items-center gap-3">
           <button 
             onClick={() => onNavigate('profile')}
             className="w-10 h-10 bg-white rounded-full flex items-center justify-center border border-gray-200 text-aura-deepBlue shadow-sm overflow-hidden active:scale-95 transition-transform"
           >
             <span className="font-bold text-lg">{user.name.charAt(0).toUpperCase()}</span>
           </button>
        </div>
        <button 
          onClick={() => onNavigate('settings')} 
          className="p-2 bg-white rounded-full hover:bg-gray-50 text-gray-400 shadow-sm border border-gray-100 active:scale-95 transition-transform"
        >
          <Settings className="w-6 h-6" />
        </button>
      </div>

      <div className="px-6 mb-6 z-10">
        <h1 className="text-3xl font-extrabold text-aura-black">Привет, {user.name}!</h1>
      </div>

      <div className="flex-1 overflow-y-auto pb-32 no-scrollbar z-10">
        
        {/* Horizontal Cards Scroll */}
        <div className="flex gap-4 overflow-x-auto px-6 pb-8 no-scrollbar snap-x">
          {/* Card 1: Progress */}
          <div className="snap-center shrink-0 w-[160px] h-[160px] bg-gradient-to-br from-blue-100 to-blue-200 rounded-[32px] p-5 relative overflow-hidden flex flex-col justify-between shadow-lg shadow-blue-100/50">
             <h3 className="font-bold text-aura-deepBlue leading-tight relative z-10">Ваш<br/>прогресс</h3>
             {/* Decor Graph */}
             <svg className="absolute bottom-0 left-0 w-full h-24 opacity-40 text-blue-600" viewBox="0 0 100 60" preserveAspectRatio="none">
               <path d="M0 60 L 20 40 L 40 50 L 70 10 L 100 20 V 60 H 0 Z" fill="currentColor" />
               <path d="M0 60 L 20 40 L 40 50 L 70 10 L 100 20" stroke="currentColor" strokeWidth="2" fill="none" />
             </svg>
             <div className="w-8 h-8 bg-white/40 backdrop-blur-sm rounded-full flex items-center justify-center self-end z-10">
               <ArrowRight className="w-4 h-4 text-aura-deepBlue -rotate-45" />
             </div>
          </div>

          {/* Card 2: Habits */}
          <div className="snap-center shrink-0 w-[160px] h-[160px] bg-gradient-to-br from-purple-100 to-purple-200 rounded-[32px] p-5 relative overflow-hidden flex flex-col justify-between shadow-lg shadow-purple-100/50">
             <h3 className="font-bold text-purple-900 leading-tight relative z-10">Привычки<br/>мышления</h3>
             <div className="absolute right-[-20px] bottom-[-20px] w-28 h-28 bg-purple-300/30 rounded-full"></div>
             <div className="flex items-end justify-between z-10">
                <span className="text-3xl font-bold text-white drop-shadow-sm">7/10</span>
                <div className="w-12 h-12 bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center">
                   <div className="w-2 h-2 bg-white rounded-full mr-1"></div>
                   <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
             </div>
          </div>

           {/* Card 3: Recommendations */}
           <div className="snap-center shrink-0 w-[140px] h-[160px] bg-gradient-to-br from-aura-green to-lime-200 rounded-[32px] p-5 relative overflow-hidden flex flex-col justify-between opacity-80">
             <h3 className="font-bold text-green-900 leading-tight relative z-10">Подборка<br/>для вас</h3>
             <div className="absolute right-0 bottom-0 w-16 h-16 bg-green-400/20 rounded-tl-3xl"></div>
          </div>
        </div>

        {/* Central Aura Bubble */}
        <div className="flex flex-col items-center justify-center mt-4 mb-10 relative">
          <button 
             onClick={() => onNavigate('mood-flow')}
             className="w-[300px] h-[300px] rounded-full relative flex items-center justify-center group outline-none"
          >
             {/* Outer Glow */}
             <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-200 via-purple-200 to-pink-200 blur-3xl opacity-60 animate-pulse-slow"></div>
             
             {/* Main Sphere */}
             <div className="absolute inset-4 rounded-full bg-gradient-to-br from-white via-blue-50 to-purple-50 shadow-[inset_-10px_-10px_40px_rgba(0,0,0,0.05),0_20px_40px_rgba(59,130,246,0.15)] flex items-center justify-center overflow-hidden border border-white/50">
                {/* Internal Reflections */}
                <div className="absolute top-10 right-16 w-20 h-10 bg-white opacity-40 blur-xl rounded-full rotate-45"></div>
                <div className="absolute bottom-10 left-16 w-32 h-32 bg-purple-200 opacity-20 blur-2xl rounded-full"></div>
                
                <h2 className="text-4xl font-black text-white drop-shadow-md tracking-wide relative z-10 opacity-40 group-hover:opacity-60 transition-opacity">МОЯ АУРА</h2>
             </div>
          </button>
        </div>

        {/* Bottom Banner - Diary Entry */}
        <div className="px-6">
          <div 
            onClick={() => onNavigate('diary-flow')}
            className="bg-[#F3F5F9] rounded-3xl p-5 flex items-center justify-between cursor-pointer active:scale-[0.98] transition-transform"
          >
             <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-aura-violet rounded-2xl flex items-center justify-center text-white shadow-md shadow-purple-200">
                   <Plus className="w-7 h-7" />
                </div>
                <div>
                   <p className="text-xs text-gray-500 font-medium mb-1">Расскажи о том, что тебя беспокоит</p>
                   <h4 className="font-bold text-aura-blue text-lg flex items-center gap-1">
                     Новая запись <ArrowRight className="w-4 h-4" />
                   </h4>
                </div>
             </div>
          </div>
        </div>

      </div>
    </div>
  );
};