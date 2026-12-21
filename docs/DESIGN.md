# DESIGN: Vetka Coffee Roasters (fictional brand)

Assumptions to confirm: the site is in English, prices are in US dollars, the roastery is in a fictional city (Brookhaven), and delivery is by courier and postal services across the US.

Name: Vetka (Russian for "branch": a coffee-tree branch with cherries). Short, and readable in Latin script.

## Idea
The page reads like a label and a cupping card: rules, key-value pairs, numbers on the right. One memorable place: the **taste scale** on the product and in the card (a "bright to deep" axis with a marker). Everything else is quiet.

The home page is not "hero + 3 cards + testimonials". The order: a large phrase and a photo of cherries, then the "Roasting now" table (lots with a roast date and price), then a roasting block with numbers, then the shipping schedule and a link to the FAQ.

## Palette (contrast checked by calculation)

| Token | Hex | Role | Contrast |
|---|---|---|---|
| Paper | #ECEAE4 | page background | text 13.4:1 |
| Wrapper | #F7F6F2 | cards, fields | text 14.9:1 |
| Espresso | #2B1E18 | main text, footer | |
| Ash | #6B6258 | secondary text | 5.0:1 on paper |
| Cherry | #9B2D30 | "Add to cart" button, accent | 6.2:1 on paper, white on it 6.9:1 |
| Dark cherry | #7E2226 | hover/pressed | 9.1:1 |
| Ochre | #74540C | "sweet" notes, labels | 5.8:1 |
| Moss | #4F5F3F | "tea, herbs" notes, availability | 5.7:1 |
| Cocoa | #6B4A35 | "chocolate, nut" notes | 6.6:1 |
| Line | #7D776C | borders of fields and controls | 3.7:1 (must be at least 3:1) |
| Soft line | #C9C5BB | decorative dividers | decoration only |

There are no purple-blue gradients, glows or glass. We avoid the beige-terracotta template: the cherry is cold and dark, the background is warm gray.

## Fonts (self-hosted via next/font)
- **Literata**: headings and long text. A serif with an optical axis: large sizes are contrasty, small ones sturdy. Gives a "printed" seriousness.
- **Golos Text**: interface, prices, specifications, filters. A grotesque made for screens, readable at small sizes. Tabular figures were checked in the browser: they work.

Inter is not used.

## Type scale (1.25, fluid via clamp)
12.8 / 14 / 16 (base) / 20 / 25 / 31 / 39 / 49 / 61 px.
- Headings: Literata, 500-600, line height 1.1-1.2, no all-caps.
- Text: Literata 17-18 px, line height 1.6, width up to 68 characters.
- Interface: Golos Text 14-16 px, 400/500.
- Prices and weights: Golos Text, tabular figures.
- Capital letters and wide tracking are not used; labels are in plain sentence case.

## Spacing and grid
4 px base: 4, 8, 12, 16, 24, 32, 48, 64, 96. Container 1280 px, margins 16 (mobile) / 32 (desktop). Catalog: 2 columns up to 1024, 3 columns 1024-1279, 4 columns from 1280. Product: 7/5 columns on desktop, one column on mobile.

## Radii and borders
Images and cards 0, buttons and fields 2 px, filter chips fully rounded. Borders 1 px in the "Line" color. No shadows; depth comes from the "Wrapper" background.

## Components
- **Catalog card**: the bag on a backing, the name (Literata 20), a line like "Ethiopia, washed", three notes with a colored category dot, a mini scale, the price "from $14 per 250 g", an "Add to cart" button.
- **Taste scale**: a line with a marker, end labels "bright" and "deep", a text duplicate for screen readers.
- **Weight and grind choice**: radio segments (250 g / 1 kg; whole bean, pour-over, AeroPress, espresso, moka pot, French press), the price in the button updates.
- **Filters**: a side column (desktop), a bottom sheet (mobile). Country, process, profile, grind, a result counter.
- **Origin table**: key on the left, value on the right, lines between rows (country, region, altitude, variety, process, harvest date, green price per kg).
- **Recipe**: grams, water, temperature, grind, pour timeline.
- **Accordion**: Literata headings, native `details`.
- **Cart**: a side panel and a page, quantity, weight, grind, total, free shipping threshold.
- **Buttons**: the primary one is filled cherry; the secondary one is outlined. Focus: a double ring of 2 px Espresso + 2 px Wrapper.
- **Icons**: Lucide only, 1.5 px stroke. No emoji.

## Tone of text
Facts instead of epithets: country, altitude, process, date, grams. Active voice, short sentences. Buttons name the action: "Add to cart", "Place order". Errors say what happened and what to do. Example: "Roasted on Tuesday, shipped on Wednesday. The bag arrives 2-4 days after roasting".

## Photos
Unsplash/Pexels with the author credited in the README and in the caption on the About page. We draw the bags ourselves in SVG (one style, no foreign brands). If there is no suitable photo, a neat placeholder panel.

## Motion
One scene: the taste scale animates once on appearance. Everything else only on user action. `prefers-reduced-motion` turns it off.
