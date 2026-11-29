# Build Checklist

Every item has to pass before a screen counts as done. Source of design truth: Figma file `9NJhhFg5znFuV0BrXYij3b`, node `12:67969` ("Design").
Spec and rules: [BRIEF.md](BRIEF.md).

| Figma frame | Node | Route |
|---|---|---|
| Home (Section 1 + 2) | `12:67970` | `/` |
| Studio list (Burqas shown) | `12:69309` | `/:category` |
| Details | `12:70023` | `/:category/:slug` |

---

## 1. Stack & structure
- [x] Vite + React + TypeScript. No Tailwind. CSS Modules + one `tokens.css`.
- [x] `react-router` for routes; `motion` for transitions, shared-layout wordmark and drag.
- [x] Folder layout:
  ```
  src/
    assets/      images/, svg/: every Figma export lives here
    components/  one folder per component (Component.tsx + Component.module.css)
    pages/       Home, Studio, Details (compose components, minimal own markup)
    data/        products per category (burqa.ts, calligraphy.ts, bouquet.ts) + categories.ts
    lib/         whatsapp.ts (message builder), share.ts, price.ts
    config/      site.ts: WhatsApp number, brand strings, shipping note
    styles/      tokens.css, global.css
  ```
- [x] Adding a product = editing a data file only, with no component changes.

## 2. Design tokens (from Figma)
| Token | Value | Used for |
|---|---|---|
| `--red` | `#B11A19` | Wordmark, labels, selected ring, checkbox, footer art |
| `--sun` | `#FF9C75` | Hero base, sun, marquee star |
| `--hero-veil` | `#CA7866` @ 40%, 6px blur | Hero overlay (makes the coral `#EA8E6F`) |
| `--paper` | sampled from Figma | Page background (studio/details/footer) |
| `--ink` | `#000` | Product names, prices |
| `--muted` | `#646464` | Back link, footer links, marquee |
| `--whatsapp` | `#00C16A` | WhatsApp buttons |
| `--panel` | `#EAEAE1` | Add-ons panel header/border |
| `--panel-label` | `#305369` | "Add-ons" label |
| Radius | pill `99px`, circle `32px`, panel `16px`, thumb `4px` | |
| Shadow | `0 0 12px rgba(0,0,0,.1)` | Polaroid frames |

**Media ratio:** every product photo/video is 4:5 portrait: `--media-ratio` in `tokens.css`, and the image script crops sources to 1080×1350.

## 3. Fonts (Google Fonts only)
| Figma font | On Google Fonts? | Used |
|---|---|---|
| Averia Serif Libre | ✅ | "KAKU'S", footer "KAKU" |
| Sansation | ✅ | Polaroid labels, "BURQAS"/"DETAILS", back link |
| Nata Sans (400/500/600/700) | ✅ | All body/UI text |
| Snell Roundhand | ❌ Apple system font | **Substitute: Pinyon Script** ("Studio", marquee) |
| ABC Ginto | ❌ commercial | **Substitute: Nata Sans** (add-ons header) |

## 4. Assets (`src/assets`)
- [x] `svg/banner.svg`: purple/red border (1979×202). Top of every page, shown from y = −110.
- [x] `svg/footer-landscape.svg`: sun and hills line art. Inlined as a component so it can animate.
- [x] Hero sun and 7 bricks: rebuilt from the exact Figma path coordinates, as separate shapes so the sun can move.
- [x] `svg/star.svg`: marquee separator.
- [x] Images converted to WebP (originals are 0.4–5 MB PNGs). One burqa photo (the four Figma burqa images are identical).
- [x] Icons from `@phosphor-icons/react`, weights matched to Figma:
  `Info` (fill), `WhatsappLogo` (fill), `CaretRight` (regular, on a 40% white circle), `ArrowBendUpLeft` (regular), `Check` (bold), `ShareNetwork` (regular, new).
- [x] No temporary Figma URLs anywhere in code.

## 5. Components
| Component | Where | Notes |
|---|---|---|
| `Banner` | all pages | Patterned top border |
| `Wordmark` | all pages, **persistent in layout** | Animates between `KAKU'S Studio` → `BURQAS Studio` → `Studio DETAILS` |
| `HeroScene` | Home | Coral, looping sun and bricks |
| `Polaroid` | Home | 3 formats (600 / Spectra / Instax Wide), tilt, label, **draggable on desktop**, click to open |
| `InfoNote` | Home, Details | Phosphor Info + text, colour variants |
| `WhatsAppButton` | Home, Details | Green pill; label prop |
| `Showcase` | Home | Blurred background + 3 live slots (one per category) that rotate through the catalogue using `ProductCard` |
| `Marquee` | Home | Infinite script ticker (40px) with a star that rolls anticlockwise |
| `Footer` | all pages | KAKU · landscape art · Contact / Shipping |
| `BackLink` | Studio, Details | White circle + ArrowBendUpLeft + label |
| `Tabs` | Studio | Floating bottom bar to switch category; also calligraphy style filter |
| `ProductCard` | Studio, Home | 4:5 media; chevron on hover flips photos/videos in place; click opens details |
| `Media` | Card, Details | Image or autoplay muted inline video, pauses off-screen |
| `Gallery` | Details | Vertical thumbs (desktop) / swipe and dots (mobile) |
| `ColourSwatches` | Details | 40px circles, selected ring |
| `SizePicker` | Details | 64px circles, selected = red ring with 4px gap |
| `AddOns` | Details | Priced checkboxes and automatic size surcharge |
| `NoteField` | Details | Free-text customisation (new, styled like AddOns) |
| `PriceTotal` | Details | Live total |
| `ShareButton` | Details | Web Share API, copy-link fallback and toast |

