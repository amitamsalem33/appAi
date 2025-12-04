import React, { useCallback, useState } from 'react';
import { Camera, Upload, Info, Image as ImageIcon } from 'lucide-react';
import { Button } from '../components/Button';

interface CaptureProps {
  onImageCaptured: (image: string) => void;
}

export const Capture: React.FC<CaptureProps> = ({ onImageCaptured }) => {
  const [dragActive, setDragActive] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const processFile = (file: File) => {
    setIsLoading(true);
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      onImageCaptured(base64String);
      setIsLoading(false);
    };
    reader.readAsDataURL(file);
  };

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  }, [onImageCaptured]);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
        processFile(e.target.files[0]);
    }
  };
  
  const handleSample = async () => {
     try {
         setIsLoading(true);
         const response = await fetch("https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80");
         const blob = await response.blob();
         const file = new File([blob], "sample_room.jpg", { type: "image/jpeg" });
         processFile(file);
     } catch (e) {
         console.error("Error loading sample", e);
         setIsLoading(false);
     }
  }

  return (
    <div className="max-w-3xl mx-auto py-8 md:py-16 px-4 md:px-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="text-center mb-8 md:mb-12">
        <h2 className="text-3xl md:text-4xl font-black text-zinc-900 mb-4">צלמו את החלל הקיים</h2>
        <p className="text-zinc-500 text-base md:text-lg">
          אנחנו צריכים תמונה של החדר כפי שהוא היום. <br className="hidden md:block"/>ה-AI יזהה את הקירות והחלונות וישמור עליהם בעיצוב החדש.
        </p>
      </div>

      <div 
        className={`relative group border-2 border-dashed rounded-3xl md:rounded-[2rem] p-8 md:p-16 text-center transition-all duration-300 ${
          dragActive 
            ? 'border-emerald-500 bg-emerald-50 scale-[1.02]' 
            : 'border-zinc-300 bg-white hover:border-zinc-400'
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        {isLoading && (
            <div className="absolute inset-0 bg-white/80 z-20 flex items-center justify-center rounded-[2rem] backdrop-blur-sm">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-emerald-600"></div>
            </div>
        )}

        <div className="flex justify-center mb-6 md:mb-8">
            <div className={`p-4 md:p-6 rounded-full ${dragActive ? 'bg-emerald-100 text-emerald-600' : 'bg-zinc-100 text-zinc-500'} transition-colors duration-300 shadow-sm`}>
                 <Camera size={32} className="md:w-12 md:h-12" />
            </div>
        </div>
        
        <h3 className="text-xl md:text-2xl font-bold text-zinc-900 mb-3">העלו או גררו תמונה לכאן</h3>
        <p className="text-zinc-400 mb-8 md:mb-10 text-sm">תומך קבצי JPG, PNG, HEIC</p>

        <div className="flex flex-col md:flex-row justify-center gap-4">
            <label className="relative cursor-pointer w-full md:w-auto">
                <input type="file" className="hidden" onChange={handleFileInput} accept="image/*" />
                <Button variant="primary" className="pointer-events-none shadow-lg shadow-emerald-100 w-full md:w-auto justify-center">
                    <Upload size={18} className="ml-2" />
                    בחירת תמונה מהגלריה
                </Button>
            </label>
            <Button variant="secondary" onClick={handleSample} disabled={isLoading} className="w-full md:w-auto justify-center">
                <ImageIcon size={18} className="ml-2" />
                אין לי תמונה, נסה דוגמה
            </Button>
        </div>
      </div>

      <div className="mt-8 bg-blue-50 border border-blue-100 p-5 rounded-2xl flex gap-4 items-start shadow-sm">
        <div className="bg-blue-100 p-2 rounded-lg shrink-0 text-blue-600">
             <Info size={20} />
        </div>
        <div>
            <h4 className="font-bold text-blue-900 text-base">טיפ לתוצאה מושלמת</h4>
            <p className="text-blue-700 text-sm mt-1 leading-relaxed">
                אין צורך לסדר את החדר! המערכת שלנו כוללת "מחק קסם" שמנקה בלאגן באופן אוטומטי לפני העיצוב מחדש.
            </p>
        </div>
      </div>
    </div>
  );
};