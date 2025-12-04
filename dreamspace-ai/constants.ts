import { StyleOption, DesignProduct, ProcessingStage } from './types';

export const INSPIRATION_STYLES: StyleOption[] = [
  {
    id: 'scandi_modern',
    name: 'סקנדינבי מודרני',
    description: 'חלל מואר, עץ טבעי, קווים נקיים וצבעים רכים.',
    imageUrl: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=600&q=80',
    tags: ['מינימליזם', 'עץ אלון', 'לבן'],
    prompt: 'A modern Scandinavian living room with light oak wood furniture, white walls, soft grey textiles, plenty of natural light, and minimalist decor.'
  },
  {
    id: 'industrial_chic',
    name: 'לופט תעשייתי',
    description: 'קירות בטון חשוף, מתכת שחורה, עור חום ואווירה אורבנית.',
    imageUrl: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=600&q=80',
    tags: ['בטון', 'ברזל', 'אורבני'],
    prompt: 'An industrial chic loft style room with exposed concrete walls, black metal furniture accents, cognac leather sofa, and vintage lighting.'
  },
  {
    id: 'boho_warm',
    name: 'בוהו-שיק חמים',
    description: 'טקסטורות עשירות, צמחים ירוקים, קש ושטיחים אתניים.',
    imageUrl: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=600&q=80',
    tags: ['צמחים', 'קש', 'טקסטורה'],
    prompt: 'A warm Boho-Chic room with rattan furniture, many green indoor plants, layered persian rugs, macrame wall art, and cozy beige tones.'
  },
  {
    id: 'japandi_zen',
    name: 'ג׳פנדי זן',
    description: 'השילוב המושלם בין יפן לסקנדינביה. נמוך, שקט ומדויק.',
    imageUrl: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=600&q=80',
    tags: ['זן', 'נמוך', 'הרמוניה'],
    prompt: 'A Japandi style room with low profile furniture, dark wood accents, neutral color palette, rice paper lamps, and a sense of zen layout.'
  },
  {
    id: 'modern_luxury',
    name: 'יוקרה מודרנית',
    description: 'שיש, קטיפה, זהב וצבעים דרמטיים כהים.',
    imageUrl: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=80',
    tags: ['שיש', 'קטיפה', 'דרמה'],
    prompt: 'A high-end modern luxury room with marble floors, dark velvet furniture, gold brass accents, dramatic lighting, and sophisticated art.'
  },
  {
    id: 'mid_century',
    name: 'Mid-Century',
    description: 'רטרו נוסטלגי משנות ה-50, עץ אגוז וצבעוניות נועזת.',
    imageUrl: 'https://images.unsplash.com/photo-1567225557594-88d73e55f2cb?auto=format&fit=crop&w=600&q=80',
    tags: ['רטרו', 'אגוז', 'צבעוני'],
    prompt: 'A Mid-Century Modern room with walnut wood sideboard, iconic retro armchairs, geometric patterns, and pops of mustard and teal colors.'
  }
];

export const PACKAGES = [
  {
    id: 'basic',
    name: 'חבילת בסיס',
    price: '₪0',
    period: 'חינם לתמיד',
    features: [
      'עיצוב חדר אחד בחודש',
      '3 סגנונות עיצוב',
      'רשימת קניות בסיסית'
    ],
    buttonText: 'התחל חינם',
    recommended: false
  },
  {
    id: 'pro',
    name: 'Dream Pro',
    price: '₪49',
    period: 'לחודש',
    features: [
      'ללא הגבלת עיצובים',
      'גישה לכל הסגנונות (כולל יוקרה)',
      'כתב כמויות לקבלן (PDF)',
      'חיפוש מוצרים מתקדם (Dupe Hunter)',
      'תמיכה ב-4K'
    ],
    buttonText: 'שדרג ל-Pro',
    recommended: true
  }
];

// Re-export constants needed for types (kept for compatibility)
export const STYLES: StyleOption[] = []; 

export const PROCESSING_STAGES: ProcessingStage[] = [
  { label: 'סורק את גיאומטריית החדר...', duration: 2000 },
  { label: 'מנקה וירטואלית את הריהוט הישן...', duration: 2500 }, // Updated text
  { label: 'מתכנן מחדש את העמדת הריהוט...', duration: 2000 },
  { label: 'מייצר הדמיה פוטוריאליסטית...', duration: 3000 },
  { label: 'מבצע ליטוש סופי...', duration: 2500 },
];

export const MOCK_PRODUCTS: DesignProduct[] = [];