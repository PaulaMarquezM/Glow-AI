import { Product, UserProfile, SkinConcern } from "../types";

export const PRODUCTS_DB: Product[] = [
  {
    id: '1',
    name: 'Cleanser Hydrating',
    brand: 'CeraVe',
    category: 'Limpiador',
    price: 15.99,
    description: 'Limpiador suave con ceramidas e ácido hialurónico',
    ingredients: ['Ceramidas', 'Ácido Hialurónico', 'Glicerina'],
    skinTypes: ['seca', 'normal', 'sensible'],
    concerns: ['deshidratacion'],
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400',
  },
  {
    id: '2',
    name: 'Salicylic Acid Cleanser',
    brand: 'The Ordinary',
    category: 'Limpiador',
    price: 12.50,
    description: 'Limpiador con ácido salicílico 2% para piel grasa',
    ingredients: ['Ácido Salicílico', 'Niacinamida'],
    skinTypes: ['grasa', 'mixta'],
    concerns: ['acne', 'poros-abiertos'],
    rating: 4.3,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400',
  },
  {
    id: '3',
    name: 'Vitamin C Serum',
    brand: 'La Roche-Posay',
    category: 'Serum',
    price: 39.99,
    description: 'Serum antioxidante con Vitamina C pura al 10%',
    ingredients: ['Vitamina C', 'Ácido Ferúlico', 'Vitamina E'],
    skinTypes: ['normal', 'mixta', 'grasa'],
    concerns: ['manchas', 'opacidad'],
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400',
  },
  {
    id: '4',
    name: 'Hyaluronic Acid Serum',
    brand: 'The Ordinary',
    category: 'Serum',
    price: 8.99,
    description: 'Serum hidratante con diferentes pesos moleculares de HA',
    ingredients: ['Ácido Hialurónico', 'Vitamina B5'],
    skinTypes: ['seca', 'normal', 'sensible', 'mixta'],
    concerns: ['deshidratacion', 'arrugas'],
    rating: 4.4,
    image: 'https://images.unsplash.com/photo-1617897903246-719242758050?w=400',
  },
  {
    id: '5',
    name: 'Niacinamide 10% + Zinc 1%',
    brand: 'The Ordinary',
    category: 'Serum',
    price: 6.99,
    description: 'Reduce poros y controla sebo',
    ingredients: ['Niacinamida', 'Zinc'],
    skinTypes: ['grasa', 'mixta'],
    concerns: ['poros-abiertos', 'acne', 'manchas'],
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=400',
  },
  {
    id: '9',
    name: 'Anthelios SPF 50+',
    brand: 'La Roche-Posay',
    category: 'Protector Solar',
    price: 22.99,
    description: 'Protector solar invisible para todo tipo de piel',
    ingredients: ['Mexoryl XL', 'Niacinamida'],
    skinTypes: ['normal', 'mixta', 'grasa', 'seca', 'sensible'],
    concerns: ['manchas', 'arrugas'],
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400',
  },
];

export function getProductsByProfile(profile: Partial<UserProfile>): Product[] {
  return PRODUCTS_DB.filter(product => {
    if (profile.skinType && !product.skinTypes.includes(profile.skinType)) {
      return false;
    }
    
    if (profile.concerns && profile.concerns.length > 0) {
      const hasMatchingConcern = profile.concerns.some((concern: SkinConcern) =>
        product.concerns.includes(concern)
      );
      if (!hasMatchingConcern) return false;
    }
    
    return true;
  });
}