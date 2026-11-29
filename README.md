# Kaku's Studio

Catalog site for handmade burqas, calligraphy and wire bouquets. Orders go through WhatsApp.

- Spec and rules: [BRIEF.md](BRIEF.md)
- Build checklist and copy: [CHECKLIST.md](CHECKLIST.md)

## Run

```sh
export PATH="$HOME/.local/node/bin:$PATH"   # Node is installed in ~/.local/node
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
```

## Everyday edits

| Change | File |
|---|---|
| WhatsApp number, all wording | `src/config/site.ts` |
| Add/edit a product | `src/data/products/<category>.ts` |
| Category names, blurbs, polaroid photo | `src/data/categories.ts` |
| Colours, fonts, radii | `src/styles/tokens.css` |
| New photos | Drop originals in `design/source-images/`, run `npm run optimize-images`, import the `.webp` from `src/assets/images/` |

Video: add `{ type: 'video', src, poster, alt }` to a product's `media`. It autoplays muted in the list.

## Hosting

Static SPA. `public/_redirects` (Netlify) and `vercel.json` (Vercel) send every route to `index.html`.
