# Vetka Coffee Roasters

A demo store for a small specialty coffee roaster. The brand, prices, lots and address are fictional, and payment is not connected. A portfolio project: it looks and behaves like a live store, but no order is sent.

**Live site:** https://vetka-coffee.vercel.app

## Stack

- Next.js 16 (App Router), TypeScript, Tailwind CSS 4
- Catalog in JSON (`data/products.json`, 14 items), no backend
- Cart in `localStorage` (`lib/cart.ts`, `useSyncExternalStore`, synced across tabs)
- Icons: Lucide only
- Fonts: Literata (headings, body text) and Golos Text (interface, prices) via `next/font`
- Pages are statically generated; deploys to Vercel with default settings
- All copy is in English; prices are in US dollars, formatted with `Intl` (`en-US`)

## Running

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm run start
```

Deploy: import the repository into Vercel with default settings.

## Pages

| Path | What is there |
|---|---|
| `/` | Headline, the "Roasting now" table, roasting numbers, price transparency |
| `/catalog` | Filters: country, process, flavor, grind. Sorting, counters for every value |
| `/catalog/[slug]` | Weight and grind, taste scale, origin table, recipe, accordions, similar lots |
| `/cart` | Quantity, removal, shipping (free from $60), total |
| `/about` | Roasting, sourcing, what makes up the price |
| `/delivery` | Roasting and shipping schedule, FAQ with 8 questions |

## Screenshots

Folder [`docs/shots`](docs/shots): 375, 768 and 1440 px for the home page, catalog, product, About, delivery and cart. The screenshots were taken before the English translation, so they may still show the earlier Russian interface.

| 1440 | 375 |
|---|---|
| ![Home](docs/shots/home-1440.png) | ![Catalog](docs/shots/catalog-375.png) |
| ![Product](docs/shots/product-1440.png) | ![Cart](docs/shots/cart-375.png) |

## Checks

Lighthouse (Chrome, production build, local):

| Page | Profile | Performance | Accessibility | Best practices | SEO |
|---|---|---|---|---|---|
| Home | mobile | 100 | 100 | 100 | 100 |
| Home | desktop | 100 | 100 | 100 | 100 |
| Roasting (with photo) | mobile | 100 | 100 | 100 | 100 |
| Product (with photo) | mobile | 100 | 100 | 100 | 100 |
| Catalog | mobile | 100 | 100 | 100 | 100 |

Results on a local server are higher than a real host with a network will give: re-measure LCP on Vercel after deploying. `npm run lint`, `tsc --noEmit` and `npm run build` pass. There is no horizontal overflow at 375, 768 and 1440.

## What was taken from the references

Details in [`docs/REFERENCES.md`](docs/REFERENCES.md), the design system in [`docs/DESIGN.md`](docs/DESIGN.md). Texts, logos and photos were not copied, only principles.

- **Onyx Coffee Lab**: flavor notes in the catalog card, the taste scale as an axis, filters by coffee attributes, a recipe with a pour timeline.
- **Square Mile**: card structure (name, notes, origin, price, one button), the filter/espresso switch, the "key: value" block.
- **Tim Wendelboe**: product page structure, one sentence about flavor, accordions, harvest date in the specifications.
- **Sey**: altitude and variety as numbers, a transparent purchase price, a roasting and shipping schedule.
- **Blue Bottle, Coffee Collective**: lot labels ("New harvest"), roast level as a word, weight in the name. These two sites were reviewed from page text only.

Deliberately absent: modals on load, all-caps with wide tracking, marquees, darkening photos under text.

## Self-assessment: where it is weaker than the references

An honest list after screenshots and review.

1. **The photos are illustrative, not ours.** Four Unsplash shots show cherries, roasting, drying and brewing, but they were not taken at Vetka, and the captions on the site say so. There is no real photo of the packaging or the roastery: the bags are drawn in SVG. Onyx, Sey and Wendelboe use their own photos, and it shows.
2. **The bags are uniform.** One silhouette and one label layout across 14 items. At Onyx and Square Mile the packaging works as a distinguishing mark of the range.
3. **Checkout is not implemented.** The "Place order" button shows a note that this is a demo. There is no address form, no city-based calculation, no promo codes.
4. **No search and no "Out of stock" state.** The catalog is static and every lot is always available.
5. **No subscription** (all the references have one).

What was already fixed after the screenshots: the catalog at 375 px shrank from 10,981 to 5,298 px (two columns instead of one), the home headline went from five lines to four, the columns of the "Roasting now" list were aligned, the duplicate accessible name on image links in the catalog was removed, and the heading hierarchy was corrected.

## Photos and licenses

All photos are from Unsplash under the [Unsplash License](https://unsplash.com/license): free, including commercial projects; credit is not required, but we give it. On every page the photo carries a caption linking to the author and the source. The pages and the license type ("Free to use", not Unsplash+) were checked in a browser on December 17, 2026.

| File | Where it is used | Author | Source |
|---|---|---|---|
| `public/photos/cherries.jpg` | Home, the price block | Sara Hobbs | [photo page](https://unsplash.com/photos/red-coffee-cherries-on-branch-dWUOvA4I6IE) |
| `public/photos/roaster.jpg` | Roasting, the roasting section | Ichsan Chairul | [photo page](https://unsplash.com/photos/freshly-roasted-coffee-beans-in-a-roaster-machine-iwcZmTKFo0w) |
| `public/photos/drying.jpg` | Roasting, the beans section | Trevin Jensen | [photo page](https://unsplash.com/photos/man-raking-coffee-beans-on-drying-mats-s-PiaFydfRU) |
| `public/photos/v60.jpg` | Product page, the filter recipe | Faris Ristiansyah | [photo page](https://unsplash.com/photos/coffee-brewing-in-glass-dripper-PUIAoHZzg5Q) |

Files are saved at 1600 px width, and Next.js serves them as AVIF/WebP at the right size. Metadata and captions live in `lib/photos.ts`. The location is known only for shots 1 and 2 (Da Lat, Vietnam; a coffee shop in Makassar, Indonesia), so the captions do not name a place, to avoid passing a shot off as a station from the catalog.

## Structure

```
app/            pages (/, catalog, catalog/[slug], cart, about, delivery)
components/     Bag (SVG packaging), TasteScale, Photo, ProductCard, CatalogClient, PurchasePanel, CartView
data/           products.json
public/photos/  Unsplash photos
lib/            catalog.ts (types, prices, recipe), cart.ts (cart in localStorage), photos.ts (photos and authors)
docs/           REFERENCES.md, DESIGN.md, reference and site screenshots
```
