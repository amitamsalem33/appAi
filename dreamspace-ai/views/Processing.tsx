import React, { useEffect, useState } from 'react';
import { PROCESSING_STAGES } from '../constants';
import { Loader2, BrainCircuit, ScanLine, Palette, CheckCircle2 } from 'lucide-react';

interface ProcessingProps {
  onComplete: () => void;
  ready: boolean;
}

export const Processing: React.FC<ProcessingProps> = ({ onComplete, ready }) => {
  const [stageIndex, setStageIndex] = useState(0);

  useEffect(() => {
    if (stageIndex >= PROCESSING_STAGES.length) {
      if (ready) {
          const t = setTimeout(() => onComplete(), 500);
          return () => clearTimeout(t);
      }
      return;
    }

    const timer = setTimeout(() => {
      setStageIndex((prev) => prev + 1);
    }, PROCESSING_STAGES[stageIndex].duration);

    return () => clearTimeout(timer);
  }, [stageIndex, onComplete, ready]);

  const getIcon = (index: number) => {
    switch(index) {
        case 0: return <ScanLine className="animate-pulse text-emerald-600" size={32} />;
        case 1: return <BrainCircuit className="animate-pulse text-violet-600" size={32} />;
        case 2: return <Palette className="animate-bounce text-amber-500" size={32} />;
        default: return <Loader2 className="animate-spin text-zinc-400" size={32} />;
    }
  };

  return (
    <div className="fixed inset-0 bg-white/95 backdrop-blur-xl z-50 flex flex-col items-center justify-center p-6 text-zinc-900">
      <div className="w-full max-w-md">
        <div className="flex justify-center mb-16">
            <div className="relative">
                <div className="absolute inset-0 bg-emerald-200 rounded-full blur-2xl opacity-40 animate-pulse"></div>
                <div className="relative bg-white border border-zinc-100 p-10 rounded-full shadow-2xl">
                    {stageIndex < PROCESSING_STAGES.length || !ready ? getIcon(Math.min(stageIndex, 3)) : <CheckCircle2 size={32} className="text-emerald-500" />}
                </div>
            </div>
        </div>

        <h2 className="text-center text-3xl font-black text-zinc-900 mb-10 h-10 tracking-tight">
            {stageIndex < PROCESSING_STAGES.length 
                ? PROCESSING_STAGES[stageIndex].label 
                : "מסיים את העיצוב..."}
        </h2>

        <div className="space-y-6">
            {PROCESSING_STAGES.map((stage, idx) => {
                const isComplete = idx < stageIndex;
                const isCurrent = idx === stageIndex;
                
                return (
                    <div 
                        key={idx} 
                        className={`flex items-center gap-5 transition-all duration-500 ${
                            isCurrent || isComplete ? 'opacity-100 translate-x-0' : 'opacity-30 translate-x-4'
                        }`}
                    >
                        <div className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all shadow-sm ${
                            isComplete 
                                ? 'bg-emerald-500 border-emerald-500 text-white' 
                                : isCurrent 
                                    ? 'border-emerald-500 text-emerald-500 bg-emerald-50' 
                                    : 'border-zinc-200 bg-zinc-50'
                        }`}>
                            {isComplete && <CheckCircle2 size={16} />}
                            {isCurrent && <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse" />}
                        </div>
                        <span className={`text-base font-medium ${isCurrent ? 'text-zinc-900' : 'text-zinc-500'}`}>
                            {stage.label}
                        </span>
                    </div>
                );
            })}
        </div>
      </div>
    </div>
  );
};