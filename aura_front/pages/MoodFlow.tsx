import React, { useState } from 'react';
import { DiaryEntry } from '../types';
import { X, Check } from 'lucide-react';
import { Button } from '../components/Button';

interface MoodFlowProps {
  onClose: () => void;
  onSave: (entry: Partial<DiaryEntry>) => void;
  streak: number;
}

export const MoodFlow: React.FC<MoodFlowProps> = ({ onClose, onSave, streak }) => {
  const [step, setStep] = useState(1);
  const [score, setScore] = useState(3);

  // Colors matched to designs
  const config: Record<number, { bg: string, text: string, sub: string, ring: string }> = {
    1: { bg: 'bg-[#FF6B6B]', text: 'ОЧЕНЬ ПЛОХАЯ', sub: 'Держись, мы рядом', ring: 'border-[#EE5253]' },
    2: { bg: 'bg-[#FF9F43]', text: 'ПЛОХАЯ', sub: 'Бывают тяжелые дни', ring: 'border-[#F39C12]' },
    3: { bg: 'bg-[#C69C6D]', text: 'НОРМАЛЬНАЯ', sub: 'Все идет своим чередом', ring: 'border-[#B78E63]' },
    4: { bg: 'bg-[#BADC58]', text: 'ХОРОШАЯ', sub: 'Рады это слышать!', ring: 'border-[#A3CB38]' },
    5: { bg: 'bg-[#6AB04C]', text: 'ОТЛИЧНАЯ', sub: 'Так держать!', ring: 'border-[#44BD32]' },
  };

  const handleFinish = () => {
    onSave({
      date: new Date(),
      type: 'mood',
      moodScore: score,
    });
    setStep(2);
  };

  if (step === 1) {
    const style = config[score];
    return (
      <div className={`absolute inset-0 z-50 flex flex-col ${style.bg} transition-colors duration-500 overflow-hidden`}>
        <div className="pt-12 px-6 pb-4 flex justify-end z-20">
           <button onClick={onClose} className="p-2 bg-white/20 rounded-full text-white backdrop-blur-md hover:bg-white/30">
             <X className="w-6 h-6" />
           </button>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center relative">
          <h1 className="text-xl font-medium text-white/90 mb-2 relative z-10">Какая ваша аура сегодня?</h1>
          <p className="text-white/70 text-sm mb-12 relative z-10">Нам интересно, все ли у вас хорошо</p>

          <div className="relative flex items-center justify-center w-80 h-80">
            {/* Animated Rings */}
            <div className={`absolute w-full h-full rounded-full border-[24px] opacity-20 scale-110 animate-pulse-slow ${style.ring} border-white`}></div>
            <div className={`absolute w-3/4 h-3/4 rounded-full border-[32px] opacity-30 ${style.ring} border-white`}></div>
            <div className={`absolute w-1/2 h-1/2 rounded-full border-[16px] opacity-40 animate-float ${style.ring} border-white`}></div>
            
            <div className="relative z-10 text-center">
              <h2 className="text-4xl font-black text-white uppercase tracking-tight leading-none drop-shadow-md">
                {style.text.split(' ').map((line, i) => (
                  <span key={i} className="block">{line}</span>
                ))}
              </h2>
            </div>
          </div>
        </div>

        <div className="p-8 pb-12 w-full max-w-md mx-auto z-20">
          <div className="mb-10 relative h-16 flex items-center">
             <div className="absolute w-full h-4 bg-black/10 rounded-full backdrop-blur-sm"></div>
             <input 
              type="range" 
              min="1" 
              max="5" 
              step="1"
              value={score}
              onChange={(e) => setScore(parseInt(e.target.value))}
              className="absolute w-full h-full opacity-0 cursor-pointer z-20"
            />
            {/* Thumbs */}
            <div 
              className="absolute h-10 w-10 bg-white rounded-full shadow-xl z-10 pointer-events-none transition-all duration-200 ease-out flex items-center justify-center"
              style={{ left: `calc(${(score - 1) * 25}% - ${score === 1 ? 0 : score === 5 ? 40 : 20}px)` }}
            >
            </div>
          </div>
          
          <button 
             onClick={handleFinish}
             className="w-full bg-white/20 backdrop-blur-md border border-white/40 text-white font-bold py-4 rounded-2xl active:scale-95 transition-transform hover:bg-white/30"
          >
            Далее
          </button>
        </div>
      </div>
    );
  }

  // Step 2: Strike Screen - Redesigned
  // Generate a mock week for the UI representation
  const weekDays = ['ПН', 'ВТ', 'СР', 'ЧТ', 'ПТ', 'СБ', 'ВС'];
  const today = new Date();
  const currentDayIndex = (today.getDay() + 6) % 7; // Mon=0, Sun=6
  const weekDates = [];
  
  // Start 2 days before today to match the visual context of the screenshot if possible
  // Or just generate the current week's dates
  const startOfWeek = new Date(today);
  startOfWeek.setDate(today.getDate() - currentDayIndex);
  
  for (let i = 0; i < 7; i++) {
    const d = new Date(startOfWeek);
    d.setDate(startOfWeek.getDate() + i);
    weekDates.push(d.getDate());
  }

  return (
    <div className="absolute inset-0 z-50 flex flex-col bg-white overflow-hidden">
       {/* Top Bubbles Decor */}
       <div className="absolute -top-20 -left-20 w-64 h-64 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float"></div>
       <div className="absolute top-0 right-0 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float" style={{animationDelay: '2s'}}></div>
       <div className="absolute top-20 left-20 w-48 h-48 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float" style={{animationDelay: '4s'}}></div>

       <div className="flex-1 flex flex-col items-center justify-center px-6 relative z-10">
          {/* Main Bubble */}
          <div className="w-64 h-64 rounded-full bg-gradient-to-br from-blue-100/80 via-purple-100/80 to-pink-100/80 flex items-center justify-center mb-4 shadow-xl shadow-blue-50 border border-white backdrop-blur-sm relative">
             <div className="absolute top-10 right-14 w-12 h-6 bg-white opacity-40 blur-md rounded-full rotate-45"></div>
             <span className="text-[140px] font-bold text-white drop-shadow-lg leading-none select-none">
               {streak + 1}
             </span>
          </div>

          <h2 className="text-xl font-bold text-aura-blue mb-12">дня в ауре!</h2>

          {/* Calendar Strip */}
          <div className="w-full mb-6">
             <div className="flex justify-between mb-2 px-2">
                {weekDays.map((d) => (
                   <div key={d} className="w-10 text-center text-xs font-extrabold text-gray-300 uppercase">{d}</div>
                ))}
             </div>
             <div className="flex justify-between px-2">
                {weekDates.map((date, idx) => {
                   // Logic to simulate the style from screenshot
                   // idx 0,1,2,3,4,5,6 corresponding to Mon-Sun
                   
                   // Simulate style based on current day
                   const isToday = idx === currentDayIndex;
                   const isPast = idx < currentDayIndex;
                   
                   // Styling based on screenshot simulation
                   let content = <span className="text-xl font-bold text-aura-black">{date}</span>;
                   let containerStyle = "border-gray-200";
                   
                   if (isToday) {
                      // Checkmark box styling (Today)
                      content = <Check className="w-6 h-6 text-white" strokeWidth={4} />;
                      containerStyle = "bg-aura-blue border-aura-blue shadow-lg shadow-blue-200";
                   } else if (idx === currentDayIndex - 1) {
                      // Yesterday styling (Blue border)
                      containerStyle = "border-aura-blue text-aura-black";
                   } else if (idx === currentDayIndex - 2) {
                      // Day before yesterday (Red border - missed?)
                      containerStyle = "border-red-400 text-aura-black";
                   }

                   return (
                      <div 
                        key={idx} 
                        className={`w-10 h-10 rounded-xl border-2 flex items-center justify-center bg-white ${containerStyle}`}
                      >
                         {content}
                      </div>
                   );
                })}
             </div>
          </div>

          <p className="text-center text-xs text-gray-400 leading-relaxed max-w-xs mx-auto">
             Однако твой страйк может быть сброшен, если пропустить день. Будь осторожен!
          </p>
       </div>

       {/* Bottom Button */}
       <div className="p-8 pb-12 w-full max-w-sm mx-auto z-20">
          <button 
             onClick={onClose}
             className="w-full bg-white border border-aura-blue text-aura-blue font-bold py-4 rounded-full active:scale-95 transition-transform hover:bg-blue-50"
          >
            Готово
          </button>
       </div>
    </div>
  );
};