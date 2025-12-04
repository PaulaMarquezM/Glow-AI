import { NextResponse } from 'next/server';
import { PRODUCTS_DB, getProductsByProfile } from '@/src/lib/skincare-data';
import { SkinType, SkinConcern } from '@/types';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const skinType = searchParams.get('skinType') as SkinType;
  const concerns = searchParams.get('concerns')?.split(',') as SkinConcern[];
  const category = searchParams.get('category');

  let products = PRODUCTS_DB;

  // Filtrar por perfil
  if (skinType || concerns) {
    products = getProductsByProfile({ skinType, concerns });
  }

  // Filtrar por categoría
  if (category) {
    products = products.filter(p => p.category === category);
  }

  // Ordenar por rating
  products.sort((a, b) => b.rating - a.rating);

  return NextResponse.json({ products });
}