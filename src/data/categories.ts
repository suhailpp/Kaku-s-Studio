import type { Category, CategoryId } from './types';
import polaroidBurqa from '../assets/images/burqa-nida.webp';
import polaroidCalligraphy from '../assets/images/polaroid-calligraphy.webp';
import polaroidBouquet from '../assets/images/polaroid-bouquet.webp';

/** Order here = order of tabs. Home polaroid positions are fixed per category in Home. */
export const categories: Category[] = [
  {
    id: 'burqa',
    codePrefix: 'BK',
    label: 'Burqas',
    studioWord: 'Burqas',
    backLabel: 'back to burqas',
    blurb: 'Nida, organza and more, cut and stitched to your size.',
    polaroid: { image: polaroidBurqa, format: 'portrait' },
  },
  {
    id: 'calligraphy',
    codePrefix: 'CL',
    label: 'Calligraphy',
    studioWord: 'Calligraphy',
    backLabel: 'back to calligraphy',
    blurb: 'Hand-lettered Arabic calligraphy, in the style you choose.',
    groupLabel: 'Style',
    polaroid: { image: polaroidCalligraphy, format: 'square' },
  },
  {
    id: 'bouquet',
    codePrefix: 'BQ',
    label: 'Bouquets',
    studioWord: 'Bouquets',
    backLabel: 'back to bouquets',
    blurb: 'Handmade from soft chenille wire. They never wilt.',
    polaroid: { image: polaroidBouquet, format: 'wide' },
  },
];

export const getCategory = (id: string | undefined) =>
  categories.find((c) => c.id === id) as Category | undefined;

export const isCategoryId = (id: string | undefined): id is CategoryId =>
  !!categories.find((c) => c.id === id);
