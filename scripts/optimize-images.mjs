// Converts the original exports in design/source-images into web-sized WebP files in src/assets/images.
//  - Every image gets a plain web copy (<name>.webp), used by the home polaroids and backgrounds.
//  - Product photos also get a 4:5 portrait copy (product-<name>.webp, 1080×1350), the one ratio used
//    for every product image on the site, so the page never has to crop. Ratio lives in --media-ratio too.
// Run: npm run optimize-images
import sharp from 'sharp';
import { readdir, mkdir } from 'node:fs/promises';
import path from 'node:path';

const SRC = 'design/source-images';
const OUT = 'src/assets/images';
const WIDTH = { 'showcase-bg': 1600, 'burqa-nida': 1300 };
const PRODUCT = { w: 1080, h: 1350 }; // 4:5 portrait
// Where to anchor the portrait crop for each source (sharp position).
const PRODUCT_SOURCES = {
  'burqa-nida': 'centre',
  'showcase-burqa': 'centre',
  'polaroid-calligraphy': 'centre',
  'showcase-calligraphy': 'centre',
  'polaroid-bouquet': 'bottom',
  'showcase-bouquet': 'centre',
};

await mkdir(OUT, { recursive: true });
for (const file of await readdir(SRC)) {
  if (!/\.(png|jpe?g)$/i.test(file)) continue;
  const name = path.parse(file).name;
  const src = path.join(SRC, file);
  const web = await sharp(src).resize({ width: WIDTH[name] ?? 1200, withoutEnlargement: true }).webp({ quality: 82 }).toFile(path.join(OUT, `${name}.webp`));
  console.log(`${name}.webp  ${web.width}x${web.height}  ${(web.size / 1024).toFixed(0)} KB`);
  if (PRODUCT_SOURCES[name]) {
    const p = await sharp(src).resize(PRODUCT.w, PRODUCT.h, { fit: 'cover', position: PRODUCT_SOURCES[name] }).webp({ quality: 80 }).toFile(path.join(OUT, `product-${name}.webp`));
    console.log(`product-${name}.webp  ${p.width}x${p.height}  ${(p.size / 1024).toFixed(0)} KB`);
  }
}
