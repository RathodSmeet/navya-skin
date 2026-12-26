# Navya Skin: project brief

| | |
|---|---|
| **Project** | Navya Skin, a concept skincare store for a portfolio |
| **Design** | https://claude.ai/artifact/1SkAyLmz9PJ7Nk5pUmehUc |
| **Figma** | [ADD LINK AND FILE KEY]. Until then, "Design ref" below replaces the Figma node ID |
| **Dev store** | sr-development.myshopify.com |
| **In scope** | Home and product templates, header, footer, cart drawer |
| **Not designed yet** | Collection, cart page, search, 404. These use Dawn with our colours and fonts |
| **Design widths** | 1440px and 390px |

Schema plans are drafts. Each one is confirmed before its section is built.

## 1. Design tokens

### Colours

| Name | Hex | Variable | Contrast with ink | Contrast with white |
|---|---|---|---|---|
| Ink | `#1E0A3C` | `--color-ink` | n/a | 18.0 |
| White | `#FFFFFF` | `--color-white` | 18.0 | n/a |
| Pink | `#FF7BB5` | `--color-pink` | 7.5 | 2.4 |
| Blue | `#4B3BFF` | `--color-blue` | 2.9 | 6.2 |
| Lime | `#B7F34A` | `--color-lime` | 13.7 | 1.3 |
| Orange | `#FF5A1F` | `--color-orange` | 5.8 | 3.1 |
| Yellow | `#FFC928` | `--color-yellow` | 11.7 | 1.5 |
| Sky | `#6FD3FF` | `--color-sky` | 10.7 | 1.7 |
| Lilac | `#C9A6FF` | `--color-lilac` | 8.9 | 2.0 |
| Lilac tint | `#F3ECFF` | `--color-lilac-tint` | accordions only | |

**Text rules**
- White text only on blue or ink. Every other colour takes ink text.
- Orange text on white is for headings of 24px and up only.

### Colour schemes (Theme settings > Colors)

| Scheme | Background | Text | Button | Button label |
|---|---|---|---|---|
| scheme-1 | White | Ink | Ink | White |
| scheme-2 | Pink | Ink | Ink | White |
| scheme-3 | Blue | White | Lime | Ink |
| scheme-4 | Lime | Ink | Ink | White |
| scheme-5 | Orange | Ink | Ink | White |
| scheme-6 | Yellow | Ink | Ink | White |
| scheme-7 | Sky | Ink | Ink | White |
| scheme-8 | Lilac | Ink | Ink | White |
| scheme-9 | Ink | White | Lime | Ink |

Dawn ships schemes 1 to 5. We change those and add 6 to 9.

### Type

| Use | Font | Desktop | Phone | Line height |
|---|---|---|---|---|
| Hero word | Modak 400 | 30vw to 36vw, by word length | same | 1 |
| Product title | Modak 400 | 158px | 84px | 0.78 |
| Section heading | Modak 400 | 130px | 54px | 0.86 |
| Hero heading | Modak 400 | 81px | 50px | 0.86 |
| Card title | Modak 400 | 48px | 36px | 0.92 |
| Body | Figtree 500 | 18px | 18px | 1.45 |
| Lead text | Figtree 600 | 20 to 22px | same | 1.45 |
| Buttons and prices | Figtree 800 to 900 | 18 to 46px | same | 1 to 1.45 |

- Variables: `--font-display: "Modak", "Baloo 2", cursive` and `--font-body: "Figtree", sans-serif`.
- Modak has one weight. Always set `font-weight: 400`, so the browser doesn't fake a bold.
- Both fonts are self-hosted from `assets/` (Open Font License, copies in `docs/licenses`).
- Modak has no ₹ sign, so prices always use Figtree.

### Spacing, shape and layout

| Token | Desktop | Phone |
|---|---|---|
| Side gutter | 64px | 20px |
| Section padding | 130px | 70px |
| Content width | 1312px (1440 - 2 x 64) | full |
| Card corners | 40 to 44px | same |
| Gallery corners | 56px | same |
| Buttons | 99px (pill) | same |
| Grid gap | 14 to 16px | same |

