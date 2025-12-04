import React, { useState } from 'react';
import { ImageComparison } from '../components/ImageComparison';
import { Button } from '../components/Button';
import { RefreshCcw, ArrowRight, Edit3, X, Sparkles, Wand2, Download, ChevronDown } from 'lucide-react';
import { AppState } from '../types';

interface StudioProps {
  appState: AppState;
  onProceedToMarket: () => void;
  onRegenerate: () => void;
  onEditPrompt: (newPrompt: string) => void;
  onColorRefine: (color: string) => void;
}

export const Studio: React.FC<StudioProps> = ({ appState, onProceedToMarket, onRegenerate, onEditPrompt, onColorRefine }) => {
  const [isEditingPrompt, setIsEditingPrompt] = useState(false);
  const [refinementInstruction, setRefinementInstruction] = useState('');

  const colors = [
    { name: 'שמנת ולבן', hex: '#FDFBF7' },
    { name: 'אפור בטון', hex: '#9CA3AF' },
    { name: 'ירוק מרווה', hex: '#78866B' },
    { name: 'כחול עמוק', hex: '#172554' },
    { name: 'עץ אלון', hex: '#A89F91' },
    { name: 'שחור דרמטי', hex: '#18181b' },
  ];

  const handleRefine = () => {
      if (refinementInstruction.trim()) {
        onEditPrompt(refinementInstruction);
        setIsEditingPrompt(false);
        setRefinementInstruction('');
      }
  }

  return (
    <div className="max-w-[1600px] mx-auto py-4 md:py-6 px-4 md:px-8 flex flex-col min-h-[calc(100vh-80px)] animate-in fade-in duration-700">
      
      {/* Refine Modal */}
      {isEditingPrompt && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-zinc-900/40 backdrop-blur-md p-4 animate-in fade-in zoom-in-95">
              <div className="bg-white rounded-3xl w-full max-w-lg p-6 md:p-8 shadow-2xl relative">
                  <button onClick={() => setIsEditingPrompt(false)} className="absolute top-4 right-4 p-2 hover:bg-zinc-100 rounded-full text-zinc-400 hover:text-zinc-600 transition-colors">
                      <X size={20} />
                  </button>
                  <h3 className="font-bold text-xl text-zinc-900 mb-2 flex items-center gap-2">
                      <Wand2 size={20} className="text-emerald-500"/>
                      דיוק העיצוב
                  </h3>
                  <p className="text-zinc-500 mb-6 text-sm">
                      בקש מה-AI לשנות פרטים ספציפיים (למשל: "החלף את השטיח לפרקט").
                  </p>
                  <textarea 
                      value={refinementInstruction}
                      onChange={(e) => setRefinementInstruction(e.target.value)}
                      placeholder="מה תרצה לשנות..."
                      className="w-full h-32 p-4 bg-zinc-50 border border-zinc-200 rounded-2xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none resize-none mb-6 text-zinc-900 text-lg placeholder:text-zinc-400"
                  />
                  <Button variant="primary" fullWidth onClick={handleRefine} disabled={!refinementInstruction.trim()}>
                      בצע שינוי
                  </Button>
              </div>
          </div>
      )}

      {/* Top Bar - Wrap on mobile */}
      <div className="flex flex-col-reverse md:flex-row justify-between items-center mb-6 gap-4 shrink-0">
         <div className="flex items-center gap-4 w-full md:w-auto">
             <Button variant="outline" onClick={onRegenerate} className="h-10 px-4 text-xs bg-white w-full md:w-auto justify-center">
                <RefreshCcw size={14} className="ml-2" />
                אפס הכל
            </Button>
         </div>
         <div className="flex items-center gap-3 w-full md:w-auto">
             <Button variant="secondary" className="h-12 px-6 hidden md:flex">
                 <Download size={18} className="ml-2" />
                 שמור
             </Button>
             <Button variant="gold" onClick={onProceedToMarket} className="h-12 px-8 w-full md:w-auto justify-center">
                <Sparkles size={18} className="ml-2 text-white" />
                לשלב הבא: יישום
                <ArrowRight size={18} className="mr-2" />
            </Button>
         </div>
      </div>

      <div className="flex-1 flex flex-col lg:grid lg:grid-cols-12 gap-6 min-h-0">
        
        {/* Main Canvas - Order 1 on mobile */}
        <div className="order-1 lg:order-2 lg:col-span-9 relative rounded-3xl overflow-hidden bg-zinc-100 border border-zinc-200 shadow-inner flex items-center justify-center min-h-[400px] lg:min-h-0">
             {appState.uploadedImage && appState.generatedImage ? (
                <div className="w-full h-full p-2 md:p-8">
                    <div className="w-full h-full rounded-2xl overflow-hidden shadow-2xl bg-white">
                        <ImageComparison 
                            beforeImage={appState.uploadedImage}
                            afterImage={appState.generatedImage}
                        />
                    </div>
                </div>
             ) : (
                 <div className="text-zinc-400">No Image</div>
             )}
             
             <div className="absolute top-4 left-4 md:top-6 md:left-6 flex gap-2 z-10">
                 <div className="px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-[10px] md:text-xs font-bold text-emerald-700 border border-emerald-100 shadow-sm">
                     DreamSpace AI
                 </div>
             </div>
        </div>

        {/* Sidebar Controls - Order 2 on mobile (below image) */}
        <div className="order-2 lg:order-1 lg:col-span-3 flex flex-col gap-4">
            <div className="glass-panel p-6 rounded-3xl space-y-6 bg-white shadow-sm border-zinc-200">
                <div>
                    <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-4 block">שינוי צבעים מהיר</label>
                    <div className="grid grid-cols-6 lg:grid-cols-3 gap-2 md:gap-3">
                        {colors.map((c) => (
                            <button 
                                key={c.name}
                                onClick={() => onColorRefine(c.name)}
                                className="aspect-square rounded-2xl flex flex-col items-center justify-center gap-2 hover:bg-zinc-50 transition-colors border border-transparent hover:border-zinc-200 group"
                            >
                                <div className="w-6 h-6 md:w-8 md:h-8 rounded-full shadow-sm ring-1 ring-black/5" style={{ backgroundColor: c.hex }}></div>
                                <span className="hidden md:block text-[10px] text-zinc-500 group-hover:text-zinc-800 font-medium">{c.name}</span>
                            </button>
                        ))}
                    </div>
                </div>

                <div className="h-px bg-zinc-100 w-full hidden lg:block"></div>

                <div>
                    <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-4 block">עריכה מתקדמת</label>
                    <button 
                        onClick={() => setIsEditingPrompt(true)}
                        className="w-full text-right p-4 rounded-2xl bg-zinc-50 border border-zinc-200 hover:border-emerald-300 hover:bg-emerald-50/50 transition-all group"
                    >
                        <div className="flex items-center gap-3 mb-1">
                            <div className="w-8 h-8 rounded-full bg-white border border-zinc-100 flex items-center justify-center text-zinc-400 group-hover:text-emerald-600 transition-colors shadow-sm">
                                <Edit3 size={14} />
                            </div>
                            <span className="font-bold text-sm text-zinc-700 group-hover:text-emerald-900">בקש שינוי ספציפי</span>
                        </div>
                        <p className="text-xs text-zinc-500 pr-11">"הוסף עציץ", "החלף ספה"...</p>
                    </button>
                </div>
            </div>
            
            <div className="bg-white border border-zinc-200 p-5 rounded-3xl lg:mt-auto shadow-sm">
                <div className="text-xs font-bold text-zinc-400 mb-2 uppercase">פרומפט פעיל</div>
                <p className="text-sm text-zinc-600 leading-relaxed italic line-clamp-2 md:line-clamp-4">
                    "{appState.customPrompt}"
                </p>
            </div>
        </div>
      </div>
    </div>
  );
};