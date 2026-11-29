export type CategoryId = 'burqa' | 'calligraphy' | 'bouquet';

export type Media =
  | { type: 'image'; src: string; alt: string }
  | { type: 'video'; src: string; poster: string; alt: string };

export type Colour = { name: string; hex: string };
export type AddOn = { id: string; label: string; price: number };

export type Product = {
  /** Internal order code, e.g. BK01. Goes at the end of the WhatsApp message. */
  code: string;
  slug: string;
  category: CategoryId;
  name: string;
  /** Sub-group, e.g. a calligraphy style or a burqa type. */
  group?: string;
  description?: string;
  price: number;
  /** First item is the list thumbnail. */
  media: Media[];
  colours?: Colour[];
  sizes?: string[];
  addOns?: AddOn[];
  /** Extra charge applied automatically when the chosen size is >= fromSize (numeric sizes only). */
  sizeSurcharge?: { fromSize: number; price: number; label: string };
  /** Show the free-text note field. Defaults to true. */
  customisable?: boolean;
};

export type PolaroidFormat = 'portrait' | 'square' | 'wide';

export type Category = {
  id: CategoryId;
  codePrefix: string;
  /** Polaroid label and nav label. */
  label: string;
  /** Word used in the "<WORD> Studio" header. */
  studioWord: string;
  /** Back link on the details page. */
  backLabel: string;
  blurb?: string;
  /** Grouping label, e.g. "Style" for calligraphy. */
  groupLabel?: string;
  polaroid: { image: string; format: PolaroidFormat };
};
