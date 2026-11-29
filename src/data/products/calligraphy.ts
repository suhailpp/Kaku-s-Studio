import type { Product, Colour } from '../types';
import kiswah from '../../assets/images/product-polaroid-calligraphy.webp';
import bismillah from '../../assets/images/product-showcase-calligraphy.webp';

// PLACEHOLDER products: replace names, prices and photos with the real ones.
const colours: Colour[] = [
  { name: 'Gold on black', hex: '#140016' },
  { name: 'Black on white', hex: '#F9F6F8' },
  { name: 'Gold on maroon', hex: '#B11A19' },
];
const sizes = ['A5', 'A4', 'A3'];

const base = { category: 'calligraphy' as const, colours, sizes };

export const calligraphy: Product[] = [
  { ...base, code: 'CL01', slug: 'kiswah-panel', name: 'Kiswah Panel', group: 'Thuluth', price: 1800,
    media: [{ type: 'image', src: kiswah, alt: 'Gold Thuluth calligraphy on a black panel, inspired by the Kiswah' }, { type: 'image', src: bismillah, alt: 'Another piece in this style' }] },
  { ...base, code: 'CL02', slug: 'bismillah-card', name: 'Bismillah Card', group: 'Diwani', price: 650,
    media: [{ type: 'image', src: bismillah, alt: 'Black Bismillah calligraphy on a white card' }, { type: 'image', src: kiswah, alt: 'Another piece in this style' }] },
  { ...base, code: 'CL03', slug: 'name-in-kufic', name: 'Your Name in Kufic', group: 'Kufic', price: 900,
    media: [{ type: 'image', src: kiswah, alt: 'Kufic name calligraphy' }, { type: 'image', src: bismillah, alt: 'Another piece in this style' }] },
  { ...base, code: 'CL04', slug: 'ayat-frame', name: 'Ayat Frame', group: 'Naskh', price: 1400,
    media: [{ type: 'image', src: bismillah, alt: 'Framed Naskh calligraphy' }, { type: 'image', src: kiswah, alt: 'Another piece in this style' }] },
];