- Our sections use one container class: 1312px of content plus the gutter.
- Dawn's `page_width`: set to **1400**. Dawn adds 50px inside each edge, so its content is 1300px wide. 1400 already fits Dawn's range, so the schema doesn't change.

### Motion

| Name | What it does | Timing |
|---|---|---|
| `nv-bob` | Floats up 22px and rocks | 5s loop |
| `nv-spin` | Full turn | 16s loop |
| `nv-wig` | Rocks 4 degrees each way | 2.6s loop |
| `nv-blink` | Character eyes blink | 4.2s loop |
| `nv-jelly` | Bubble outline wobbles | 6s loop |
| `nv-slide` | Marquee, moves by half its width | 26s loop, pauses on hover |
| `nv-pop` | Item bounces in | 0.7s once |
| `nv-rise` | Rises 110px as it scrolls into view | scroll-driven, only where supported |
| `nv-fly` | Confetti | 0.95s once |

## 2. Store data

**Added to the dev store on 25 December 2026.** All fields can be read by the storefront.

### Product metafields (namespace `custom`)

| Key | Type | Used by |
|---|---|---|
| `short_note` | Single line text | Card, for example "Niacinamide and aloe, 30 ml" |
| `card_color` | Color | Card background |
| `card_text_color` | Color | Card text (white on blue, otherwise ink) |
| `flower_color` | Color | Shape behind the card image |
| `skin_type` | Single line text (list) | Product chips and the "Skin type" filter. Use only Dry, Normal, Combination and Oily. All four show as "All skin types" on the product page. |
| `concern` | Single line text (list) | "Concern" filter |
| `benefits` | Single line text (list) | Product chips |
| `ingredients` | Metaobject reference (list): `ingredient` | "What is in there?" |
| `full_ingredients` | Multi-line text | Accordion |
| `steps` | Metaobject reference (list): `routine_step` | "Three moves, done" |
| `pairs_with` | Product reference (list) | "Bring a friend", when no complementary products are chosen in the app |

Steps and ingredients belong to the product, not the section. Otherwise every product would show Dew Serum's content.

### Metaobjects

| Type | Fields |
|---|---|
| `ingredient` | `name` (text), `description` (multi-line text), `color` (color), `shape` (single line text with choices: flower, drop, star) |
| `routine_step` | `title` (text), `text` (multi-line text), `color` (color), `illustration` (single line text with choices: splash, drip, glow) |

### Products

| Product | Price | Note | Card / text / flower |
|---|---|---|---|
| Dew Serum | ₹649 (30 ml), ₹949 (50 ml) | Niacinamide and aloe, 30 ml | Pink / ink / white |
| Soft Reset | ₹399 | Low-foam cleanser, 100 ml | Blue / white / yellow |
| Barrier Cream | ₹749 | Ceramides and squalane, 50 g | Yellow / ink / orange |
| Cloud Gel | ₹549 | Oil-free moisturiser, 60 ml | Sky / ink / blue |
| Oat Milk Wash | ₹449 | Creamy cleanser, 120 ml | Lime / ink / pink |

- Only Dew Serum has a size option.
- All five are in the "Bestsellers" collection (`bestsellers`), sorted by hand.
- Stock isn't tracked, so nothing sells out by accident. Test the sold-out state separately.
- Three more products (e.g. a sunscreen, a lip balm and a mask) would make the collection page look fuller. They need bottle art first.

### Images

- Done, in `docs/product-images`: five products, plus the drop and aloe plant for Dew Serum. Transparent PNGs, 1600 x 2400px
- Cloud Gel has white stripes, so always show it on a coloured background
- Still to do: decorative SVGs as snippets: flower, star, drop, smiley, 4 mood characters, 3 step illustrations

## 3. Sections and build order

