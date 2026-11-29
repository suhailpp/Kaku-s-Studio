import type { Product, Colour } from '../types';
import tulips from '../../assets/images/product-polaroid-bouquet.webp';
import crimson from '../../assets/images/product-showcase-bouquet.webp';

// PLACEHOLDER products: replace names, prices and photos with the real ones.
const colours: Colour[] = [
  { name: 'Red', hex: '#B11A19' },
  { name: 'Blush', hex: '#F2B5B0' },
  { name: 'White', hex: '#F9F6F8' },
  { name: 'Plum', hex: '#510A52' },
];
const sizes = ['5 stems', '10 stems', '15 stems'];
const base = {
  category: 'bouquet' as const,
  colours,
  sizes,
  description: 'Every stem is shaped by hand from soft chenille wire, so it never wilts.',
};

export const bouquets: Product[] = [
  { ...base, code: 'BQ01', slug: 'red-tulips', name: 'Red Tulips', price: 750,
    media: [{ type: 'image', src: tulips, alt: 'Red chenille-wire tulips in a white vase' }, { type: 'image', src: crimson, alt: 'Close-up of the chenille petals' }] },
  { ...base, code: 'BQ02', slug: 'crimson-bunch', name: 'Crimson Bunch', price: 1200,
    media: [{ type: 'image', src: crimson, alt: 'A full bunch of crimson chenille-wire flowers' }, { type: 'image', src: tulips, alt: 'Close-up of the chenille petals' }] },
  { ...base, code: 'BQ03', slug: 'single-stem', name: 'Single Stem', price: 180, sizes: undefined,
    media: [{ type: 'image', src: tulips, alt: 'A single chenille-wire tulip' }, { type: 'image', src: crimson, alt: 'Close-up of the chenille petals' }] },
];
