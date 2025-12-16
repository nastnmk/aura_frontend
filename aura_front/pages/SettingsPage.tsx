import React from 'react';
import { ArrowLeft, Bell, Shield, HelpCircle, LogOut, ChevronRight, Moon, Globe } from 'lucide-react';

interface SettingsPageProps {
  onBack: () => void;
  onLogout: () => void;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({ onBack, onLogout }) => {
  return (
    <div className="flex flex-col h-full bg-white relative">
       {/* Header */}
       <div className="px-6 pt-8 pb-4 flex items-center justify-between">
         <div className="flex items-center gap-4">
            <button onClick={onBack} className="p-2 -ml-2 text-gray-400 hover:text-gray-600">
               <ArrowLeft className="w-6 h-6" />
            </button>
         </div>
         <h1 className="text-lg font-bold text-aura-black absolute left-1/2 -translate-x-1/2">Настройки</h1>
         <div className="w-10"></div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-6">
         
         {/* Group 1: App */}
         <div>
            <h3 className="text-xs font-bold text-gray-400 uppercase mb-3 ml-2">Приложение</h3>
            <div className="space-y-2">
               <button className="w-full bg-gray-50 p-4 rounded-2xl flex items-center justify-between active:scale-[0.99] transition-transform">
                  <div className="flex items-center gap-4">
                     <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-gray-600 shadow-sm">
                        <Bell className="w-4 h-4" />
                     </div>
                     <span className="font-bold text-aura-black">Уведомления</span>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-300" />
               </button>
               <button className="w-full bg-gray-50 p-4 rounded-2xl flex items-center justify-between active:scale-[0.99] transition-transform">
                  <div className="flex items-center gap-4">
                     <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-gray-600 shadow-sm">
                        <Moon className="w-4 h-4" />
                     </div>
                     <span className="font-bold text-aura-black">Оформление</span>
                  </div>
                  <div className="flex items-center gap-2">
                     <span className="text-sm text-gray-400 font-medium">Светлое</span>
                     <ChevronRight className="w-5 h-5 text-gray-300" />
                  </div>
               </button>
                <button className="w-full bg-gray-50 p-4 rounded-2xl flex items-center justify-between active:scale-[0.99] transition-transform">
                  <div className="flex items-center gap-4">
                     <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-gray-600 shadow-sm">
                        <Globe className="w-4 h-4" />
                     </div>
                     <span className="font-bold text-aura-black">Язык</span>
                  </div>
                  <div className="flex items-center gap-2">
                     <span className="text-sm text-gray-400 font-medium">Русский</span>
                     <ChevronRight className="w-5 h-5 text-gray-300" />
                  </div>
               </button>
            </div>
         </div>

         {/* Group 2: Account & Security */}
         <div>
            <h3 className="text-xs font-bold text-gray-400 uppercase mb-3 ml-2">Аккаунт</h3>
            <div className="space-y-2">
               <button className="w-full bg-gray-50 p-4 rounded-2xl flex items-center justify-between active:scale-[0.99] transition-transform">
                  <div className="flex items-center gap-4">
                     <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-gray-600 shadow-sm">
                        <Shield className="w-4 h-4" />
                     </div>
                     <span className="font-bold text-aura-black">Безопасность</span>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-300" />
               </button>
            </div>
         </div>

         {/* Group 3: Support */}
         <div>
            <h3 className="text-xs font-bold text-gray-400 uppercase mb-3 ml-2">Инфо</h3>
            <div className="space-y-2">
               <button className="w-full bg-gray-50 p-4 rounded-2xl flex items-center justify-between active:scale-[0.99] transition-transform">
                  <div className="flex items-center gap-4">
                     <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-gray-600 shadow-sm">
                        <HelpCircle className="w-4 h-4" />
                     </div>
                     <span className="font-bold text-aura-black">Помощь и поддержка</span>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-300" />
               </button>
            </div>
         </div>

         <div className="pt-4 pb-8">
            <button 
               onClick={onLogout}
               className="w-full p-4 rounded-2xl flex items-center justify-center gap-2 text-red-500 font-bold bg-red-50 hover:bg-red-100 transition-colors"
            >
               <LogOut className="w-5 h-5" />
               Выйти из аккаунта
            </button>
            <p className="text-center text-gray-300 text-xs mt-4 font-medium">Версия 1.0.2</p>
         </div>

      </div>
    </div>
  );
};