| # | Section | Design ref | Template | Complexity | Status |
|---|---|---|---|---|---|
| 0 | Theme setup (tokens, fonts, schemes, build) | all | all | medium | built |
| 1 | Product card (snippet) | Home, "Shelf party" | all | medium | built |
| 2 | Colour hero | Home, top | home | high | built |
| 3 | Marquee | Home and Product | all | low | built |
| 4 | Shelf slider | Home, "Shelf party" | home | medium | built |
| 5 | Skin moods | Home, "How is your skin feeling?" | home | medium | built |
| 6 | Ingredient bubbles | Home, "Poke the good stuff" | home | medium | built |
| 7 | Squish slider | Home, "Squish, rub, gone" | home | medium | built |
| 8 | FAQ | Home, "Ask away" | home | low | built |
| 9 | Product stage | Product, top | product | high | built |
| 10 | Product steps | Product, "Three moves, done" | product | medium | built |
| 11 | Product ingredients | Product, "What is in there?" | product | low | built |
| 12 | Pairs with | Product, "Bring a friend" | product | low | built |
| 13 | Header | all pages, top | all | medium | built |
| 14 | Footer and wordmark | all pages, bottom | all | medium | built |
| 15 | Cart drawer | not designed | all | medium | built |
| 16 | Page hero, collection, search, blog, pages, 404, password | not designed | all others | medium | built |

### Settings every section has

| Setting | Type | Default |
|---|---|---|
| `color_scheme` | color_scheme | per section |
| `padding_top`, `padding_bottom` | range, 0 to 150, step 5 | 130 |
| `padding_top_mobile`, `padding_bottom_mobile` | range, 0 to 150, step 5 | 70 |
| `custom_class` | text | blank |

Sections with a scalloped top edge also have `show_scallop` (checkbox) and `scallop_color` (color, the colour of the section above). The entries below list only extra settings.

---

## Product card
**File:** `snippets/custom-product-card.liquid`

**Look:** coloured card with 40px corners. A slowly turning flower sits behind the product image. Title, note, price and an "Add +" pill below. The image tilts 9 degrees and grows 10% on hover.

**Parameters:** `product` and `section_id` (both required), `heading_tag`, `loading`, `sizes`.

**Behaviour**
- One variant: "Add +" adds it to the cart.
- Several variants: the button becomes "Choose size" and links to the product. The word comes from the option's name.
- Sold out: disabled button labelled "Sold out".
- Compare-at price shown when set. Prices always use the `money` filter.

**Build notes**
- Uses Dawn's `product-form` element for the cart drawer, loading state and errors. The section must load `product-form.js`.
- With no colour metafields, the card is yellow with ink text.
- `snippets/custom-shape.liquid` draws the flower. It also has a star and a drop for later sections.
- Checked in the store at 1440px and 390px. Adding, errors and keyboard focus were tested outside the store, because it is behind a password.

## Colour hero
**File:** `sections/custom-color-hero.liquid`. **Scheme:** 2. **Script:** `custom-color-hero` in `assets/custom.js`

**Look:** full-width stage, 922px tall at 1440. A giant word sits behind a tilted product. Four shapes float around it and follow the pointer. Heading and button at bottom left, product picker and pause button at bottom right. On phones, the product sits above the text.

**Settings:** `heading`, `heading_tag` (h1, h2), `button_label`, `button_link`, `autoplay`, `speed` (3 to 8 seconds, default 4). Padding defaults to 0 at the top and 70px at the bottom (55px on phones).

**Blocks:** `slide`, up to 6
- `product`, `image` (falls back to the product image)
- `word`, `word_size` (20 to 40, in vw)
- `background_color`, `word_color`, `text_color`
- `shape_1` to `shape_4`: ready-made shape and colour, such as `flower-white`

**Behaviour**
- Changing slide opens the new colour as a circle from the centre, over 0.9s.
- Autoplay starts after the visitor's first move, scroll, tap or key press. Changing by itself during loading lowered the speed score.
- Autoplay stops when the visitor uses the picker or presses pause, and waits while the tab is hidden.
- With reduced motion on, slides change only by hand, without animation.
- Without JavaScript, the first slide, heading and button still show.

