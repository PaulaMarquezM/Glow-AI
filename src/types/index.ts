export type SkinType = 'grasa' | 'seca' | 'mixta' | 'normal' | 'sensible';

export type SkinConcern = 
  | 'acne'
  | 'manchas'
  | 'arrugas'
  | 'poros-abiertos'
  | 'deshidratacion'
  | 'rojeces'
  | 'opacidad';

export interface UserProfile {
  skinType: SkinType;
  concerns: SkinConcern[];
  age: number;
  budget: 'bajo' | 'medio' | 'alto';
  currentProducts: string[];
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  description: string;
  ingredients: string[];
  skinTypes: SkinType[];
  concerns: SkinConcern[];
  rating: number;
  image: string;
  url?: string;
}

export interface SkincareRoutine {
  morning: Product[];
  night: Product[];
}