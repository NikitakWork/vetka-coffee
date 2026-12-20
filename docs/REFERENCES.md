# REFERENCES

Six live roaster sites were studied. Copy, logos and photos are not reused; only principles are.

**How it was collected.** Playwright screenshots and computed styles (fonts, background) for Sey, Onyx, Tim Wendelboe and Square Mile (`docs/reference-screenshots/`). For Blue Bottle and Coffee Collective only extracted page text was used, with no visual review, so conclusions about them are limited to structure and presentation. Checked on 16 Dec 2026.

**Not covered.** "Rocket Coffee" from the original list was not studied: no single active brand by that name could be identified, so it was skipped rather than guessed.

---

## 1. Onyx Coffee Lab (onyxcoffeelab.com)

Fonts (measured): Montserrat for the interface, handwritten/gothic Bajern and Kapra for headings, white background.

**Taking**
- **A taste line in the catalog card:** 4-5 notes with a separator, plus the roast level on one line under the price. The buying decision happens without opening the product.
- **A "Traditional - Modern" scale** on the product page: taste as a position on an axis, not only a list of words. The basis of our taste profile.
- **Filters by real coffee attributes:** roast level, origin, process, variety, caffeine. Ours: country, process, profile, grind.
- **A brewing recipe on the card:** grams, water and temperature, grind in microns, a pour timeline (0:00 bloom 50 g, 0:30 ...). The best example of a recipe you can repeat.
- **A block of origin figures:** altitude (masl), variety, process, drying method.

**Not taking**
- The gothic/handwritten brand typography and the skull mascot: they grow out of their history and are foreign to us.
- The news ticker in the header and the chat widget: noise that hurts accessibility.
- The endlessly long card (story, cost breakdown, roast profile chart): too heavy for a portfolio shop. We take the idea and compress it.
- Capital letters on all small labels: harder to read and looks like a template.

## 2. Square Mile (shop.squaremilecoffee.com)

Fonts: Basis Grotesque (text), Univers Pro Black (headings, all caps). White background.

**Taking**
- **Card structure:** name, type (Espresso / Filter / Decaf), 3 notes, countries, price, "Add 350g". Everything needed and nothing extra.
- **A quick filter switch** Show All / Espresso / Filter / Decaf on one line above the grid: the first and most common cut of the catalog.
- **A border in the bag's color** around the card: color carries the identity of the line.
- **A "Coffee information" block:** roast level, country, process, variety, producer as a "key: value" column.
- **Price and weight on the button:** the action and the quantity in one element.

**Not taking**
- Pop-up modals on load (in the screenshot a loyalty window covers the catalog): directly harmful to conversion and accessibility.
- All-caps headings in a heavy grotesque: too much the British market, not our tone.
- Two buttons, "Read More" and "Add", on one card: two competing click targets.

## 3. Tim Wendelboe (timwendelboe.no)

Fonts: Fedra Serif (headings), Fedra Sans and Instrument Sans (text). Warm light background #F6EDE7, dark green footer.

**Taking**
- **The product page structure, a full model:** photo of the bag on a natural background on the left; on the right the name, one descriptive sentence, quantity, one button with the price "Add to cart - 235 kr". Then an "About this coffee" block on the left and accordions on the right.
- **One sentence instead of a note list** in the product header ("clean and expressive, floral, citrus and stone fruit notes").
- **Accordions:** variety, how it was produced, shipping, how to brew. Long material is tucked away but findable.
- **Harvest date** in the specs: a sign of an honest specialty roaster.
- **The roaster's personal notes** as a separate block with a photo of the farmer: trust without reviews.
- **Serif headings with a grotesque for text:** a good basis; we go a similar way with different fonts.

**Not taking**
- The yellow panel block and the orange Vipps button: a foreign regional context.
- The modal window over the product on load.
- A price only in the button with no weight choice: we need a choice of weight and grind.

## 4. Sey Coffee (seycoffee.com)

Fonts (measured): GT Super Text (serif, text) and GT America Condensed (narrow grotesque, navigation and headings, tracking and all caps).

**Taking**
- **Origin figures as key-value:** Varietal / Region / Altitude (2,500 masl) / Harvest / Processing. Short, no adjectives.
- **Price transparency:** the product page shows the purchase and import price per kg. For a fictional brand this is a strong, honest move; we make our own version (the producer's price of green coffee per kg).
- **Catalog discipline:** only current lots, the rest in an archive. No stale cards.
- **An operational sentence:** "Orders are roasted on Tuesday and shipped on Wednesday". The roasting schedule builds trust. We make our own.
- **Air and quiet:** a large photo of cherries, one small heading, one outlined button.

**Not taking**
- The white 120 px header and the all-caps menu with wide tracking: looks like every "minimalist" brand.
- A dark overlay on photos under text: dulls the color of the cherries and is a stock device.
- An empty-outline button as the main CTA: a weak accent; the main button should be filled.

## 5. Blue Bottle Coffee (bluebottlecoffee.com), page text only

**Taking**
- **Labels on the card:** Best Seller / New / Final Units. A short lot status, not an advertising ribbon.
- **The roast level in a word** on the card (Light / Medium / Dark): reads faster than a scale.
- **A clear price in whole dollars:** we use whole rubles.
- **Subscription and Bundle & Save:** the idea of bundles of three (in our catalog, a "tasting set").

**Not taking**
- A catalog dump: coffee, tea, syrups and cups in one feed. We sell only coffee and two accessories.
- Marketing names like "Golden Hour": floral-berry labels instead of origin.

## 6. Coffee Collective (coffeecollective.dk), page text only

**Taking**
- **One short taste phrase on the banner:** "Sweet and expressive. Notes of pear cider, plum, and brown sugar". A model of specifics over marketing.
- **The weight in the product name:** "250g" everywhere in the same form, no ambiguity.
- **Separate Filter / Espresso sections** in the navigation.
- **Prices with a weight unit:** 121-159 DKK per 250 g. A benchmark for our price corridor by tier (converted to rubles).

**Not taking**
- A banner of vacancies and announcements over the header.

---

## Summary: what goes into the shop

| Element | Basis | Decision |
|---|---|---|
| Catalog grid | Onyx, Square Mile | 4 columns at 1440, 3 at 1024, 2 at 640 and below. Photo of the bag on an even backing |
| Catalog card | Square Mile, Onyx | Name, origin and process, three notes, "from" price, one button |
| Filters | Onyx | Side column (desktop), bottom sheet (mobile). Country, process, profile, grind |
| Taste profile | Onyx, Tim Wendelboe | Three or four notes in words, a "bright - deep" scale (axis), one sentence |
| Product structure | Tim Wendelboe | Photo on the left; on the right name, taste in one phrase, weight, grind, button with price; accordions below |
| Origin | Sey, Onyx | Key: value, altitude in m, harvest date, transparent green price |
| Brewing recipe | Onyx | Grams, water, grind, pour timeline |
| Typography | Tim Wendelboe, Sey | Serif for headings, grotesque for the interface. Different fonts, Cyrillic support |
| Copy tone | Sey, Coffee Collective | Facts instead of adjectives, roast and shipping day |

## Summary: what to avoid across all references

- Modals on load (Square Mile, Tim Wendelboe).
- All caps with wide tracking in navigation and labels.
- Tickers and chat widgets over the interface.
- Darkening photos under text.
