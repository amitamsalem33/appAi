export interface StyleOption {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  tags: string[];
  prompt: string; // Added prompt field for inspiration auto-fill
}

export interface ProductAlternative {
  retailer: string;
  price: number;
  name: string;
  type: 'Budget' | 'Standard' | 'Luxury';
  query: string;
}

export interface DesignProduct {
  id: string;
  name: string;
  category: 'Furniture' | 'Lighting' | 'Decor' | 'Textile';
  bestMatch: ProductAlternative;
  alternatives: ProductAlternative[];
}

export interface RenovationMaterial {
  item: string; // e.g., "Wall Paint", "Flooring"
  description: string; // e.g., "Supercryl White"
  quantity: string; // e.g., "5 Liters"
  estimatedCost: number;
}

export enum AppStep {
  ONBOARDING = 'ONBOARDING',
  CAPTURE = 'CAPTURE',
  PROCESSING = 'PROCESSING',
  STUDIO = 'STUDIO',
  MARKETPLACE = 'MARKETPLACE',
  INSPIRATION = 'INSPIRATION', // New Step
  PACKAGES = 'PACKAGES'        // New Step
}

export interface ProcessingStage {
  label: string;
  duration: number; // in ms
}

export type UserPlan = 'basic' | 'pro';

export interface AppState {
  step: AppStep;
  customPrompt: string;
  uploadedImage: string | null;
  generatedImage: string | null;
  detectedProducts: DesignProduct[];
  renovationMaterials: RenovationMaterial[];
  budget: number;
  userPlan: UserPlan; // Track active plan
}