# Kaku Studio — Project Brief & Rules

The source of truth for what we're building. Update this file whenever a decision changes.
The earlier Kaku perfume site (old `kaku` repo) is **not** a reference; ignore it.

---

## 1. What this is

- A **catalog website** for a small handmade-gifts business, run by the owner's sister.
- She acts as an **aggregator/advisor**. Each category is made by a different maker, and shipping is handled by the makers, not by her.
- **No cart, no payment, no accounts.** Every order goes through **WhatsApp**.
- Main uses:
  - Customers browse, pick options and send a pre-filled WhatsApp order.
  - The owner shares the site (or a single product link) as a catalog when someone asks.
  - It keeps all products in one place so they're easy to track.

## 2. Categories

| Category | Code prefix | Notes |
|---|---|---|
| **Burqa** | `BK` | Multiple types. Each product can have **several images and videos**. |
| **Calligraphy** | `CL` | Listed by **calligraphy style**: each style is a set/sub-group. |
| **Bouquets** | `BQ` | Handmade from **wired soft elements** (pipe-cleaner/chenille-style flowers), not fresh flowers. Copy and imagery should make that clear. |

Product codes run `BK01`, `BK02`, … per category. The prefixes are working names; confirm `BQ`/`CL`.

## 3. Pages & flow

1. **Home**: simple. "Kaku Studio" wordmark, the looping illustration (sun and mountains), and three entry points: Burqa · Calligraphy · Bouquets.
2. **Category list** (inside the studio):
   - Products in an **asymmetric / staggered layout**, not a uniform grid.
   - If a product has a video, it **autoplays** (muted, inline, looping) in the list.
   - Users can **switch category** from here without going back home.
3. **Product detail**:
   - Media gallery (images and videos, swipeable on mobile).
   - Options: **colour**, **size**, and a free-text **extra customisation** field (all optional per product).
   - **Order on WhatsApp** button (primary).
   - **Share** button (Web Share API on mobile, copy-link fallback on desktop).
   - Each product has its own URL so it can be shared directly.

## 4. WhatsApp order message

Clicking Order opens `wa.me/<owner number>?text=…` with a clean, ordered message, for example:

```
Hi Kaku Studio! I'd like to order:

Item: Classic Abaya
Category: Burqa
Colour: Black
Size: M
Customisation: Add initials "S.A." on the sleeve
Link: https://…/burqa/classic-abaya

#BK01
```

Rules:
- The product code **doesn't need to be prominent in the UI** (showing it small is fine), but it **must** be in the message.
- Put the code on **its own line at the end**, as a hashtag, so the owner can search WhatsApp by code.
- Skip lines for options the user didn't choose or that the product doesn't have.
- Fields always appear in the same order: Item → Category → Colour → Size → Customisation → Link → Code.

## 5. Motion & transitions

The overall feel is subtle, smooth and never in the way. Respect `prefers-reduced-motion`.

- **Page load**: a nice intro animation on first open.
- **Illustration**: the sun and mountains (and other elements in the artwork) move in a **gentle continuous loop**.
- **Wordmark choreography** (the signature interaction):
  - **Home → List**: "Kaku" fades out, "Studio" moves **up**, and the category name (e.g. "Burqa") comes in beneath/beside it.
  - **List → Detail**: "Studio" slides **left**, the category name moves **right** and **morphs into "Details"** (or the product name).
  - Text changes use a **pixelation or blur typography** effect (letters resolve from blurred or pixelated to sharp).
  - Reverse the motion when going back.
- List items enter with a light stagger; hover states stay subtle.

## 6. Design rules

- **Icons**: [Phosphor Icons](https://phosphoricons.com) only (`@phosphor-icons/react`), with weights matched to Figma per icon.
- **Fonts**: Google Fonts only. Families to be taken from Figma.
- **Figma is the visual source of truth.** Pull exact assets, colours, spacing and type from it.
- There's room to improve the UX beyond the Figma file. Suggest improvements rather than silently changing the design.

## 7. Responsive & performance

- **Mobile matters as much as desktop.** Expect most visitors from WhatsApp links on phones.
- Smooth on mid-range phones: animate `transform`/`opacity`/`filter` only, and lazy-load media.
- Videos: compressed MP4/WebM with a poster image, `muted playsinline autoplay loop`, and paused when off-screen.
- Good link previews (Open Graph image, title, description) so shared links look right in WhatsApp.

## 8. Content model (per product)

```
code          BK01                 (required, unique)
category      burqa | calligraphy | bouquet
name          Classic Abaya
style         (calligraphy only, e.g. Thuluth, Diwani)
type          (burqa only, e.g. Abaya, Niqab set)
media         [images…, videos…]   first item = list thumbnail
colours       [Black, Navy, …]     optional
sizes         [S, M, L, …]         optional
customisable  true/false           shows the extra-customisation field
description   short text
price         optional; show only if the owner wants it
```

Products should be easy to add or edit, e.g. one data file per category, with no code changes needed to add a product.

Add-ons (from Figma): `addOns: [{ label, price }]` shown as priced checkboxes, plus `sizeSurcharge: { fromSize: 60, price: 100 }` applied automatically.

## 9. Decisions (settled by Figma, 2026-11-29)

- Wordmark is **KAKU'S Studio**.
- **Prices are shown**: base price on cards, live total on details.
- Stack: **Vite + React + TypeScript**, CSS Modules, `motion`, `react-router`. See [CHECKLIST.md](CHECKLIST.md).
- Fonts: Figma's Snell Roundhand and ABC Ginto aren't on Google Fonts, so they're replaced by **Pinyon Script** and **Nata Sans**.
- Icons: Phosphor, with the weight matched per icon to Figma (Info = fill, others regular).
- Mobile layout isn't in Figma, so it's designed in code (see CHECKLIST §9).

## 10. Open questions

- [x] Owner's WhatsApp number: +91 76192 43662 (`src/config/site.ts`).
- [ ] Final code prefixes for Bouquets and Calligraphy (`BQ`, `CL`?).
- [ ] Spelling: Burqa or Burkha?
- [ ] Real product photos, videos and prices for Calligraphy and Bouquets (placeholders for now).
- [ ] Contact and Shipping footer links: where should they go?
- [ ] Hosting/domain. Once known, make `og:image` an absolute URL (WhatsApp ignores relative ones). Per-product link previews need prerendering (phase 2).