**Build notes**
- The heading defaults to `h2`, because Dawn makes the header logo an `h1` on the home page.
- Word sizes: "dewy", "fresh" and "milky" use 36, "fluffy" 32 and "comfy" 30.
- The shape lists include the colour, instead of eight separate settings.
- The product is wider on tablets (40vw), because the design left a gap there.
- Checked in the store at 1440px and 390px. Controls, autoplay, keyboard, reduced motion and the 900px layout were tested outside the store.
- To do with the header: the hero's top space is meant for the floating header.

## Marquee
**File:** `sections/custom-marquee.liquid`. **Scheme:** 9. **Script:** `custom-marquee` in `assets/custom.js` (pause button only)

**Look:** one line of moving text with shapes between the words. Used three times:

| Place | Words | Setup |
|---|---|---|
| Home, under the hero | Cleanse, Treat, Moisturise, Dance a bit | Lime word colour, tilt -1.5, overlap on |
| Home, above the FAQ | No added fragrance, Free shipping over ₹999, Patch test first | Scheme 4, plain font, left to right |
| Product | Drip, Press, Glow, Repeat | Scheme 3 |

**Settings:** `font` (display, body), `speed` (10 to 60 seconds, default 26), `reverse`, `tilt` (-3 to 3), `overlap_above`, `word_color` (optional). Padding defaults to 0, because the strip has its own inner space.

**Blocks:** `word`, up to 8: `text`, `shape`.

**Build notes**
- The words repeat until the strip is wider than a large screen. The time grows with the number of repeats, so the pace stays the same.
- Only the first copy is read by screen readers.
- It pauses on hover and stays still with reduced motion. A pause button appears when reached by keyboard.
- `word_color` was added because the design has lime words on ink, while scheme 9 has white text.
- The hero now has `isolation: isolate`, so the marquee can sit on top of it.

## Shelf slider
**File:** `sections/custom-shelf-slider.liquid`. **Scheme:** 5. Scalloped top. **Script:** `custom-shelf-slider` in `assets/custom.js` (arrows only)

**Look:** big heading, round arrow buttons, a row of product cards that runs off the right edge.

**Settings:** `heading`, `heading_tag` (h2, h3), `collection`, `limit` (4 to 12, default 8), `show_view_all` (off). Padding defaults to 90 and 130 on desktop, 50 and 70 on phones.

**Behaviour**
- CSS scroll-snap. Arrows move one card and turn off at each end. Both hide when every card fits.
- The row can be scrolled by keyboard.
- An empty collection shows nothing in the store, and four sample cards in the theme editor.

**Reuse:** Product card.

**Build notes**
- On phones, "Choose size" sits under the price, because both don't fit on one line.
- Checked in the store at 1440px and 390px. Arrows, keyboard, reduced motion, and the 900px and 1920px layouts were tested outside the store.

## Skin moods
**File:** `sections/custom-skin-moods.liquid`. **Scheme:** 1. **Script:** `custom-skin-moods` in `assets/custom.js`. **Characters:** `snippets/custom-mood-character.liquid`

**Look:** four coloured panels, each with a blinking character. The open panel grows to almost twice the width and shows a product tip. On phones, the panels stack.

**Settings:** `heading`, `heading_tag` (h2, h3), `heading_color` (blue). Padding defaults to 130 on desktop and 70 on phones.

**Blocks:** `mood`, up to 4: `character` (thirsty, shiny, sleepy, touchy), `title`, `text`, `product`, `link_label` (empty shows "Try" and the product name), `background_color`, `text_color`.

**Behaviour**
- One panel is always open, the first by default. Real buttons with `aria-expanded` and `aria-controls`.
- The open panel's button has `aria-disabled`, because it can't be closed.
- On phones, the tapped panel stays in place when a panel above it closes.
- Without JavaScript, every tip shows.

**Copy:** Thirsty > Barrier Cream. Shiny > Cloud Gel. Sleepy > Dew Serum. Touchy > Soft Reset.

**Build notes**
- `heading_color` was added because the design has a blue heading, while scheme 1 has ink text.
- From 750px to 989px, the panels sit two by two. The design has no tablet version, and four in a row cut off the titles.
- Checked in the store at 1440px and 390px. Buttons, keyboard, reduced motion, no JavaScript, and widths from 320px to 1920px were tested outside the store.

