import type { CategoryId, Product } from '../types';
import { burqas } from './burqa';
import { calligraphy } from './calligraphy';
import { bouquets } from './bouquet';

const byCategory: Record<CategoryId, Product[]> = {
  burqa: burqas,
  calligraphy,
  bouquet: bouquets,
};

export const getProducts = (category: CategoryId) => byCategory[category];

export const getProduct = (category: CategoryId, slug: string | undefined) =>
  byCategory[category].find((p) => p.slug === slug);

if (import.meta.env.DEV) {
  const codes = Object.values(byCategory).flat().map((p) => p.code);
  const dupes = codes.filter((c, i) => codes.indexOf(c) !== i);
  if (dupes.length) console.warn('Duplicate product codes:', dupes);
}
