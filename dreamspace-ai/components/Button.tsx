import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'gold';
  fullWidth?: boolean;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  fullWidth = false, 
  className = '', 
  children, 
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center rounded-xl px-6 py-3 text-sm font-bold tracking-wide transition-all duration-200 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed transform active:scale-95 shadow-sm hover:shadow-md";
  
  const variants = {
    // Now primary is a strong Emerald Green (Action color)
    primary: "bg-emerald-600 text-white hover:bg-emerald-700 shadow-emerald-600/20",
    
    // Gold is now 'Premium/Highlight' - darker elegant look or gradient
    gold: "bg-zinc-900 text-white hover:bg-zinc-800 shadow-zinc-900/20",
    
    // Secondary is light gray
    secondary: "bg-white text-zinc-700 border border-zinc-200 hover:bg-zinc-50 hover:border-zinc-300",
    
    // Outline matches the text color
    outline: "bg-transparent text-zinc-600 border border-zinc-300 hover:bg-white hover:text-zinc-900 hover:border-zinc-400",
    
    // Ghost is simple text
    ghost: "bg-transparent text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 shadow-none hover:shadow-none"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};