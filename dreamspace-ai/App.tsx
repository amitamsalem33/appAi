import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Onboarding } from './views/Onboarding';
import { Capture } from './views/Capture';
import { Processing } from './views/Processing';
import { Studio } from './views/Studio';
import { Marketplace } from './views/Marketplace';
import { Inspiration } from './views/Inspiration';
import { Packages } from './views/Packages';
import { AppState, AppStep, UserPlan } from './types';
import { GoogleGenAI, Type } from "@google/genai";
import { Button } from './components/Button';
import { Crown, Sparkles } from 'lucide-react';

function App() {
  const [appState, setAppState] = useState<AppState>({
    step: AppStep.ONBOARDING,
    customPrompt: '',
    uploadedImage: null,
    generatedImage: null,
    detectedProducts: [],
    renovationMaterials: [],
    budget: 0,
    userPlan: 'basic' // Default to basic
  });

  const [isAnalyzingProducts, setIsAnalyzingProducts] = useState(false);

  // Removed manual API key checking logic to prevent blocking the user.
  // We rely on process.env.API_KEY injection.

  const handleNavigate = (step: AppStep) => {
    setAppState(prev => ({ ...prev, step }));
  };

  const handleConfirmBrief = (prompt: string) => {
    setAppState(prev => ({ ...prev, customPrompt: prompt, step: AppStep.CAPTURE }));
  };

  const handleImageCaptured = (image: string) => {
    setAppState(prev => ({ ...prev, uploadedImage: image, generatedImage: null, step: AppStep.PROCESSING }));
    generateDesign(image, appState.customPrompt, false);
  };

  const generateDesign = async (base64Image: string, promptText: string, isRefinement: boolean = false) => {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const [header, data] = base64Image.split(',');
      const mimeType = header.split(':')[1].split(';')[0];

      let systemPrompt = '';
      
      const qualityTier = (appState.userPlan === 'pro')
        ? "OUTPUT QUALITY: 8K resolution, Highly detailed, Cinematic lighting, Professional Photography."
        : "OUTPUT QUALITY: Standard web quality.";

      if (isRefinement) {
        systemPrompt = `TASK: PHOTO RETOUCHING / EDITING.
        USER REQUEST: "${promptText}"
        RULES: Keep the room structure exactly as is. Only modify the object or color mentioned in the request.
        ${qualityTier}
        `;
      } else {
        // EXTREME MAKEOVER PROMPT - FORCE VISUAL DIFFERENCE FOR SLIDER
        systemPrompt = `TASK: TOTAL ROOM TRANSFORMATION (BEFORE/AFTER DEMO).
        
        INPUT: A photo of a room.
        USER GOAL: "${promptText}"
        
        MANDATORY VISUAL CHANGES (To ensure the Before/After slider shows a difference):
        1.  **FLOORING**: CHANGE the flooring material (e.g. if tile -> make it wood/concrete). This is crucial.
        2.  **WALLS**: CHANGE the wall color or texture (e.g. add wallpaper, paint it a different color).
        3.  **FURNITURE**: REMOVE ALL existing furniture. Replace with completely NEW furniture in the requested style. Do not put the new sofa in the exact same spot if possible.
        4.  **LIGHTING**: Change the ambient lighting (e.g. make it Golden Hour, or Moody Night) to contrast with the original flat lighting.
        5.  **PERSPECTIVE**: Keep the EXACT same camera angle and architectural shell (windows/doors/ceiling shape) so the transition works.
        
        The result must look like a completely different room design within the same walls.
        
        ${qualityTier}
        `;
      }

      const generateOptions = {
        model: 'gemini-3-pro-image-preview', // Try the best model first
        contents: {
          parts: [
            { inlineData: { mimeType: mimeType, data: data } },
            { text: systemPrompt }
          ]
        },
        config: {
            temperature: 1.45 // Very High creativity to force visual divergence
        }
      };

      let response;
      try {
          response = await ai.models.generateContent(generateOptions);
      } catch (primaryError) {
          console.warn("Pro model failed (likely permission), falling back to Flash...", primaryError);
          // Fallback to Flash Image if Pro fails
          response = await ai.models.generateContent({
              ...generateOptions,
              model: 'gemini-2.5-flash-image'
          });
      }

      let generatedImgUrl = null;
      if (response.candidates?.[0]?.content?.parts) {
        for (const part of response.candidates[0].content.parts) {
          if (part.inlineData) {
            generatedImgUrl = `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
            break;
          }
        }
      }

      if (generatedImgUrl) {
        setAppState(prev => ({ 
            ...prev, 
            generatedImage: generatedImgUrl, 
            customPrompt: isRefinement ? `${prev.customPrompt} + ${promptText}` : promptText,
            step: AppStep.STUDIO 
        }));
      } else {
          throw new Error("No image generated");
      }

    } catch (error: any) {
      console.error("AI Generation failed completely", error);
      alert("שגיאה ביצירת התמונה. אנא נסה שנית או בחר תמונה אחרת.");
      
      setAppState(prev => ({ 
          ...prev, 
          step: prev.generatedImage ? AppStep.STUDIO : AppStep.CAPTURE 
      }));
    }
  };

  const handleProcessingComplete = () => {
    if (appState.generatedImage) {
      setAppState(prev => ({ ...prev, step: AppStep.STUDIO }));
    }
  };

  const handleProceedToMarket = async () => {
    setAppState(prev => ({ ...prev, step: AppStep.MARKETPLACE }));
    setIsAnalyzingProducts(true);

    try {
        if (!appState.generatedImage) return;
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const [header, data] = appState.generatedImage.split(',');
        const mimeType = header.split(':')[1].split(';')[0];

        const textPrompt = `You are a Global Interior Design Procurement Specialist. Analyze the image. Output JSON.
        Part 1: Products (Furniture). 
        - For 'Budget' options, provide generic English search terms for AliExpress/Amazon.
        - For 'Standard' options, provide Hebrew search terms for local Israeli stores.
        - For 'Luxury' options, provide specific high-end terms.
        
        Part 2: Renovation Specs (Paint, Flooring).
        Use PROFESSIONAL HEBREW terminology.
        `;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: {
                parts: [
                    { inlineData: { mimeType: mimeType, data: data } },
                    { text: textPrompt }
                ]
            },
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        products: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    name: { type: Type.STRING },
                                    englishName: { type: Type.STRING, description: "Name in English for international search" },
                                    category: { type: Type.STRING, enum: ['Furniture', 'Lighting', 'Decor', 'Textile'] },
                                    options: {
                                        type: Type.ARRAY,
                                        items: {
                                            type: Type.OBJECT,
                                            properties: {
                                                type: { type: Type.STRING, enum: ['Budget', 'Standard', 'Luxury'] },
                                                price: { type: Type.NUMBER },
                                                query: { type: Type.STRING }
                                            },
                                            required: ["type", "price", "query"]
                                        }
                                    }
                                },
                                required: ["name", "englishName", "category", "options"]
                            }
                        },
                        renovation: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    item: { type: Type.STRING },
                                    description: { type: Type.STRING },
                                    quantity: { type: Type.STRING },
                                    estimatedCost: { type: Type.NUMBER }
                                },
                                required: ["item", "description", "quantity", "estimatedCost"]
                            }
                        }
                    },
                    required: ["products", "renovation"]
                }
            }
        });

        const jsonText = response.text;
        if (jsonText) {
            const result = JSON.parse(jsonText);
            const mappedProducts = result.products.map((p: any, idx: number) => {
                const standard = p.options.find((o: any) => o.type === 'Standard') || p.options[0];
                return {
                    id: `prod-${idx}`,
                    name: p.name,
                    englishName: p.englishName || p.name, // Fallback
                    category: p.category,
                    bestMatch: { ...standard, retailer: 'חנות מומלצת', name: p.name },
                    alternatives: p.options.map((o: any) => ({...o, retailer: 'חיפוש', name: p.name}))
                };
            });

            setAppState(prev => ({ 
                ...prev, 
                detectedProducts: mappedProducts,
                renovationMaterials: result.renovation 
            }));
        }

    } catch (e) {
        console.error("Analysis failed", e);
    } finally {
        setIsAnalyzingProducts(false);
    }
  };

  const handleRegenerate = () => {
    setAppState(prev => ({ ...prev, generatedImage: null, step: AppStep.PROCESSING, detectedProducts: [] }));
    if (appState.uploadedImage && appState.customPrompt) {
      generateDesign(appState.uploadedImage, appState.customPrompt, false);
    }
  };

  const handleEditPromptAndRefine = (instruction: string) => {
    setAppState(prev => ({ ...prev, step: AppStep.PROCESSING })); 
    const sourceImage = appState.generatedImage || appState.uploadedImage;
    if (sourceImage) {
        generateDesign(sourceImage, instruction, !!appState.generatedImage);
    }
  };

  const handleColorRefine = (color: string) => {
    setAppState(prev => ({ ...prev, step: AppStep.PROCESSING }));
    const sourceImage = appState.generatedImage || appState.uploadedImage;
    if (sourceImage) {
        const instruction = `Change the color palette to ${color}, but keep the furniture style.`;
        generateDesign(sourceImage, instruction, !!appState.generatedImage);
    }
  };

  const handleSelectInspiration = (prompt: string) => {
    setAppState(prev => ({ ...prev, customPrompt: prompt, step: AppStep.CAPTURE }));
  };

  const handleSelectPackage = (pkgId: string) => {
    const plan = pkgId as UserPlan;
    setAppState(prev => ({ ...prev, userPlan: plan }));
    alert(`תודה! התוכנית ${pkgId === 'basic' ? 'הבסיסית' : 'Dream Pro'} הופעלה בהצלחה.`);
    setAppState(prev => ({ ...prev, step: AppStep.ONBOARDING }));
  };

  const renderStep = () => {
    switch (appState.step) {
      case AppStep.ONBOARDING:
        return <Onboarding onConfirmBrief={handleConfirmBrief} />;
      case AppStep.INSPIRATION:
        return <Inspiration onSelectStyle={handleSelectInspiration} />;
      case AppStep.PACKAGES:
        return <Packages onSelectPackage={handleSelectPackage} currentPlan={appState.userPlan} />;
      case AppStep.CAPTURE:
        return <Capture onImageCaptured={handleImageCaptured} />;
      case AppStep.PROCESSING:
        return <Processing onComplete={handleProcessingComplete} ready={true} />; 
      case AppStep.STUDIO:
        return <Studio 
            appState={appState} 
            onProceedToMarket={handleProceedToMarket} 
            onRegenerate={handleRegenerate}
            onEditPrompt={handleEditPromptAndRefine}
            onColorRefine={handleColorRefine}
        />;
      case AppStep.MARKETPLACE:
        return <Marketplace 
            products={appState.detectedProducts} 
            renovationMaterials={appState.renovationMaterials}
            isAnalyzing={isAnalyzingProducts} 
            userPlan={appState.userPlan}
        />;
      default:
        return <Onboarding onConfirmBrief={handleConfirmBrief} />;
    }
  };

  return (
    <div className="min-h-screen text-white relative z-10" dir="rtl">
      <div className="hero-glow"></div>
      <Header onNavigate={handleNavigate} currentStep={appState.step} userPlan={appState.userPlan} />
      <main className="w-full relative z-20">
        {renderStep()}
      </main>
    </div>
  );
}

export default App;