## Ingredient bubbles
**File:** `sections/custom-ingredient-bubbles.liquid`. **Scheme:** 9. Scalloped top.

**Look:** heading and detail card on the left, five wobbling bubbles on the right.

**Settings:** `heading`, `heading_tag`, `text`, `ingredients` (metaobject_list, type `ingredient`, limit 5).

**Behaviour:** choosing a bubble shows its card. All descriptions are in the page HTML from the start.

**Risks**
- The `ingredient` definition must exist in the store before this section is uploaded.
- Bubble positions are designed for five items. Fewer items use the first positions.

**Build notes**
- `heading_color` and `anchor` were added. With no ingredients chosen, the first five are used.
- Without JavaScript, all cards show and the bubbles are hidden.

## Squish slider
**File:** `sections/custom-squish-slider.liquid`. **Scheme:** 8. Scalloped top.

**Look:** 16:9 before and after image with a smiley handle that rolls as it moves.

**Settings:** `heading`, `heading_tag`, `text`, `image_before`, `image_after`, `label_before`, `label_after`, `start` (range 0 to 100, step 5, default 55).

**Behaviour:** a real range input covers the image, so it works by touch, mouse and arrow keys.

**Risks:** show texture only. No skin results, because the product isn't real.

**Build notes**
- With no pictures chosen, it draws the gel texture from the design.
- The stage is 4:3 on phones, so the drawing stays readable.

## FAQ
**File:** `sections/custom-faq.liquid`. **Scheme:** 1

**Look:** heading and smiley on the left, coloured question pills on the right.

**Settings:** `heading`, `heading_tag`, `show_smiley`, `output_schema` (checkbox).

**Blocks:** `question`: `question`, `answer` (richtext), `background_color`, `open` (checkbox).

**Notes:** native `details` and `summary`, no JavaScript. `FAQPage` JSON-LD is printed only when `output_schema` is on, so two FAQ sections can't duplicate it.

**Build notes**
- Also used on the Help page, with two more questions.

## Product stage
**File:** `sections/custom-product-stage.liquid`. **Scheme:** 6

**Look:** square gallery on the left with floating flowers and a spinning badge. The stage colour changes with each image. On the right: breadcrumb, very large title, text, chips, price, size, quantity, add to bag and accordions.

**Settings:** `badge_text`, `show_sticky_bar`, `stage_color_1` to `stage_color_3` (color).

**Blocks:** `text`, `chips`, `price`, `variant_picker`, `buy_buttons`, `accordion`, `@app`.

**Behaviour**
- Uses the real Shopify product form. The form still works if JavaScript fails.
- Changing size updates the price, availability, image and URL.
- Adding shows "In the bag!" for 1.3s with confetti, then updates the cart. Errors appear next to the button.
- The sticky bar uses the same variant and quantity.

**Risks**
- This replaces Dawn's `main-product`, so it must also handle sold-out variants, compare-at prices and app blocks.
- The product title is the page's only `h1`.
- Use Shopify's product structured data once only.
- The design doesn't show express checkout buttons. Decide when approving the schema.

**Build notes**
- Express checkout is a block setting, off by default, because the design has none.
- The size picker uses Dawn's variant picker, so sold-out sizes and links to a size work.
- Pictures 2 and 3 get the design's sky and blue stages. Products with one picture get a drawn drop, and an aloe plant if they contain aloe.
- If a product's colour is the same as the page (Barrier Cream), its stage uses the flower colour instead.
- The sticky bar appears only once the main button has scrolled out of view.

## Product steps
**File:** `sections/custom-product-steps.liquid`. **Scheme:** 1

**Look:** three coloured cards with animated drawings: Splash, Drip, Glow on.

**Settings:** `heading`, `heading_tag`. **Content:** `product.metafields.custom.steps`.

**Notes:** ordered list. The section is hidden if the metafield is empty.

## Product ingredients
**File:** `sections/custom-product-ingredients.liquid`. **Scheme:** 9. Scalloped top.

