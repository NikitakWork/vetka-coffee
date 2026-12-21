# Vetka Coffee Roasters

Demo shop for a small specialty coffee roaster. The brand, prices, lots and address are fictional, and payment is not connected. A portfolio project: it looks and works like a live shop, but orders are not submitted.

**Live site:** https://vetka-coffee.vercel.app

## Stack

- Next.js 16 (App Router), TypeScript, Tailwind CSS 4
- Catalog in JSON (`data/products.json`, 14 items), no backend
- Cart in `localStorage` (`lib/cart.ts`, `useSyncExternalStore`, synced across tabs)
- Icons: Lucide only
- Fonts: Literata (headings, body) and Golos Text (UI, prices) via `next/font`
- Pages are statically generated; deploys to Vercel with no configuration
- All copy is in English; prices are in US dollars, formatted with `Intl` (`en-US`)

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm run start
```

Deploy: import the repository into Vercel with default settings.

## Pages

| Path | Contents |
|---|---|
| `/` | Headline, "Currently roasting" table, roasting numbers, price transparency |
| `/catalog` | Filters: country, process, flavor, grind. Sorting, per-value counters |
| `/catalog/[slug]` | Weight and grind, flavor scale, origin table, recipe, accordions, similar lots |
| `/cart` | Quantity, removal, delivery (free from $60), total |
| `/about` | Roasting, green coffee sourcing, price breakdown |
| `/delivery` | Roasting and shipping schedule, FAQ with 8 questions |

## Screenshots

Folder [`docs/shots`](docs/shots): 375, 768 and 1440 px for home, catalog, product, about, delivery and cart.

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

Results on a local server are higher than real hosting with a network will give; LCP on Vercel should be re-measured after deploy. `npm run lint`, `tsc --noEmit` and `npm run build` pass. No horizontal overflow at 375, 768 and 1440.

## What was taken from references

Details in [`docs/REFERENCES.md`](docs/REFERENCES.md), design system in [`docs/DESIGN.md`](docs/DESIGN.md). Texts, logos and photos were not copied, only principles.

- **Onyx Coffee Lab**: flavor notes on the catalog card, flavor scale as an axis, filters by coffee attributes, recipe with a pour timeline.
- **Square Mile**: card structure (name, notes, origin, price, one button), filter/espresso switch, "key: value" block.
- **Tim Wendelboe**: product page structure, one sentence on flavor, accordions, harvest date in the specs.
- **Sey**: altitude and variety as numbers, transparent purchase price, roasting and shipping schedule.
- **Blue Bottle, Coffee Collective**: lot labels ("New harvest"), roast level in words, weight in the name. These two sites were reviewed from page text only.

Deliberately absent: modals on load, all-caps with wide tracking, marquees, darkened photos behind text.

## Self-assessment: where it falls short of the references

An honest list after screenshots and checks.

1. **Photos are illustrative, not original.** Four Unsplash frames show cherries, roasting, drying and brewing, but were not shot at Vetka, and the captions on the site say so. There are no real photos of the packaging or the roastery: bags are drawn in SVG. Onyx, Sey and Wendelboe use their own photos, and it shows.
2. **Packaging is uniform.** One silhouette and one label layout across 14 items. At Onyx and Square Mile the packaging is a distinguishing mark of the line.
3. **Checkout is not implemented.** The "Place order" button shows a note that this is a demo. No address form, no per-city calculation, no promo codes.
4. **No search and no "Out of stock" state.** The catalog is static and every lot is always available.
5. **No subscription** (all references have one).

Fixed after the screenshot review: the catalog at 375 px went from 10,981 to 5,298 px tall (two columns instead of one), the home heading went from five lines to four, the "Currently roasting" list columns are aligned, duplicate accessible names on image links in the catalog were removed, and the heading hierarchy was fixed.

## Photos and licenses

All photos are from Unsplash under the [Unsplash License](https://unsplash.com/license): free to use, including commercially; attribution is not required, but is given. Each photo has a caption on the page linking to the author and source. The photo pages and license type ("Free to use", not Unsplash+) were checked in a browser on 17 Dec 2026.

| File | Used on | Author | Source |
|---|---|---|---|
| `public/photos/cherries.jpg` | Home, price block | Sara Hobbs | [photo page](https://unsplash.com/photos/red-coffee-cherries-on-branch-dWUOvA4I6IE) |
| `public/photos/roaster.jpg` | Roasting, roasting section | Ichsan Chairul | [photo page](https://unsplash.com/photos/freshly-roasted-coffee-beans-in-a-roaster-machine-iwcZmTKFo0w) |
| `public/photos/drying.jpg` | Roasting, green coffee section | Trevin Jensen | [photo page](https://unsplash.com/photos/man-raking-coffee-beans-on-drying-mats-s-PiaFydfRU) |
| `public/photos/v60.jpg` | Product page, filter recipe | Faris Ristiansyah | [photo page](https://unsplash.com/photos/coffee-brewing-in-glass-dripper-PUIAoHZzg5Q) |

Files are saved at 1600 px wide and Next.js serves them as AVIF/WebP at the right size. Metadata and captions are in `lib/photos.ts`. The shooting location is known only for frames 1 and 2 (Da Lat, Vietnam; a coffee shop in Makassar, Indonesia), so captions do not state a location, to avoid passing a frame off as a station from the catalog.

## Structure

```
app/            pages (/, catalog, catalog/[slug], cart, about, delivery)
components/     Bag (SVG packaging), TasteScale, Photo, ProductCard, CatalogClient, PurchasePanel, CartView
data/           products.json
public/photos/  Unsplash photos
lib/            catalog.ts (types, prices, recipe), cart.ts (cart in localStorage), photos.ts (photos and authors)
docs/           REFERENCES.md, DESIGN.md, reference and site screenshots
```
