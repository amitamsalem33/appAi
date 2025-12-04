import React, { useState } from 'react';
import { Button } from '../components/Button';
import { Sparkles, ArrowLeft, Wand2, Lightbulb } from 'lucide-react';

interface OnboardingProps {
  onConfirmBrief: (prompt: string) => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onConfirmBrief }) => {
  const [prompt, setPrompt] = useState('');

  const suggestions = [
    "סלון בסגנון בוהו-שיק עם קירות ירוקים, ספת עור חומה מצד ימין, וקיר תמונות בצד שמאל.",
    "חדר שינה סקנדינבי מינימליסטי, ריהוט עץ אלון בהיר, מיטה גדולה במרכז, תאורה חמה ורכה.",
    "משרד ביתי בסגנון תעשייתי, קירות בריקים חשופים, שולחן מתכת שחור, ועציצים גדולים ליד החלון."
  ];

  return (
    <div className="max-w-4xl mx-auto py-8 md:py-16 px-4 md:px-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="text-center mb-8 md:mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 md:px-4 md:py-1.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] md:text-xs font-bold uppercase tracking-wider mb-4 md:mb-6">
            <Sparkles size={12} />
            הדור הבא של עיצוב הפנים
        </div>
        <h1 className="text-4xl md:text-7xl font-black text-zinc-900 tracking-tight mb-4 md:mb-6 leading-tight">
          בואו לעצב את<br/><span className="text-emerald-600">הבית שתמיד רציתם</span>
        </h1>
        <p className="text-lg md:text-xl text-zinc-500 max-w-2xl mx-auto font-light leading-relaxed">
          תארו במילים פשוטות מה אתם מחפשים. ה-AI שלנו יהפוך את המילים שלכם לעיצוב פוטוריאליסטי עם מוצרים שניתן לקנות בישראל.
        </p>
      </div>

      <div className="bg-white border border-zinc-200 p-5 md:p-8 rounded-3xl md:rounded-[2rem] shadow-xl shadow-zinc-200/50 relative overflow-hidden group">
        <div className="relative z-10">
            <div className="mb-4 flex items-center gap-2 text-sm font-bold text-emerald-600">
                <Wand2 size={16} />
                <span>תיאור החלום שלכם</span>
            </div>
            
            <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="לדוגמה: סלון מודרני בצבעי שמנת ועץ, עם שטיח פרסי גדול, ספה פינתית אפורה משמאל וצמחייה ירוקה..."
            className="w-full h-40 md:h-40 bg-zinc-50 p-4 md:p-6 rounded-2xl border border-zinc-200 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none resize-none text-zinc-800 placeholder:text-zinc-400 text-base md:text-lg leading-relaxed transition-all"
            dir="rtl"
            />

            <div className="mt-6 md:mt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                <span className="text-xs text-zinc-400 font-medium bg-zinc-100 px-3 py-1 rounded-full self-start md:self-center">
                    {prompt.length} תווים
                </span>
                <Button 
                    variant="primary"
                    onClick={() => onConfirmBrief(prompt)} 
                    disabled={prompt.length < 5}
                    className="px-8 shadow-emerald-200 w-full md:w-auto"
                >
                    המשך לשלב הבא <ArrowLeft size={18} className="mr-2" />
                </Button>
            </div>
        </div>
      </div>

      <div className="mt-12 md:mt-16">
        <div className="flex items-center justify-center gap-2 mb-6 text-zinc-400">
            <Lightbulb size={16} />
            <p className="text-sm font-bold uppercase tracking-widest">אין לכם רעיון? נסו את אלה</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {suggestions.map((suggestion, idx) => (
                <button 
                    key={idx}
                    onClick={() => setPrompt(suggestion)}
                    className="text-right p-5 md:p-6 rounded-2xl bg-white hover:bg-emerald-50 border border-zinc-200 hover:border-emerald-200 text-zinc-600 hover:text-emerald-800 text-sm transition-all duration-300 flex flex-col gap-3 group h-full shadow-sm hover:shadow-md"
                >
                    <span className="leading-relaxed font-medium">{suggestion}</span>
                </button>
            ))}
        </div>
      </div>
    </div>
  );
};