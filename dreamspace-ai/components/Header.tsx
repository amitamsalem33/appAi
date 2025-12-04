import React, { useState } from 'react';
import { Sparkles, Menu, X, Palette, LayoutTemplate, Home, Crown, Shield } from 'lucide-react';
import { AppStep, UserPlan } from '../types';

interface HeaderProps {
  onNavigate: (step: AppStep) => void;
  currentStep: AppStep;
  userPlan: UserPlan;
}

export const Header: React.FC<HeaderProps> = ({ onNavigate, currentStep, userPlan }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavClick = (step: AppStep) => {
    onNavigate(step);
    setIsMobileMenuOpen(false);
  };

  const getPlanBadge = () => {
    switch (userPlan) {
      case 'pro':
        return (
          <div className="flex items-center gap-1.5 bg-zinc-900 text-amber-400 px-3 py-1 rounded-full text-xs font-black tracking-wider border border-amber-500/30 shadow-lg shadow-amber-500/10">
            <Crown size={12} fill="currentColor" />
            PRO
          </div>
        );
      default:
        return (
          <div className="flex items-center gap-1.5 bg-zinc-100 text-zinc-500 px-3 py-1 rounded-full text-xs font-bold tracking-wider border border-zinc-200">
            BASIC
          </div>
        );
    }
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 md:h-20 flex items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => handleNavClick(AppStep.ONBOARDING)}>
            <div className="w-8 h-8 md:w-9 md:h-9 rounded-xl bg-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-600/20">
              <Sparkles size={16} className="text-white" />
            </div>
            <span className="font-black text-lg md:text-xl tracking-tight text-zinc-900 hidden md:block">
              DreamSpace
            </span>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-600">
             {/* Plan Badge - Always Visible */}
            <div className="mr-4 cursor-pointer" onClick={() => handleNavClick(AppStep.PACKAGES)}>
               {getPlanBadge()}
            </div>

            <button 
              onClick={() => handleNavClick(AppStep.INSPIRATION)} 
              className={`hover:text-emerald-600 transition-colors ${currentStep === AppStep.INSPIRATION ? 'text-emerald-600 font-bold' : ''}`}
            >
              גלריית השראה
            </button>
            <button 
              onClick={() => handleNavClick(AppStep.PACKAGES)} 
              className={`hover:text-emerald-600 transition-colors ${currentStep === AppStep.PACKAGES ? 'text-emerald-600 font-bold' : ''}`}
            >
              חבילות עיצוב
            </button>
            
            {userPlan === 'basic' && (
                <button onClick={() => handleNavClick(AppStep.PACKAGES)} className="text-emerald-700 bg-emerald-50 px-4 py-1.5 rounded-full hover:bg-emerald-100 transition-colors font-bold text-xs">
                שדרג ל-Premium
                </button>
            )}
          </div>

          {/* Mobile Actions */}
          <div className="flex items-center gap-3 md:hidden">
              <div onClick={() => handleNavClick(AppStep.PACKAGES)}>
                {getPlanBadge()}
              </div>
              <button className="text-zinc-600 p-2" onClick={() => setIsMobileMenuOpen(true)}>
                  <Menu size={24} />
              </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[60] bg-white animate-in slide-in-from-right duration-300">
          <div className="p-6 flex flex-col h-full">
            <div className="flex justify-between items-center mb-8">
               <span className="font-black text-xl text-zinc-900">תפריט</span>
               <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 bg-zinc-100 rounded-full">
                 <X size={24} />
               </button>
            </div>
            <nav className="flex flex-col gap-6 text-lg font-medium text-zinc-800">
              <button onClick={() => handleNavClick(AppStep.ONBOARDING)} className="flex items-center gap-4 p-4 rounded-xl bg-zinc-50">
                 <Home className="text-emerald-600"/> עמוד הבית
              </button>
              <button onClick={() => handleNavClick(AppStep.INSPIRATION)} className="flex items-center gap-4 p-4 rounded-xl bg-zinc-50">
                 <Palette className="text-emerald-600"/> גלריית השראה
              </button>
              <button onClick={() => handleNavClick(AppStep.PACKAGES)} className="flex items-center gap-4 p-4 rounded-xl bg-zinc-50">
                 <LayoutTemplate className="text-emerald-600"/> חבילות עיצוב
              </button>
            </nav>
          </div>
        </div>
      )}
    </>
  );
};