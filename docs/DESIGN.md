# DESIGN: Vetka Coffee Roasters (fictional brand)

Assumptions: the site is in Russian, prices are in rubles (₽), the roastery is in Saint Petersburg (fictional), and delivery goes through courier services across Russia. UI strings below are given in English; the site itself is in Russian.

Name: Vetka is Russian for "branch", here a coffee branch with cherries. Short, and it reads in both Latin and Cyrillic.

## Idea

The page reads like a label or a cupping card: rules, key-value pairs, numbers on the right. One memorable element: **the taste scale** on the product page and in the card (an axis from "bright" to "deep" with a marker). Everything else stays quiet.

The home page is not "hero + 3 cards + reviews". Order: a large phrase and a photo of cherries, then a "Currently roasting" table (lots with roast date and price), then a roasting block with numbers, then the shipping schedule and a link to the FAQ.

## Palette (contrast calculated)

| Token | Hex | Role | Contrast |
|---|---|---|---|
| Paper | #ECEAE4 | page background | text 13.4:1 |
| Wrapper | #F7F6F2 | cards, fields | text 14.9:1 |
| Espresso | #2B1E18 | main text, footer | |
| Ash | #6B6258 | secondary text | 5.0:1 on Paper |
| Cherry | #9B2D30 | "Add to cart" button, accent | 6.2:1 on Paper, white on it 6.9:1 |
| Cherry dark | #7E2226 | hover/pressed | 9.1:1 |
| Ochre | #74540C | "sweet" notes, labels | 5.8:1 |
| Green | #4F5F3F | "tea, herbs" notes, availability | 5.7:1 |
| Cocoa | #6B4A35 | "chocolate, nut" notes | 6.6:1 |
| Line | #7D776C | borders of fields and controls | 3.7:1 (needs 3:1 or more) |
| Soft line | #C9C5BB | decorative dividers | decoration only |

No violet-blue gradients, glows or glass. The beige-and-terracotta template is avoided: the cherry is cold and dark, and the background is a warm grey.

## Fonts (both with Cyrillic, via next/font, self-hosted)

- **Literata**: headings and long text. A serif with an optical size axis: contrasty at large sizes, sturdy at small ones. Gives a printed seriousness.
- **Golos Text**: interface, prices, specs, filters. A grotesque designed for screens that reads well small. Tabular figures were checked in the browser and work.

Inter is not used.

## Type scale (1.25, fluid via clamp)

12.8 / 14 / 16 (base) / 20 / 25 / 31 / 39 / 49 / 61 px.
- Headings: Literata, 500-600, line height 1.1-1.2, no all caps.
- Body: Literata 17-18 px, line height 1.6, width up to 68 characters.
- Interface: Golos Text 14-16 px, 400/500.
- Prices and weights: Golos Text, tabular figures.
- No capital letters for labels and no wide tracking; captions are written as ordinary sentences in lower case.

## Spacing and grid

4 px base: 4, 8, 12, 16, 24, 32, 48, 64, 96. Container 1280 px, side padding 16 (mobile) / 32 (desktop). Catalog: 2 columns up to 1024, 3 columns from 1024 to 1279, 4 columns from 1280. Product: 7/5 columns on desktop, one column on mobile.

## Radius and borders

Images and cards 0, buttons and fields 2 px, filter chips fully rounded. Borders are 1 px in the "Line" color. No shadows; depth comes from the "Wrapper" background.

## Components

- **Catalog card:** the bag on a backing, the name (Literata 20), a line such as "Ethiopia, washed", three notes with a colored category dot, a mini scale, the price "from 790 ₽ for 250 g", an "Add to cart" button.
- **Taste scale:** a line with a marker, end labels "bright" and "deep", a text duplicate for screen readers.
- **Weight and grind picker:** radio segments (250 g / 1 kg; whole bean, pour-over cone, AeroPress, espresso, moka, French press); the price on the button updates.
- **Filters:** a side column on desktop, a bottom sheet on mobile. Country, process, profile, grind, result count.
- **Origin table:** key on the left, value on the right, lines between rows (country, region, altitude, variety, process, harvest date, green price per kg).
- **Recipe:** grams, water, temperature, grind, a timeline of pours.
- **Accordion:** Literata headings, native `details`.
- **Cart:** a side panel and a page, quantity, weight, grind, total, free-delivery threshold.
- **Buttons:** primary filled cherry; secondary outlined. Focus: a double ring, 2 px Espresso plus 2 px Wrapper.
- **Icons:** Lucide only, 1.5 px stroke. No emoji.

## Copy tone

Facts instead of adjectives: country, altitude, process, date, grams. Active voice, short sentences. Buttons name the action: "Add to cart", "Checkout". Errors say what happened and what to do. Example: "Roasted Tuesday, shipped Wednesday. The bag arrives 2-4 days after roasting."

## Photos

Unsplash or Pexels with the author named in the README and in the caption on the About page. Bags are drawn in SVG (one style, no third-party brands). If there is no suitable photo, a neat placeholder is used.

## Motion

One scene: the taste scale animates once on appearance. Everything else responds to user action only. `prefers-reduced-motion` turns it off.
