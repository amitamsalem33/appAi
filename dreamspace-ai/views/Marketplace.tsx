import React, { useState } from 'react';
import { DesignProduct, RenovationMaterial, UserPlan } from '../types';
import { Button } from '../components/Button';
import { ShoppingBag, Hammer, Search, FileText, CheckCircle2, Lock, Loader2, Crown, Globe, MapPin } from 'lucide-react';

interface MarketplaceProps {
  products: DesignProduct[];
  renovationMaterials: RenovationMaterial[];
  isAnalyzing: boolean;
  userPlan: UserPlan;
}

export const Marketplace: React.FC<MarketplaceProps> = ({ products, renovationMaterials, isAnalyzing, userPlan }) => {
  const [activeTab, setActiveTab] = useState<'shopping' | 'renovation'>('shopping');

  // Calculate totals
  const totalRenovation = renovationMaterials.reduce((acc, m) => acc + (m.estimatedCost || 0), 0);
  const isRenovationLocked = activeTab === 'renovation' && userPlan === 'basic';

  if (isAnalyzing) {
    return (
        <div className="min-h-[80vh] flex flex-col items-center justify-center p-8 text-center animate-in fade-in duration-700">
            <div className="relative mb-8">
                <div className="absolute inset-0 bg-emerald-100 blur-3xl opacity-50 rounded-full animate-pulse"></div>
                <Loader2 size={48} className="animate-spin text-emerald-600 relative z-10" />
            </div>
            <h2 className="text-2xl font-bold text-zinc-900 mb-2">אנחנו סורקים את הרשת עבורך</h2>
            <p className="text-zinc-500">מחפש מציאות באלי-אקספרס ומוצרי איכות בישראל...</p>
        </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto py-8 md:py-12 px-4 md:px-6 animate-in fade-in slide-in-from-bottom-8 duration-700 pb-32">
      
      <div className="text-center mb-8 md:mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 mb-4">הפוך את החלום <span className="text-emerald-600">למציאות</span></h2>
          <p className="text-zinc-500 text-base md:text-lg max-w-2xl mx-auto">
              ה-AI איתר עבורך את הפריטים המשתלמים ביותר ברחבי הרשת (מהעולם ומישראל).
          </p>
          {userPlan === 'basic' && (
              <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-zinc-100 rounded-full text-xs font-bold text-zinc-500">
                  <Lock size={12}/> תוכנית בסיס (שדרג ל-Pro כדי לפתוח הכל)
              </div>
          )}
      </div>

      <div className="flex justify-center mb-10">
          <div className="bg-white p-1.5 rounded-full border border-zinc-200 inline-flex shadow-sm w-full md:w-auto">
            <button 
                onClick={() => setActiveTab('shopping')}
                className={`flex-1 md:flex-none flex items-center justify-center gap-2 px-4 md:px-8 py-3 rounded-full text-sm font-bold transition-all duration-300 ${
                    activeTab === 'shopping' ? 'bg-zinc-900 text-white shadow-md' : 'text-zinc-500 hover:text-zinc-800'
                }`}
            >
                <ShoppingBag size={16} />
                ריהוט ואבזור
            </button>
            <button 
                onClick={() => setActiveTab('renovation')}
                className={`flex-1 md:flex-none flex items-center justify-center gap-2 px-4 md:px-8 py-3 rounded-full text-sm font-bold transition-all duration-300 ${
                    activeTab === 'renovation' ? 'bg-zinc-900 text-white shadow-md' : 'text-zinc-500 hover:text-zinc-800'
                }`}
            >
                {userPlan === 'basic' && <Lock size={12} className="opacity-70"/>}
                <Hammer size={16} />
                שיפוץ וצבע
            </button>
        </div>
      </div>

      {activeTab === 'shopping' && (
          <div className="grid gap-4">
              {products.length === 0 && (
                 <div className="text-center p-12 border-2 border-dashed border-zinc-200 rounded-3xl text-zinc-400 bg-white">
                     לא נמצאו פריטים. נסה לעצב מחדש.
                 </div>
              )}

              {products.map((product) => (
                  <ProductRow key={product.id} product={product} userPlan={userPlan} />
              ))}
          </div>
      )}

      {activeTab === 'renovation' && (
          <div className="max-w-3xl mx-auto relative">
              
              {/* Lock Overlay for Basic Users */}
              {isRenovationLocked && (
                  <div className="absolute inset-0 z-10 bg-white/60 backdrop-blur-sm rounded-xl flex flex-col items-center justify-center p-8 text-center border border-zinc-200">
                      <div className="w-16 h-16 bg-zinc-900 text-white rounded-2xl flex items-center justify-center mb-4 shadow-xl">
                          <Crown size={32} />
                      </div>
                      <h3 className="text-2xl font-black text-zinc-900 mb-2">פיצ'ר זה זמין למנויי Pro בלבד</h3>
                      <p className="text-zinc-500 mb-6 max-w-sm">
                          קבל כתב כמויות מלא לקבלן, מפרט חומרים (צבע, ריצוף) והערכת מחיר מדויקת לשיפוץ.
                      </p>
                      <Button variant="gold" className="shadow-xl">שדרג עכשיו ל-Pro</Button>
                  </div>
              )}

              <div className={`bg-white text-zinc-900 rounded-xl overflow-hidden shadow-xl border border-zinc-100 ${isRenovationLocked ? 'blur-sm select-none pointer-events-none' : ''}`}>
                  <div className="bg-zinc-50 border-b border-zinc-200 p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                      <div>
                          <h3 className="text-2xl font-black text-zinc-900 mb-1">כתב כמויות לשיפוץ</h3>
                          <p className="text-zinc-500 text-sm">נוצר ע"י DreamSpace AI</p>
                      </div>
                      <div className="text-right md:text-left w-full md:w-auto bg-white md:bg-transparent p-3 md:p-0 rounded-lg border md:border-none border-zinc-200">
                          <div className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-1">הערכה לחדר</div>
                          <div className="font-bold text-lg">12-15 מ"ר</div>
                      </div>
                  </div>
                  
                  <div className="p-0 md:p-8 overflow-x-auto">
                      <table className="w-full text-sm min-w-[500px]">
                          <thead>
                              <tr className="border-b-2 border-zinc-100 text-zinc-400">
                                  <th className="text-right py-3 px-4 md:px-0 font-medium w-12">#</th>
                                  <th className="text-right py-3 font-medium">תיאור סעיף</th>
                                  <th className="text-left py-3 font-medium w-32">כמות משוערת</th>
                                  <th className="text-left py-3 px-4 md:px-0 font-medium w-32">אומדן מחיר</th>
                              </tr>
                          </thead>
                          <tbody className="divide-y divide-zinc-100">
                              {renovationMaterials.map((item, idx) => (
                                  <tr key={idx} className="group hover:bg-zinc-50 transition-colors">
                                      <td className="py-4 px-4 md:px-0 text-zinc-400 font-mono">{idx + 1}</td>
                                      <td className="py-4">
                                          <div className="font-bold text-zinc-800 text-base">{item.item}</div>
                                          <div className="text-zinc-500 mt-1">{item.description}</div>
                                      </td>
                                      <td className="py-4 text-left font-medium dir-ltr text-zinc-600">{item.quantity}</td>
                                      <td className="py-4 px-4 md:px-0 text-left font-bold text-zinc-900">₪{item.estimatedCost}</td>
                                  </tr>
                              ))}
                          </tbody>
                          <tfoot>
                              <tr className="border-t-2 border-zinc-100 bg-zinc-50/50">
                                  <td colSpan={2} className="pt-6 px-4 md:px-0 hidden md:table-cell">
                                      <div className="text-xs text-zinc-400 max-w-md">
                                          * המחירים הינם הערכה בלבד ואינם כוללים מע"מ או עלות עבודה.
                                      </div>
                                  </td>
                                  <td className="pt-6 px-4 md:px-0 text-left font-medium text-zinc-500">סה"כ חומרים</td>
                                  <td className="pt-6 px-4 md:px-0 text-left font-black text-2xl text-emerald-600">₪{totalRenovation.toLocaleString()}</td>
                              </tr>
                          </tfoot>
                      </table>
                  </div>
                  
                  <div className="bg-zinc-50 p-6 border-t border-zinc-200 text-center">
                      <Button className="bg-zinc-900 text-white hover:bg-zinc-800 rounded-lg shadow-lg w-full md:w-auto">
                          <FileText size={16} className="ml-2" />
                          הורד PDF להדפסה
                      </Button>
                  </div>
              </div>
          </div>
      )}
    </div>
  );
};

const ProductRow: React.FC<{ product: DesignProduct, userPlan: UserPlan }> = ({ product, userPlan }) => {
    const [tier, setTier] = useState<'Budget' | 'Standard' | 'Luxury'>('Standard');
    const option = product.alternatives.find(a => a.type === tier) || product.bestMatch;

    // --- SMART GLOBAL SOURCING LOGIC ---
    const getShoppingLink = () => {
        const englishQuery = encodeURIComponent(product['englishName'] || product.name);
        const hebrewQuery = encodeURIComponent(option.query);
        
        switch (tier) {
            case 'Budget':
                // Send to AliExpress / Amazon for cheap finds
                // Use English name for better global results
                return `https://www.aliexpress.com/wholesale?SearchText=${englishQuery}`;
            case 'Standard':
                // Send to Google Shopping Israel
                return `https://www.google.com/search?tbm=shop&q=${hebrewQuery}+site:.il`;
            case 'Luxury':
                // Send to specific high-end retailers or general high-end search
                return `https://www.google.com/search?q=${hebrewQuery}+site:tolmans.co.il+OR+site:renby.co.il+OR+site:kastiel.co.il`;
            default:
                return `https://www.google.com/search?q=${hebrewQuery}`;
        }
    };

    const getMarketplaceLabel = () => {
        switch(tier) {
            case 'Budget': return 'AliExpress / Amazon';
            case 'Standard': return 'חנויות בישראל';
            case 'Luxury': return 'מותגי יוקרה';
        }
    }

    return (
        <div className="bg-white border border-zinc-200 rounded-2xl p-6 transition-all hover:shadow-lg hover:border-emerald-200 group">
            <div className="flex flex-col md:flex-row gap-6 items-center">
                {/* Icon Placeholder */}
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-zinc-50 border border-zinc-100 flex items-center justify-center text-zinc-400 font-bold text-xl shrink-0">
                    {product.name.charAt(0)}
                </div>

                <div className="flex-1 w-full text-center md:text-right">
                    <div className="flex flex-col md:flex-row justify-between items-center mb-2">
                        <h3 className="text-lg md:text-xl font-bold text-zinc-900">{product.name}</h3>
                        <span className="text-xs font-medium text-emerald-700 bg-emerald-50 px-2 py-1 rounded border border-emerald-100">{product.category}</span>
                    </div>
                    
                    {/* Tiers */}
                    <div className="flex justify-center md:justify-start gap-1 bg-zinc-100 p-1 rounded-lg inline-flex mb-4 md:mb-0 w-full md:w-auto">
                        {(['Budget', 'Standard', 'Luxury'] as const).map((t) => {
                            const isLocked = t === 'Luxury' && userPlan === 'basic';
                            return (
                                <button
                                    key={t}
                                    onClick={() => !isLocked && setTier(t)}
                                    disabled={isLocked}
                                    className={`flex-1 md:flex-none px-3 md:px-4 py-1.5 rounded-md text-xs font-bold transition-all flex items-center gap-1 ${
                                        tier === t 
                                        ? 'bg-white text-zinc-900 shadow-sm' 
                                        : isLocked 
                                            ? 'text-zinc-300 cursor-not-allowed' 
                                            : 'text-zinc-500 hover:text-zinc-700'
                                    }`}
                                >
                                    {isLocked && <Lock size={10} />}
                                    {t === 'Budget' ? 'תקציב (Global)' : t === 'Standard' ? 'רגיל (IL)' : 'יוקרה'}
                                </button>
                            )
                        })}
                    </div>
                </div>

                {/* Price and Action */}
                <div className="w-full md:w-auto flex flex-row md:flex-col justify-between items-center gap-4 bg-zinc-50 p-4 rounded-xl border border-zinc-100 min-w-[200px]">
                    <div className="text-right">
                        <div className="text-xs text-zinc-500 mb-0.5">מחיר משוער</div>
                        <div className="font-bold text-xl md:text-2xl text-zinc-900">₪{option.price.toLocaleString()}</div>
                    </div>
                    
                    <a 
                        href={getShoppingLink()}
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="w-auto md:w-full"
                    >
                        <Button variant="primary" className="h-10 px-4 text-xs shadow-none whitespace-nowrap w-full">
                            מצא בחנות ({getMarketplaceLabel()})
                            <Search size={12} className="mr-2" />
                        </Button>
                    </a>
                </div>
            </div>
            
            <div className="mt-4 pt-4 border-t border-zinc-100 text-xs text-zinc-400 flex flex-col md:flex-row justify-between items-center gap-2">
                 <span>חיפוש: <span className="text-zinc-600 italic">"{tier === 'Budget' ? (product as any).englishName : option.query}"</span></span>
                 {tier === 'Budget' ? (
                     <span className="flex items-center gap-1 text-blue-600 font-medium"><Globe size={12}/> משלוח מחו"ל (AliExpress/Amazon)</span>
                 ) : (
                     <span className="flex items-center gap-1 text-emerald-600 font-medium"><MapPin size={12}/> מלאי מקומי בישראל</span>
                 )}
            </div>
        </div>
    );
};