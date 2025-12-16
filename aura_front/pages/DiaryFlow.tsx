import React, { useState, useEffect } from 'react';
import { DiaryEntry } from '../types';
import { ArrowLeft, ArrowRight, Mic, Info, Sparkles, X, Send } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { createStage1, createStage2, createStage3, getStage4 } from "../api/thoughts";


interface DiaryFlowProps {
  onClose: () => void;
  onSave: (entry: Partial<DiaryEntry>) => void;
}

// Initialize AI Client
// Note: In a production environment, ensure process.env.API_KEY is defined.
// If the key is missing, the app will use simulated fallback responses.
const apiKey = process.env.API_KEY;
let ai: GoogleGenAI | null = null;
if (apiKey) {
  ai = new GoogleGenAI({ apiKey });
}

// Helper component for Illustrations
const Illustration = ({ type }: { type: string }) => {
  return (
    <div className="w-full h-48 relative flex items-center justify-center mb-6">
      <div className="absolute inset-0 bg-gray-50 rounded-full scale-90 opacity-50 blur-2xl"></div>
      <div className="relative z-10 w-40 h-40">
         {/* Abstract geometric composition based on type */}
         {type === 'negative' && (
           <>
             <div className="absolute top-4 left-10 w-20 h-20 bg-red-100 rounded-full z-20 mix-blend-multiply filter blur-sm animate-pulse-slow"></div>
             <div className="absolute bottom-4 right-10 w-24 h-24 bg-gray-200 rounded-full z-10 mix-blend-multiply filter blur-md"></div>
           </>
         )}
         {type === 'fact' && (
            <>
              <div className="absolute top-2 left-12 w-16 h-16 bg-blue-100 rounded-full z-20 mix-blend-multiply"></div>
              <div className="absolute bottom-6 right-8 w-20 h-20 bg-green-100 rounded-full z-10 mix-blend-multiply"></div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-1 bg-gray-100 rotate-45"></div>
            </>
         )}
         {type === 'alternative' && (
            <>
               <div className="absolute inset-0 bg-yellow-50 rounded-full animate-pulse-slow"></div>
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-4xl">✨</div>
            </>
         )}
         {type === 'conclusion' && (
            <div className="w-full h-full flex items-center justify-center">
               <div className="w-32 h-32 bg-gradient-to-tr from-blue-100 to-purple-100 rounded-full flex items-center justify-center shadow-lg shadow-purple-100/50">
                  <Sparkles className="w-12 h-12 text-aura-deepBlue opacity-50" />
               </div>
            </div>
         )}
      </div>
    </div>
  );
};

interface StepLayoutProps {
  title: string;
  children?: React.ReactNode;
  progress: number;
  onBack: () => void;
  onNext?: () => void;
  onClose?: () => void;
  hideMic?: boolean;
  nextLabel?: string;
  loading?: boolean;
  isFinal?: boolean;
}

const StepLayout = ({ 
  title, 
  children, 
  progress,
  onBack,
  onNext,
  onClose,
  hideMic = false,
  nextLabel = "Далее",
  loading = false,
  isFinal = false
}: StepLayoutProps) => (
  <div className="flex flex-col h-full bg-white relative">
     {/* Top Bar */}
     <div className="px-6 pt-12 pb-2">
        {/* Progress Bar */}
        <div className="w-full bg-gray-100 h-1.5 rounded-full mb-6 overflow-hidden">
           <div 
             className="h-full bg-aura-blue rounded-full transition-all duration-500"
             style={{ width: `${progress}%` }}
           ></div>
        </div>
        
        <div className="flex justify-between items-center mb-2">
          <h1 className="text-3xl font-extrabold text-aura-black">{title}</h1>
          <div className="flex gap-2">
            {onClose && (
              <button onClick={onClose} className="p-2 text-gray-400 hover:text-aura-black bg-gray-50 rounded-full">
                <X className="w-6 h-6" />
              </button>
            )}
          </div>
        </div>
     </div>

     {/* Content */}
     <div className="flex-1 px-6 flex flex-col overflow-y-auto no-scrollbar relative">
        {children}
     </div>

     {/* Bottom Navigation */}
     <div className="px-6 pb-8 pt-4">
        <div className="flex items-center justify-between">
           {!isFinal ? (
              <button 
                onClick={onBack}
                className="flex flex-col items-center gap-1 text-gray-400 hover:text-aura-black w-16"
                disabled={loading}
              >
                  <ArrowLeft className="w-6 h-6" />
                  <span className="text-[10px] font-bold">Назад</span>
              </button>
           ) : (
             <div className="w-16"></div>
           )}

           {!hideMic && !isFinal && (
             <button disabled={loading} className="w-16 h-16 bg-white border-2 border-aura-lightBlue rounded-full flex flex-col items-center justify-center text-aura-blue shadow-lg shadow-blue-50 active:scale-95 transition-transform disabled:opacity-50">
                <Mic className="w-6 h-6" />
                <span className="text-[10px] font-bold mt-1">Говорить</span>
             </button>
           )}
           {/* Spacer if mic is hidden */}
           {(hideMic || isFinal) && <div className="w-16"></div>}

           <button 
             onClick={onNext}
             disabled={loading}
             className={`flex flex-col items-center gap-1 w-16 transition-colors ${loading ? 'text-gray-300' : 'text-aura-blue hover:text-aura-deepBlue'}`}
           >
              {loading ? (
                <div className="w-6 h-6 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
              ) : (
                isFinal ? <CheckIcon className="w-6 h-6" /> : <ArrowRight className="w-6 h-6" />
              )}
              <span className="text-[10px] font-bold">{nextLabel}</span>
           </button>
        </div>
     </div>
  </div>
);

const CheckIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
);

export const DiaryFlow: React.FC<DiaryFlowProps> = ({ onClose, onSave }) => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  
  // State for inputs
  const [entry, setEntry] = useState<Partial<DiaryEntry>>({
    date: new Date(),
    type: 'cbt',
    trigger: '', // Stage 1 Input
    automaticThought: '', // Stage 2 Input (Fact)
    reframe: '', // Stage 3 Input (Alternative)
  });

  // State for AI responses
  const [aiAnalysisFact, setAiAnalysisFact] = useState('');
  const [aiAnalysisAlternative, setAiAnalysisAlternative] = useState('');
  const [aiConclusion, setAiConclusion] = useState('');
  const [thoughtId, setThoughtId] = useState<number | null>(null);

  // Fallback simulator if no API key
  const simulateAI = async (stage: string) => {
    await new Promise(resolve => setTimeout(resolve, 1500));
    if (stage === 'fact') return "Похоже, эта ситуация вызвала у тебя сильные эмоции. Это абсолютно нормально — чувствовать себя так, когда что-то идет не по плану. Я здесь, чтобы поддержать тебя.";
    if (stage === 'alternative') return "Отлично, что ты посмотрел на факты. Это меняет перспективу, верно? Теперь давай подумаем, как можно действовать иначе в будущем.";
    if (stage === 'conclusion') return "Ты проделал большую работу! От негативной эмоции мы перешли к фактам, а затем нашли конструктивное решение. Это и есть сила эмоционального интеллекта. Так держать!";
    return "";
  };

  const handleNext = async () => {
    setLoading(true);

    try {
      if (step === 1) {
  if (!entry.trigger || entry.trigger.trim() === "") {
    setLoading(false);
    return;
  }

  console.log("CALLING createStage1");

  const res = await createStage1(entry.trigger);

  console.log("STAGE 1 RESPONSE", res);

  setThoughtId(res.thought_id);
  setAiAnalysisFact(res.ai_comment);
  setStep(2);
}
      else if (step === 2) {
  if (!thoughtId) return;

  console.log("CALLING createStage2");

  const res = await createStage2(
    thoughtId,
    entry.automaticThought || ""
  );

  setAiAnalysisAlternative(res.ai_comment);
  setStep(3);
}
      else if (step === 3) {
  if (!thoughtId) return;

  console.log("CALLING createStage3");

  await createStage3(
    thoughtId,
    entry.reframe || ""
  );

  const res = await getStage4(thoughtId);
  setAiConclusion(res.ai_comment);
  setStep(4);
}
      else if (step === 4) {
        // Finish
        onSave(entry);
        onClose();
      }
    } catch (e) {
      console.error("AI Generation failed", e);
      // Fallback on error
      if (step === 1) { setAiAnalysisFact(await simulateAI('fact')); setStep(2); }
      if (step === 2) { setAiAnalysisAlternative(await simulateAI('alternative')); setStep(3); }
      if (step === 3) { setAiConclusion(await simulateAI('conclusion')); setStep(4); }
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(s => s - 1);
    else onClose();
  };

  // --- STAGE 1: NEGATIVE ---
  if (step === 1) {
    return (
      <StepLayout 
        title="Негатив" 
        progress={25} 
        onBack={handleBack} 
        onNext={handleNext} 
        onClose={onClose}
        loading={loading}
      >
         <div className="flex-1 flex flex-col">
            <p className="text-gray-400 text-sm mb-6">Расскажи, что случилось и что вызвало негативные эмоции?</p>
            <Illustration type="negative" />
            <textarea
               className="w-full flex-1 resize-none outline-none text-lg text-aura-black placeholder-gray-300 bg-transparent"
               placeholder="Меня расстроило то, что..."
               value={entry.trigger || ''}
               onChange={e => setEntry({...entry, trigger: e.target.value})}
               autoFocus
            />
         </div>
      </StepLayout>
    );
  }

  // --- STAGE 2: FACT ---
  if (step === 2) {
    return (
      <StepLayout 
        title="Факт" 
        progress={50} 
        onBack={handleBack} 
        onNext={handleNext} 
        onClose={onClose}
        loading={loading}
      >
         <div className="flex-1 flex flex-col space-y-6">
            
            {/* AI Analysis Bubble */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-5 rounded-2xl border border-blue-100 relative">
               <div className="absolute -top-3 -left-2 bg-white rounded-full p-1 border border-blue-50 shadow-sm">
                  <Sparkles className="w-5 h-5 text-aura-blue" />
               </div>
               <p className="text-aura-deepBlue text-sm font-medium leading-relaxed">
                  {aiAnalysisFact}
               </p>
            </div>

            <div className="flex-1 flex flex-col">
               <label className="text-xs font-bold text-gray-400 uppercase mb-2">Объективный взгляд</label>
               <p className="text-aura-black font-bold text-lg mb-4">
                  Давай посмотрим на факты. Возможно, дело в обстоятельствах, а не в тебе?
               </p>
               <textarea
                  className="w-full flex-1 resize-none outline-none text-base text-aura-black placeholder-gray-300 bg-transparent border-l-2 border-gray-100 pl-4"
                  placeholder="Если посмотреть объективно, то..."
                  value={entry.automaticThought || ''}
                  onChange={e => setEntry({...entry, automaticThought: e.target.value})}
                  autoFocus
               />
            </div>
         </div>
      </StepLayout>
    );
  }

  // --- STAGE 3: ALTERNATIVE ---
  if (step === 3) {
    return (
      <StepLayout 
        title="Альтернатива" 
        progress={75} 
        onBack={handleBack} 
        onNext={handleNext} 
        onClose={onClose}
        loading={loading}
      >
         <div className="flex-1 flex flex-col space-y-6">
             {/* AI Analysis Bubble */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-5 rounded-2xl border border-green-100 relative">
               <div className="absolute -top-3 -left-2 bg-white rounded-full p-1 border border-green-50 shadow-sm">
                  <Sparkles className="w-5 h-5 text-green-500" />
               </div>
               <p className="text-green-900 text-sm font-medium leading-relaxed">
                  {aiAnalysisAlternative}
               </p>
            </div>

            <div className="flex-1 flex flex-col">
               <label className="text-xs font-bold text-gray-400 uppercase mb-2">План действий</label>
               <p className="text-aura-black font-bold text-lg mb-4">
                  Что ты можешь сделать, чтобы изменить ситуацию или своё отношение к ней?
               </p>
               <textarea
                  className="w-full flex-1 resize-none outline-none text-base text-aura-black placeholder-gray-300 bg-transparent border-l-2 border-gray-100 pl-4"
                  placeholder="Я могу попробовать..."
                  value={entry.reframe || ''}
                  onChange={e => setEntry({...entry, reframe: e.target.value})}
                  autoFocus
               />
            </div>
         </div>
      </StepLayout>
    );
  }

  // --- STAGE 4: CONCLUSION ---
  if (step === 4) {
    return (
      <StepLayout 
        title="Вывод" 
        progress={100} 
        onBack={handleBack} 
        onNext={handleNext} 
        onClose={onClose}
        loading={loading}
        nextLabel="Готово"
        isFinal={true}
      >
         <div className="flex-1 flex flex-col items-center justify-center text-center space-y-8">
            <Illustration type="conclusion" />
            
            <div className="bg-white p-6 rounded-3xl shadow-xl shadow-blue-100 border border-blue-50 relative overflow-hidden">
               <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-aura-blue to-aura-pink"></div>
               <h3 className="font-bold text-aura-deepBlue text-xl mb-4">Твой путь</h3>
               <p className="text-gray-600 leading-relaxed">
                 {aiConclusion}
               </p>
            </div>

            <p className="text-gray-400 text-sm max-w-xs">
               Запись будет сохранена в твоем дневнике. Ты всегда можешь вернуться к ней.
            </p>
         </div>
      </StepLayout>
    );
  }

  return null;
};