# REFERENCES

Six live roaster sites were studied. Texts, logos and photos are not copied; only principles are taken.

**How it was gathered.** Playwright screenshots and computed styles (fonts, background) for Sey, Onyx, Tim Wendelboe and Square Mile (`docs/reference-screenshots/`). For Blue Bottle and Coffee Collective only the extracted page text was used (not viewed visually, so conclusions about them are limited to structure and presentation). Checked on December 16, 2026.

**What is missing.** "Rocket Coffee" from the list was not studied: no single live brand of that name could be found, and I did not want to guess. If a specific site was meant, send a link.

---

## 1. Onyx Coffee Lab (onyxcoffeelab.com)

Fonts (measured): Montserrat for the interface, handwritten/gothic Bajern and Kapra for headings, white background.

**Taking**
- **The flavor line in the catalog card**: 4-5 notes separated by a divider, plus the roast level in one line under the price. The buying decision is made without opening the product.
- **The "Traditional - Modern" scale** on the product: flavor as a position on an axis, not just a list of words. The basis of our taste profile.
- **Filters by real coffee attributes**: roast level, origin, process, variety, caffeine. For us: country, process, profile, grind.
- **The brewing recipe on the card**: grams, water and temperature, grind in microns, a pour timeline (0:00 bloom 50 g, 0:30 ...). The best example of a "recipe you can repeat".
- **A block of origin numbers**: altitude (masl), variety, process, drying method.

**Not taking**
- The gothic/handwritten type brand and the skull mascot: they grow out of their story and are foreign to us.
- The news marquee in the header and the chat widget: noise, and it breaks accessibility.
- The endlessly long card (story, cost, roast profile graph): too much for a portfolio store. We take the idea and compress it.
- Capital letters in all small captions: harder to read and looks like a template.

## 2. Square Mile (shop.squaremilecoffee.com)

Fonts: Basis Grotesque (text), Univers Pro Black (headings, all-caps). White background.

**Taking**
- **Card structure**: name, type (Espresso / Filter / Decaf), 3 notes, countries, price, "Add 350g". Everything needed and nothing extra.
- **A quick filter switch** Show All / Espresso / Filter / Decaf in one line above the grid: the first and most frequent slice of the catalog.
- **A frame in the bag color** around the card: color carries the identity of the range.
- **A Coffee information block**: roast level, country, process, variety, producer, as a "key: value" column.
- **Price and weight in the button**: the action and the quantity in one element.

**Not taking**
- Pop-up modals on load (in the screenshot a loyalty window covers the catalog): directly harms conversion and accessibility.
- All-caps headings in a heavy grotesque: too much of the British market, not our tone.
- Two buttons "Read More" and "Add" on one card: duplicates the click goal.

## 3. Tim Wendelboe (timwendelboe.no)

Fonts: Fedra Serif (headings), Fedra Sans and Instrument Sans (text). Warm light background #F6EDE7, dark green footer.

**Taking**
- **The product structure, a complete model**: a photo of the bag on a natural background on the left; on the right the name, one descriptive sentence, quantity, one button with the price "Add to cart - 235 kr". Then an "About this coffee" block on the left and accordions on the right.
- **One sentence instead of a list of notes** in the product heading ("clean and expressive, floral, citrus and stone fruit notes").
- **Accordions**: variety, how it was produced, shipping, how to brew. The long stuff is tucked away but findable.
- **The harvest date** in the specifications: a sign of an honest specialty roaster.
- **The roaster's personal notes** as a separate block with a photo of the farmer: trust without reviews.
- **Serif headings + a grotesque in text**: a good basis; we go a similar way but with different fonts.

**Not taking**
- The yellow panel block and the orange Vipps button: a foreign regional context.
- The modal window over the product on load.
- The price only in the button without a weight choice: we need a choice of weight and grind.

## 4. Sey Coffee (seycoffee.com)

Fonts (measured): GT Super Text (serif, text) + GT America Condensed (a narrow grotesque, navigation and headings, tracking and all-caps).

**Taking**
- **Origin numbers as key-value**: Varietal / Region / Altitude (2,500 masl) / Harvest / Processing: short, no adjectives.
- **Price transparency**: the product shows the purchase and import $/kg. For a fictional brand this is a strong and honest move; we make our own version (the price of green coffee per kg at the producer).
- **Catalog discipline**: only current lots, the rest in the archive. No stale cards.
- **An operational phrase**: "Orders are roasted on Tuesday and shipped on Wednesday": the roasting schedule as trust. We make our own.
- **Air and quiet**: a large photo of cherries, one small heading, one outlined button.

**Not taking**
- The white 120 px header and the all-caps menu with wide tracking: looks like every "minimalist" brand.
- Dark overlay on the photo under text: spoils the color of the cherries, a template trick.
- The "empty outline" button as the main CTA: a weak accent; the main button must be filled.

## 5. Blue Bottle Coffee (bluebottlecoffee.com), from page text only

**Taking**
- **Labels on the card**: Best Seller / New / Final Units: a short lot status, not an advertising ribbon.
- **Roast level as a word** on the card (Light / Medium / Dark): reads faster than a scale.
- **A clear price in dollars without cents**: we use whole dollars.
- **Subscription and Bundle & Save**: the idea of sets "of three" (in our catalog, a "tasting set").

**Not taking**
- A catalog "dump": coffee, tea, syrups, cups in one feed. We have only coffee and two accessories.
- Marketing names like "Golden Hour": floral-berry labels instead of origin.

## 6. Coffee Collective (coffeecollective.dk), from page text only

**Taking**
- **One short flavor phrase on the banner**: "Sweet and expressive. Notes of pear cider, plum, and brown sugar". A model of specifics instead of marketing.
- **Weight in the product name**: "250g" everywhere in the same way, no ambiguity.
- **Separate Filter / Espresso sections** in the navigation.
- **Prices with the weight unit**: 121-159 DKK per 250 g. A guide for our price corridor by tiers (converted to dollars).

**Not taking**
- The job and announcement banner over the header.

---

## Summary: what we take into the store

| Element | Basis | Decision |
|---|---|---|
| Catalog grid | Onyx, Square Mile | 4 columns at 1440, 3 at 1024, 2 at 640 and below. A photo of the bag on an even backing |
| Catalog card | Square Mile, Onyx | Name, origin and process, three notes, a "from" price, one button |
| Filters | Onyx | A side column (desktop), a bottom sheet (mobile). Country, process, profile, grind |
| Taste profile | Onyx, Tim Wendelboe | Three or four notes in words + a "bright - deep" scale (an axis) + one sentence |
| Product: structure | Tim Wendelboe | Photo on the left; on the right name, flavor in one phrase, weight, grind, a button with the price; accordions below |
| Origin | Sey, Onyx | Key: value, altitude in m, harvest date, a transparent green price |
| Brewing recipe | Onyx | Grams, water, grind, pour timeline |
| Typography | Tim Wendelboe, Sey | A serif for headings, a grotesque for the interface. Different fonts |
| Tone of text | Sey, Coffee Collective | Facts instead of epithets, the roasting and shipping day |

## Summary: what we avoid across all references

- Modals on load (Square Mile, Tim Wendelboe).
- All-caps with wide tracking in navigation and captions.
- Marquees, chat widgets over the interface.
- Darkening photos under text.
