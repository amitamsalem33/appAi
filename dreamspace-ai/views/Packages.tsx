import React from 'react';
import { PACKAGES } from '../constants';
import { Check, Star, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/Button';
import { UserPlan } from '../types';

interface PackagesProps {
  onSelectPackage: (pkgId: string) => void;
  currentPlan: UserPlan;
}

export const Packages: React.FC<PackagesProps> = ({ onSelectPackage, currentPlan }) => {
  return (
    <div className="max-w-5xl mx-auto py-12 px-4 md:px-6 animate-in fade-in duration-700">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-black text-zinc-900 mb-4">חבילות עיצוב</h2>
        <p className="text-lg text-zinc-500 max-w-2xl mx-auto">
          בין אם אתם צריכים שדרוג קטן או מהפך שלם, יש לנו את המסלול המתאים לכם.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start max-w-4xl mx-auto">
        {PACKAGES.map((pkg) => {
            const isActive = pkg.id === currentPlan;
            return (
                <div 
                    key={pkg.id}
                    className={`relative rounded-[2rem] p-8 border transition-all duration-300 ${
                    pkg.recommended && !isActive
                        ? 'bg-zinc-900 text-white border-zinc-900 shadow-2xl scale-105 z-10' 
                        : isActive 
                            ? 'bg-emerald-50 border-emerald-500 shadow-xl ring-2 ring-emerald-500' 
                            : 'bg-white text-zinc-900 border-zinc-200 hover:border-emerald-200 hover:shadow-xl'
                    }`}
                >
                    {pkg.recommended && !isActive && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest shadow-lg flex items-center gap-1">
                        <Star size={12} fill="currentColor" /> מומלץ
                    </div>
                    )}
                    
                    {isActive && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-emerald-600 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest shadow-lg flex items-center gap-1">
                        <CheckCircle2 size={12} /> תוכנית נוכחית
                    </div>
                    )}

                    <div className="text-center mb-8">
                    <h3 className={`text-xl font-bold mb-2 ${pkg.recommended && !isActive ? 'text-zinc-100' : 'text-zinc-900'}`}>{pkg.name}</h3>
                    <div className="flex items-baseline justify-center gap-1">
                        <span className="text-4xl font-black">{pkg.price}</span>
                        <span className={`text-sm ${pkg.recommended && !isActive ? 'text-zinc-400' : 'text-zinc-500'}`}>{pkg.period}</span>
                    </div>
                    </div>

                    <ul className="space-y-4 mb-8">
                    {pkg.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm">
                        <div className={`mt-0.5 p-0.5 rounded-full ${pkg.recommended && !isActive ? 'bg-emerald-500 text-white' : 'bg-emerald-100 text-emerald-700'}`}>
                            <Check size={12} strokeWidth={3} />
                        </div>
                        <span className={pkg.recommended && !isActive ? 'text-zinc-300' : 'text-zinc-600'}>{feature}</span>
                        </li>
                    ))}
                    </ul>

                    <Button 
                    variant={pkg.recommended && !isActive ? 'primary' : 'outline'} 
                    fullWidth
                    onClick={() => onSelectPackage(pkg.id)}
                    disabled={isActive}
                    className={
                        isActive ? 'bg-transparent text-emerald-600 border-emerald-600' :
                        pkg.recommended ? 'bg-emerald-500 hover:bg-emerald-600 border-none' : ''
                    }
                    >
                    {isActive ? 'פעיל' : pkg.buttonText}
                    </Button>
                </div>
            )
        })}
      </div>
    </div>
  );
};