## 6. Screens
**Home**
- [x] Coral hero (Section 1) is exactly one viewport tall; the Figma 1902×1350 composition scales to fit and is centred.
- [x] Wordmark centred over the sun.
- [x] Three polaroids at Figma positions and tilts (−4.22°, 1.9°, 2.78°).
- [x] Info note bottom-left; "orders on WhatsApp" bottom-right.
- [x] Showcase, marquee, footer.
- [x] Polaroids: click opens the category. Desktop drag; a drag is never treated as a click. Touch doesn't drag, so scrolling isn't hijacked.

**Studio list**
- [x] Back link and wordmark row at the top.
- [x] Three columns of 422px cards, offset vertically (asymmetric), matching the Figma y-positions.
- [x] Price pill overlaps the image bottom edge; caret on the image.
- [ ] Video items autoplay (muted, inline, loop, paused off-screen). *Built, but untested: no video clip exists yet.*
- [x] Category tabs to switch category.

**Details**
- [x] Thumbs column, main image 632×865, info column 571px.
- [x] Name (64px), swatches, sizes, add-ons panel, shipping note.
- [x] Total and WhatsApp button aligned to the bottom of the image.
- [x] Share button and note field added in the same visual language.

## 7. Ordering logic
- [x] Total = base + checked add-ons + size surcharge (sizes ≥ 60: +₹100).
- [x] WhatsApp message, in this field order with empty lines skipped:
  Item → Category → Colour → Size → Add-ons → Note → Total → Link → `#CODE`.
- [x] `wa.me/<number>?text=` with correct URL encoding. Number lives in `config/site.ts`.
- [x] Code is shown small on the details page; always the last line of the message.

## 8. Motion
- [x] Page load: banner drops in, wordmark blur-resolves, polaroids settle in with a stagger.
- [x] Hero sun rises and falls slowly in a loop. Footer landscape: sun bobs, hills draw in.
- [x] Home → Studio: "KAKU'S" blurs/pixelates out, "Studio" moves to the header, the category word resolves in.
- [x] Studio → Details: "Studio" slides left, the category word moves right and resolves into "DETAILS".
- [x] Back reverses the motion.
- [x] Cards stagger in; hover lifts slightly.
- [x] Only `transform`/`opacity`/`filter` animated. `prefers-reduced-motion` turns loops off and makes transitions instant. *(Checked in a headless browser, not on a real phone.)*

## 9. Responsive (Figma has desktop frames only, so the mobile layout is mine; review it)
| Width | Home | Studio | Details |
|---|---|---|---|
| ≥1200 | Figma layout, scaled to width | 3 staggered columns | 3-column layout |
| 768–1199 | Polaroids scaled down | 2 staggered columns | Image left, info right; thumbs become a row |
| <768 + portrait tablets | All three categories in the first screen: small sun centred behind the wordmark, two polaroids side by side, bouquet below | 2 columns, right column offset down | Swipe gallery, then options; **sticky bottom bar** with total and WhatsApp |
- [x] Tap targets ≥ 44px (swatches 44, sizes 48–64, back 44). No horizontal scroll at 360, 390, 820, 1024, 1440 or 1902px (measured).

## 10. Quality
- [x] Side-by-side screenshots at 1902px against Figma for all 3 screens; fix differences.
- [x] Screenshots at 390px for all 3 screens.
- [x] Keyboard: tab order verified on Details (back → photos → colour → size → add-ons → note → share → order). Visible focus uses a red outline; not reviewed visually on every control.
- [ ] Test on a real iPhone and Android (Safari blur and filter performance, share sheet, WhatsApp hand-off).
- [x] Alt text on product images; ARIA labels on icon buttons.
- [x] Site-wide Open Graph preview.
- [ ] Per-product link previews (needs prerendering, phase 2).
- [x] `npm run build` passes with no type errors.

---

## Copy pass
Figma text was a placeholder. Proposed wording (edit `config/site.ts` and `data/` to change):

| Where | Figma | New |
|---|---|---|
| Polaroid labels | Burkha's · Calligraphic's · Bouquet's | **Burqas · Calligraphy · Bouquets** |
| Home info note | Orders could take 5+ days on respective items as it is custom made according to the preferences | **Every piece is handmade to order, so please allow 5–7 days.** |
| Home WhatsApp line | All the orders are taken on [WhatsApp] | **We take every order on [WhatsApp]** |
| Marquee | This studio is done to help our sisters from there's close one's. So please do support them | **Made by hand, by women close to us. Thank you for supporting them.** |
| Studio header | BURKHAS Studio | **BURQAS Studio** · CALLIGRAPHY Studio · BOUQUETS Studio |
| Back link (list) | go back | **back home** |
| Back link (details) | go back to burkhas | **back to burqas** |
| Add-ons header | Customisable | **Add-ons** |
| Size surcharge | Size 60 and above extra | **Sizes 60 and above · +₹100** (applied automatically) |
| Shipping note | Free shipping acroos India, except UP & JK | **Free shipping across India, except UP and J&K.** |
| Order button | Finalise the order | **Order on WhatsApp** |
| Note field (new) | — | **Anything else? Tell us your idea: initials, a colour, a date.** |
| Bouquet blurb (new) | — | **Handmade from soft chenille wire. They never wilt.** |

Spelling: I use **Burqa**. If you prefer Burkha (common in India), it's a one-line change in `data/categories.ts`.
