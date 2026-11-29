import type { Product, AddOn, Colour } from '../types';
import nida from '../../assets/images/product-burqa-nida.webp';
import pastel from '../../assets/images/product-showcase-burqa.webp';

// Shared options for burqas (from Figma). Override per product if needed.
const colours: Colour[] = [
  { name: 'Sand', hex: '#C19C7D' },
  { name: 'Mocha', hex: '#AC826E' },
  { name: 'Black', hex: '#140016' },
  { name: 'Plum', hex: '#510A52' },
];
const sizes = ['52', '54', '56', '58', '60'];
const addOns: AddOn[] = [
  { id: 'kafthan', label: 'Kafthan/Semi kafthan/Farasha/ Umbrella', price: 100 },
  { id: 'double-umbrella', label: 'Double Umbrella', price: 200 },
  { id: 'cross-umbrella', label: 'Cross Umbrella', price: 280 },
];
const sizeSurcharge = { fromSize: 60, price: 100, label: 'Sizes 60 and above' };

const base = { category: 'burqa' as const, colours, sizes, addOns, sizeSurcharge };
// PLACEHOLDER photos and prices until the real ones arrive. Every product photo is 4:5 portrait.
const img = (alt: string, first = nida, second = pastel) => [
  { type: 'image' as const, src: first, alt },
  { type: 'image' as const, src: second, alt: `${alt}, another view` },
  { type: 'image' as const, src: first, alt: `${alt}, detail` },
];

export const burqas: Product[] = [
  { ...base, code: 'BK01', slug: 'imported-nida', name: 'Imported Nida', price: 1200, media: img('Imported Nida burqa on a stand') },
  { ...base, code: 'BK02', slug: 'dubai-nida', name: 'Dubai Nida', price: 1450, media: img('Dubai Nida burqa', pastel, nida) },
  { ...base, code: 'BK03', slug: 'korean-nida', name: 'Korean Nida', price: 1350, media: img('Korean Nida burqa') },
  { ...base, code: 'BK04', slug: 'ajwa', name: 'Ajwa', price: 990, media: img('Ajwa burqa', pastel, nida) },
  { ...base, code: 'BK05', slug: 'tick-tock', name: 'Tick Tock', price: 1100, media: img('Tick Tock burqa') },
  { ...base, code: 'BK06', slug: 'organza', name: 'Organza', price: 1650, media: img('Organza burqa', pastel, nida) },
];
