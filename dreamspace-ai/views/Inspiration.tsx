import React from 'react';
import { INSPIRATION_STYLES } from '../constants';
import { ArrowLeft, Sparkles } from 'lucide-react';

interface InspirationProps {
  onSelectStyle: (prompt: string) => void;
}

export const Inspiration: React.FC<InspirationProps> = ({ onSelectStyle }) => {
  return (
    <div className="max-w-7xl mx-auto py-12 px-4 md:px-6 animate-in fade-in duration-700">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-black text-zinc-900 mb-4">גלריית השראה</h2>
        <p className="text-lg text-zinc-500 max-w-2xl mx-auto">
          מצאו את הסגנון שמדבר אליכם. לחיצה על תמונה תפעיל את ה-AI עם ההגדרות המדויקות ליצירת המראה הזה אצלכם בבית.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {INSPIRATION_STYLES.map((style) => (
          <div 
            key={style.id}
            onClick={() => onSelectStyle(style.prompt)}
            className="group cursor-pointer bg-white rounded-3xl overflow-hidden border border-zinc-200 hover:border-emerald-500 hover:shadow-xl hover:shadow-emerald-100 transition-all duration-300 relative"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <img 
                src={style.imageUrl} 
                alt={style.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <span className="text-white font-bold flex items-center gap-2">
                  <Sparkles size={18} />
                  עצב בסגנון זה
                </span>
              </div>
            </div>
            
            <div className="p-6">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-bold text-zinc-900">{style.name}</h3>
                <div className="p-2 bg-zinc-50 rounded-full group-hover:bg-emerald-50 text-zinc-400 group-hover:text-emerald-600 transition-colors">
                  <ArrowLeft size={20} />
                </div>
              </div>
              <p className="text-zinc-500 text-sm mb-4 line-clamp-2">{style.description}</p>
              <div className="flex flex-wrap gap-2">
                {style.tags.map(tag => (
                  <span key={tag} className="text-xs font-medium px-2 py-1 bg-zinc-100 text-zinc-600 rounded-md">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};