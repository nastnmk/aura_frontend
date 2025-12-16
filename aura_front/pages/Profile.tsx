import React from 'react';
import { User, DiaryEntry } from '../types';
import { ArrowLeft, Edit2, Zap, Book, Activity } from 'lucide-react';

interface ProfileProps {
  user: User;
  entries: DiaryEntry[];
  onNavigate: (screen: string) => void;
}

export const Profile: React.FC<ProfileProps> = ({ user, entries, onNavigate }) => {
  return (
    <div className="flex flex-col h-full bg-white relative pb-[80px]">
      
      {/* Header */}
      <div className="px-6 pt-8 pb-4 flex items-center justify-between">
         <div className="flex items-center gap-4">
            <button onClick={() => onNavigate('home')} className="p-2 -ml-2 text-gray-400 hover:text-gray-600">
               <ArrowLeft className="w-6 h-6" />
            </button>
         </div>
         <h1 className="text-lg font-bold text-aura-black absolute left-1/2 -translate-x-1/2">Профиль</h1>
         <button className="p-2 text-aura-blue">
            <Edit2 className="w-5 h-5" />
         </button>
      </div>

      <div className="flex-1 overflow-y-auto px-6 no-scrollbar">
        
        {/* User Card */}
        <div className="flex flex-col items-center mt-6 mb-10">
           <div className="w-32 h-32 bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 rounded-full flex items-center justify-center text-5xl font-bold text-aura-deepBlue mb-6 shadow-xl shadow-blue-50 border-4 border-white">
             {user.name.charAt(0).toUpperCase()}
           </div>
           <h2 className="text-3xl font-extrabold text-aura-black mb-2 text-center">{user.name}</h2>
           <div className="bg-gray-50 px-4 py-1.5 rounded-full">
             <p className="text-gray-400 text-sm font-bold tracking-wide">@{user.login || 'user'}</p>
           </div>
        </div>

        {/* Stats Section */}
        <h3 className="text-lg font-bold text-aura-black mb-4 flex items-center gap-2">
          <Activity className="w-5 h-5 text-aura-blue" />
          Статистика
        </h3>

        <div className="grid grid-cols-2 gap-4 mb-6">
           {/* Entry Count */}
           <div className="bg-[#F8FAFC] rounded-3xl p-5 flex flex-col justify-between h-40 relative overflow-hidden group border border-gray-100">
              <div className="absolute top-0 right-0 w-20 h-20 bg-blue-100 rounded-bl-[40px] opacity-50 group-hover:scale-110 transition-transform"></div>
              <div className="relative z-10 w-10 h-10 bg-white rounded-full flex items-center justify-center text-aura-blue shadow-sm mb-2">
                 <Book className="w-5 h-5" />
              </div>
              <div className="relative z-10">
                 <span className="text-4xl font-black text-aura-black block mb-1">{entries.length}</span>
                 <span className="text-xs font-bold text-gray-400 uppercase leading-tight block">Записей в дневнике</span>
              </div>
           </div>

           {/* Streak Count */}
           <div className="bg-[#F8FAFC] rounded-3xl p-5 flex flex-col justify-between h-40 relative overflow-hidden group border border-gray-100">
              <div className="absolute top-0 right-0 w-20 h-20 bg-purple-100 rounded-bl-[40px] opacity-50 group-hover:scale-110 transition-transform"></div>
              <div className="relative z-10 w-10 h-10 bg-white rounded-full flex items-center justify-center text-aura-pink shadow-sm mb-2">
                 <Zap className="w-5 h-5 fill-current" />
              </div>
              <div className="relative z-10">
                 <span className="text-4xl font-black text-aura-black block mb-1">5</span>
                 <span className="text-xs font-bold text-gray-400 uppercase leading-tight block">Дней страйк ауры</span>
              </div>
           </div>
        </div>
        
        {/* Mood Summary Mockup */}
        <div className="w-full bg-gradient-to-r from-aura-green to-lime-200 rounded-3xl p-6 text-aura-deepBlue relative overflow-hidden mb-8">
           <div className="relative z-10 flex justify-between items-center">
              <div>
                 <p className="text-xs font-bold uppercase opacity-60 mb-1">Среднее настроение</p>
                 <h4 className="text-2xl font-bold">Отличное</h4>
              </div>
              <div className="text-4xl">😊</div>
           </div>
        </div>

      </div>
    </div>
  );
};