**Look:** three coloured cards with a moving icon, name and one sentence.

**Settings:** `heading`, `heading_tag`. **Content:** `product.metafields.custom.ingredients`. Hidden if empty.

**Note:** the design's wording for each ingredient differs slightly between Home and Product. Both will use the one text saved in the metaobject.

**Build notes**
- Icon colours follow the design: white, blue, orange.

## Pairs with
**File:** `sections/custom-pairs-with.liquid`. **Scheme:** 8. Scalloped top.

**Look:** three product cards.

**Settings:** `heading`, `heading_tag`. **Content:** the complementary products chosen in the Search & Discovery app, or `product.metafields.custom.pairs_with` if none are chosen. First 3. Hidden if both are empty.

**Reuse:** Product card.

## Header
**File:** Dawn's `header.liquid`, styled in `css/layout.css`

**Look:** white floating pill, 12px from the top, with an orange logo and a lime "Bag" button.

**Risks**
- "Bag 0" as a text button differs from Dawn's icon. Try CSS first. If that isn't enough, make a `custom-header` copy.
- The design has no search or account link. Keep Dawn's search, because shoppers expect it.
- The header overlaps the hero, so other templates need space at the top.

**Build notes**
- Built as `sections/custom-header.liquid` instead of styling Dawn's header, because the markup differs too much.
- The account icon starts as a link to the account page. After the visitor's first action, Shopify's account menu replaces it. This keeps Shopify's login scripts out of the page load.
- On desktop, the dropdown opens when the mouse is over it, on request. Keyboard, touch and no-JavaScript visitors press to open it.
- "Shop" opens a list of collections. Search and account were added. The design has neither.
- The mobile menu starts below 990px.

## Footer and wordmark
**Files:** Dawn's `footer.liquid`, styled in `css/layout.css`, plus `sections/custom-footer-wordmark.liquid` in the footer group. **Scheme:** 3

**Look:** blue footer with email signup and two link lists. Below it, "navya" fills the width, each letter in its own colour. Letters jump on hover.

**Wordmark settings:** `text`, `color_1` to `color_5`. The large text is decorative and `aria-hidden`.

**Small print:** copyright with the current year, and "This store is designed and developed by Smeet Rathod." Policy links are off and can be turned on in the section settings.

**Build notes**
- Built as one section, `sections/custom-footer.liquid`. A country picker was added. The picker shows only when the store sells to more than one country.

## Cart drawer
**File:** Dawn's cart drawer, styled in `css/layout.css`

**Not designed.** Use white, ink text, pill buttons and 40px corners, plus a free-shipping bar at ₹999.

**Setup:** set the cart type to "Drawer". Dawn's default is "Notification".

**Risks:** design it on the canvas before building. The ₹999 limit should come from a theme setting, not the code.

**Build notes**
- Dawn's drawer, styled in `css/dawn.css`, with one added line for the free shipping bar.
- The amount is in Theme settings > Navya Skin. The matching free shipping rate is in Settings > Shipping and delivery.

---

## 4. Questions to settle

| Question | Needed before |
|---|---|
| Is "Navya Skin" free to use as a brand name? | Making the store public |
| Figma link | Publishing the case study |

## 5. Known limits

- Dev stores always show a password page. Share the password next to the portfolio link.
- The scroll-in effect works only in browsers that support scroll-driven animation. Elsewhere, the content simply shows.
- Texts about ingredients are sample copy for a concept product.

## Drop cursor

**Files:** `snippets/custom-cursor.liquid`, `assets/custom-cursor-drop.png`, `assets/custom-cursor-smile.png`, and a `-2x` version of each. **Status:** built.
A deviation from the design: added on request. The mouse pointer is an orange serum drop, and a pink smiling drop over anything clickable. The click point is the tip of the drop.
**Setting:** Theme settings > Navya Skin > "Use the drop cursor" (`custom_cursor`, on by default).
CSS only. Not used on touch screens or in high contrast mode. Text fields, the squish slider, picture zoom and switched-off buttons keep their usual cursors.
