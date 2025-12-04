import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Columns } from 'lucide-react';

interface ImageComparisonProps {
  beforeImage: string;
  afterImage: string;
}

export const ImageComparison: React.FC<ImageComparisonProps> = ({ beforeImage, afterImage }) => {
  const [isResizing, setIsResizing] = useState(false);
  const [position, setPosition] = useState(50); // percentage
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const { left, width } = containerRef.current.getBoundingClientRect();
    const x = clientX - left;
    const newPos = Math.min(100, Math.max(0, (x / width) * 100));
    setPosition(newPos);
  }, []);

  const onMouseDown = () => setIsResizing(true);
  const onTouchStart = () => setIsResizing(true);

  const onMouseUp = () => setIsResizing(false);
  const onTouchEnd = () => setIsResizing(false);

  const onMouseMove = (e: React.MouseEvent) => {
    if (isResizing) handleMove(e.clientX);
  };
  
  const onTouchMove = (e: React.TouchEvent) => {
    if (isResizing) handleMove(e.touches[0].clientX);
  };

  useEffect(() => {
    document.addEventListener('mouseup', onMouseUp);
    document.addEventListener('touchend', onTouchEnd);
    return () => {
      document.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('touchend', onTouchEnd);
    };
  }, []);

  return (
    <div 
      className="relative w-full h-96 md:h-[500px] rounded-2xl overflow-hidden shadow-2xl select-none cursor-col-resize group"
      ref={containerRef}
      onMouseMove={onMouseMove}
      onTouchMove={onTouchMove}
      onMouseDown={onMouseDown}
      onTouchStart={onTouchStart}
    >
      {/* After Image (Background) - Right Side Logic */}
      <img 
        src={afterImage} 
        alt="Design Proposal" 
        className="absolute inset-0 w-full h-full object-cover"
        draggable={false}
      />

      {/* Before Image (Foreground - Clipped) - Left Side */}
      <div 
        className="absolute inset-0 h-full w-full overflow-hidden shadow-[0_0_20px_rgba(0,0,0,0.5)]"
        style={{ clipPath: `polygon(0 0, ${position}% 0, ${position}% 100%, 0 100%)` }}
      >
        <img 
          src={beforeImage} 
          alt="Original Room" 
          className="absolute inset-0 w-full h-full object-cover"
          draggable={false}
        />
        {/* Label for Before */}
        <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md text-white px-4 py-1.5 rounded-full text-sm font-bold shadow-lg border border-white/10 z-20">
          לפני (המקור)
        </div>
      </div>

      {/* Label for After */}
      <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-md text-zinc-900 px-4 py-1.5 rounded-full text-sm font-bold shadow-lg border border-white/50 z-10">
        אחרי (DreamSpace)
      </div>

      {/* Slider Handle */}
      <div 
        className="absolute top-0 bottom-0 w-1 bg-white cursor-col-resize shadow-[0_0_15px_rgba(0,0,0,0.5)] flex items-center justify-center transition-transform z-30"
        style={{ left: `${position}%` }}
      >
        <div className="w-10 h-10 bg-white rounded-full shadow-xl flex items-center justify-center text-zinc-900 transform transition-transform group-hover:scale-110 border-2 border-emerald-500 animate-pulse group-hover:animate-none">
          <Columns size={18} />
        </div>
      </div>
    </div>
  );
};