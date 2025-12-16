import React, { useState } from 'react';
import { Button } from '../components/Button';
import { DISTORTIONS, CONTEXT_TAGS } from '../constants';
import { DiaryEntry } from '../types';
import { X, ChevronLeft, Check, AlertCircle } from 'lucide-react';

interface CBTFlowProps {
  onClose: () => void;
  onSave: (entry: Partial<DiaryEntry>) => void;
}

export const CBTFlow: React.FC<CBTFlowProps> = ({ onClose, onSave }) => {
  const [step, setStep] = useState(1);
  const [entry, setEntry] = useState<Partial<DiaryEntry>>({
    date: new Date(),
    moodScore: 3,
    context: [],
    automaticThought: ''
  });

  // Flow:
  // Step 1: Aura Mood Slider
  // Step 2: Context & Thought (Why?)
  // Step 3: Distortion (Check)
  // Step 4: Reframe (Change)

  const handleNext = () => setStep(s => s + 1);
  const handleBack = () => setStep(s => s - 1);

  const toggleContext = (tag: string) => {
    const current = entry.context || [];
    if (current.includes(tag)) {
      setEntry({ ...entry, context: current.filter(t => t !== tag) });
    } else {
      setEntry({ ...entry, context: [...current, tag] });
    }
  };

  // Step 1: Mood Slider
  const renderStep1 = () => {
    const score = entry.moodScore || 3;
    
    // Config based on score
    const config: Record<number, { bg: string, text: string, sub: string, accent: string }> = {
      1: { bg: 'bg-[#FF6B6B]', text: 'ОЧЕНЬ ПЛОХАЯ', sub: 'Держись, мы рядом', accent: 'bg-[#EE5253]' },
      2: { bg: 'bg-[#FF9F43]', text: 'ПЛОХАЯ', sub: 'Бывают тяжелые дни', accent: 'bg-[#F39C12]' },
      3: { bg: 'bg-[#E1B12C]', text: 'НОРМАЛЬНАЯ', sub: 'Все идет своим чередом', accent: 'bg-[#D4AC0D]' },
      4: { bg: 'bg-[#BADC58]', text: 'ХОРОШАЯ', sub: 'Рады это слышать!', accent: 'bg-[#6AB04C]' },
      5: { bg: 'bg-[#6AB04C]', text: 'ОТЛИЧНАЯ', sub: 'Так держать!', accent: 'bg-[#44BD32]' },
    };

    const currentStyle = config[score];

    return (
      <div className={`fixed inset-0 z-50 flex flex-col ${currentStyle.bg} transition-colors duration-500`}>
        {/* Header */}
        <div className="pt-12 px-6 pb-4">
          <div className="flex justify-between items-start">
             <div className="w-10"></div> {/* Spacer */}
             <button onClick={onClose} className="p-2 bg-white/20 rounded-full text-white backdrop-blur-md">
               <X className="w-6 h-6" />
             </button>
          </div>
          <h1 className="text-3xl font-bold text-white mt-4 text-center">Какая ваша аура сегодня?</h1>
          <p className="text-white/80 text-center text-sm mt-1">Нам интересно, все ли у вас хорошо</p>
        </div>

        {/* Center Aura Graphic */}
        <div className="flex-1 flex items-center justify-center relative overflow-hidden">
          {/* Animated Circles mimicking the aura brush strokes */}
          <div className="absolute w-[140vw] h-[140vw] border-[20px] border-white/10 rounded-full animate-pulse-slow"></div>
          <div className="absolute w-[100vw] h-[100vw] border-[30px] border-white/20 rounded-full"></div>
          <div className="absolute w-[80vw] h-[80vw] border-[15px] border-white/20 rounded-full animate-float"></div>
          
          <div className="relative z-10 text-center">
             <h2 className="text-5xl font-black text-white drop-shadow-lg tracking-tighter uppercase leading-none">
               {currentStyle.text.split(' ').map((word, i) => (
                 <span key={i} className="block">{word}</span>
               ))}
             </h2>
             <p className="text-white mt-4 font-medium opacity-90">{currentStyle.sub}</p>
          </div>
        </div>

        {/* Footer Slider */}
        <div className="p-8 pb-12">
          <div className="mb-8 relative h-12 flex items-center">
            {/* Track Line */}
            <div className="absolute w-full h-2 bg-white/30 rounded-full"></div>
            {/* Slider Input */}
            <input 
              type="range" 
              min="1" 
              max="5" 
              step="1"
              value={score}
              onChange={(e) => setEntry({...entry, moodScore: parseInt(e.target.value)})}
              className="absolute w-full h-full opacity-0 cursor-pointer z-20"
            />
            {/* Custom Thumb Visual (moves with value) */}
            <div 
              className="absolute h-8 w-8 bg-white rounded-full shadow-lg z-10 pointer-events-none transition-all duration-150 ease-out flex items-center justify-center"
              style={{ left: `calc(${(score - 1) * 25}% - ${score === 1 ? 0 : score === 5 ? 32 : 16}px)` }}
            >
              <div className={`w-2 h-2 rounded-full ${currentStyle.accent}`}></div>
            </div>
            {/* Ticks */}
            <div className="w-full flex justify-between px-1 absolute top-4 pt-4 text-white/50 text-xs font-bold pointer-events-none">
               <span>1</span>
               <span>2</span>
               <span>3</span>
               <span>4</span>
               <span>5</span>
            </div>
          </div>
          
          <button 
             onClick={handleNext}
             className="w-full bg-white/20 backdrop-blur-md border border-white/40 text-white font-bold py-4 rounded-2xl active:scale-95 transition-transform"
          >
            Далее
          </button>
        </div>
      </div>
    );
  };

  // Step 2: Context & Thought
  const renderStep2 = () => (
    <div className="flex flex-col h-full animate-fadeIn bg-white">
       <h2 className="text-2xl font-bold text-aura-black mb-2">Почему вы так себя чувствуете?</h2>
       <p className="text-gray-500 mb-6">Выберите, что повлияло на ваше настроение</p>

       <div className="flex flex-wrap gap-2 mb-6">
         {CONTEXT_TAGS.map(tag => (
           <button
             key={tag}
             onClick={() => toggleContext(tag)}
             className={`px-4 py-2 rounded-xl text-sm font-bold border transition-all ${
               entry.context?.includes(tag)
                 ? 'bg-aura-deepBlue text-white border-aura-deepBlue shadow-lg shadow-blue-200'
                 : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300'
             }`}
           >
             {tag}
           </button>
         ))}
       </div>

       <div className="flex-1 bg-gray-50 rounded-2xl p-4 relative mb-4">
         <textarea
            placeholder="Опишите ваши мысли..."
            className="w-full h-full bg-transparent resize-none outline-none text-lg text-aura-black placeholder-gray-400"
            value={entry.automaticThought || ''}
            onChange={(e) => setEntry({...entry, automaticThought: e.target.value})}
         />
         <div className="absolute bottom-4 right-4 text-gray-300">
           <AlertCircle className="w-5 h-5" />
         </div>
       </div>

       <div className="mt-auto">
         <Button 
            fullWidth 
            onClick={handleNext} 
            disabled={!entry.automaticThought}
            className={!entry.automaticThought ? 'opacity-50' : ''}
          >
           Далее
         </Button>
       </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="flex flex-col h-full animate-fadeIn bg-white">
      <h2 className="text-2xl font-bold text-aura-black mb-2">Это правда на 100%?</h2>
      <p className="text-gray-500 mb-6">Похоже ли это на одну из ловушек мышления?</p>
      
      <div className="bg-blue-50 p-4 rounded-xl mb-6 border border-blue-100">
        <p className="text-aura-deepBlue italic">"{entry.automaticThought}"</p>
      </div>

      <div className="flex-1 overflow-y-auto space-y-3 pr-2 no-scrollbar">
        {DISTORTIONS.map((dist, idx) => (
          <button
            key={idx}
            onClick={() => setEntry({...entry, distortion: dist})}
            className={`w-full p-4 text-left rounded-xl border transition-all ${
              entry.distortion === dist 
                ? 'border-aura-blue bg-aura-lightBlue/30 text-aura-deepBlue' 
                : 'border-gray-200 text-gray-600 hover:bg-gray-50'
            }`}
          >
            {dist}
          </button>
        ))}
        <button
            onClick={() => setEntry({...entry, distortion: 'Нет ловушки, это факт'})}
            className={`w-full p-4 text-left rounded-xl border transition-all ${
              entry.distortion === 'Нет ловушки, это факт' 
                ? 'border-green-400 bg-green-50 text-green-800' 
                : 'border-gray-200 text-gray-600 hover:bg-gray-50'
            }`}
          >
            Это объективный факт
          </button>
      </div>

      <div className="mt-6">
         <Button 
            fullWidth 
            onClick={handleNext} 
            disabled={!entry.distortion}
            className={!entry.distortion ? 'opacity-50' : ''}
          >
           Продолжить
         </Button>
       </div>
    </div>
  );

  const renderStep4 = () => (
    <div className="flex flex-col h-full animate-fadeIn bg-white">
      <h2 className="text-2xl font-bold text-aura-black mb-2">Взгляд со стороны</h2>
      <p className="text-gray-500 mb-6">Как бы ты поддержал друга в такой ситуации?</p>
      
      <div className="bg-red-50 p-4 rounded-xl mb-4 border border-red-100">
         <div className="flex items-center gap-2 mb-1">
           <X className="w-4 h-4 text-red-400" />
           <span className="text-xs font-bold text-red-400 uppercase">Было</span>
         </div>
        <p className="text-gray-600 opacity-70 line-through decoration-red-300">{entry.automaticThought}</p>
      </div>

      <div className="flex-1 bg-aura-green/20 rounded-2xl p-4 relative border border-aura-green">
         <div className="flex items-center gap-2 mb-2">
           <Check className="w-4 h-4 text-green-600" />
           <span className="text-xs font-bold text-green-600 uppercase">Стало (Рефрейминг)</span>
         </div>
         <textarea
            placeholder="На самом деле..."
            className="w-full h-4/5 bg-transparent resize-none outline-none text-lg text-aura-black placeholder-gray-500"
            value={entry.reframe || ''}
            onChange={(e) => setEntry({...entry, reframe: e.target.value})}
         />
       </div>

       <div className="mt-6">
         <Button 
            fullWidth 
            onClick={() => {
              onSave(entry);
              onClose();
            }}
            disabled={!entry.reframe}
            className={!entry.reframe ? 'opacity-50' : ''}
          >
           Завершить
         </Button>
       </div>
    </div>
  );

  // If Step 1, render separate full screen overlay
  if (step === 1) {
    return renderStep1();
  }

  // Steps 2-4 wrapped in standard modal container
  return (
    <div className="fixed inset-0 z-50 flex justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white w-full max-w-md h-full md:h-[90vh] md:mt-[5vh] md:rounded-3xl flex flex-col overflow-hidden shadow-2xl">
        {/* Header for Steps 2-4 */}
        <div className="p-4 flex items-center justify-between border-b border-gray-100">
           <button onClick={handleBack} className="p-2 hover:bg-gray-100 rounded-full">
             <ChevronLeft className="w-6 h-6 text-gray-600" />
           </button>
           
           <div className="flex gap-1">
             <div className={`w-2 h-2 rounded-full ${step >= 2 ? 'bg-aura-blue' : 'bg-gray-200'}`}></div>
             <div className={`w-2 h-2 rounded-full ${step >= 3 ? 'bg-aura-blue' : 'bg-gray-200'}`}></div>
             <div className={`w-2 h-2 rounded-full ${step >= 4 ? 'bg-aura-blue' : 'bg-gray-200'}`}></div>
           </div>

           <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full">
             <X className="w-6 h-6 text-gray-600" />
           </button>
        </div>

        {/* Content */}
        <div className="flex-1 p-6 overflow-hidden flex flex-col">
          {step === 2 && renderStep2()}
          {step === 3 && renderStep3()}
          {step === 4 && renderStep4()}
        </div>
      </div>
    </div>
  );
};