# Project: Navya Skin

Concept Shopify store, built as a portfolio project. Dawn fork (checked against Dawn 16.2.0), Online Store 2.0, Tailwind CSS v4.
Nothing in the store is for sale. The About and Help pages say so. The footer shows only the copyright and "This store is designed and developed by Siddheshwar Infotech."

## Source of truth

| What | Where |
|---|---|
| Design | Design canvas: https://claude.ai/artifact/1SkAyLmz9PJ7Nk5pUmehUc (Home, Product, and a phone version of each) |
| Figma file | [ADD LINK once the design is rebuilt in Figma] |
| Section plans and status | `docs/figma-brief.md` |
| Dev store | sr-development.myshopify.com |

If the code and the design disagree, the design wins, unless the section's brief records a deviation.
Never commit the store password, API tokens or customer data.

## Two modes, never mixed

- **Development (default):** plan and build. No audits.
- **QA:** only when asked for in words such as "QA the homepage". QA reports; it does not build.

A finished section is `built`. Only a QA run can move it to `passed` or `blocked`.

## Commits need approval

- Never commit or push without Smeet's yes for that commit. This includes fixes, docs and test files, and saving to the theme on Shopify, because that also creates a GitHub commit.
- Only commit a section when it is fully developed and checked. One section, one commit, with its brief update included.
- Before asking, show screenshots and list the files that will change.

## How a section gets built

1. Read its entry in `docs/figma-brief.md` and look at the design.
2. Offer 3 options that differ in structure. Wait for a choice.
3. Propose the full schema. Wait for approval.
4. Build it, loading only the skills it needs.
5. Check it on the storefront at 1440px, 900px and 390px. Use every control once. No console errors.
6. Mark it `built` in the brief, with any deviations.
7. Show the result and ask for approval. Commit and push only after a yes.

If step 5 can't be done, say so and leave the section marked `pending`.

## Which skills to load

| Task | Skills |
|---|---|
| Any section | shopify-liquid, tailwind-css |
| Has images or fonts | + performance |
| Has movement or controls | + shopify-javascript, ada-accessibility |
| Has headings, links or FAQ | + seo |

## File rules

- Our files start with `custom-`: `sections/custom-*.liquid`, `snippets/custom-*.liquid`.
- All our JavaScript goes in `assets/custom.js`, as guarded custom elements.
- CSS source is in `css/`. `assets/application.css.liquid` is generated: never edit it.
- Don't edit Dawn's own section, snippet or JS files. To change one, copy it to a `custom-` file. Allowed edits: `layout/theme.liquid` and `layout/password.liquid` (load our CSS and JS), `config/`, `locales/`, the heading rules in `assets/base.css`, and one line in `snippets/cart-drawer.liquid` that shows the free shipping bar (Dawn's script only accepts that file name).
- Styles for Dawn's own parts (cart, filters, forms) go in `css/dawn.css`, which sits outside the CSS layers.
- Don't write content into `templates/*.json` by hand. Add sections and content in the theme editor, then pull the result with `shopify theme pull`. Exception: Claude can prepare page content when Smeet approves it, after pulling the latest version.

## Decisions for this project

| Topic | Decision |
|---|---|
| Product cards | One card, `snippets/custom-product-card.liquid`, used in all our sections. Dawn's card stays on Dawn's own pages. |
| Text | Fixed text uses translation keys in `locales/en.default.json`. Editable copy lives in section settings. Schema labels are plain English. |
| Backgrounds | Every section has a `color_scheme` setting. Exact brand colours are schemes 1 to 9 (see the brief). |
| Sliders | Product rows use CSS scroll-snap, and the hero uses our own element. Swiper 11 only if a later section needs it. |
| Fonts | Modak and Figtree, self-hosted WOFF2, preloaded, `font-display: swap`. |
| Dawn's font settings | Set to a system font, so Dawn doesn't also download a font we don't use. The real fonts are set in `snippets/custom-fonts.liquid`. |
| Tailwind reset | Left out, because it clashes with Dawn's own styles. Use plain CSS for borders. |
| Main breakpoint | 990px (`max-width: 989px` for mobile). |

## Liquid checklist

- `image_url` always has a `width`. Never use `img_url`.
- Images also need `widths`, `sizes`, `alt` and a quoted `loading` value.
- No brackets or ternaries in conditions. Nest `if` tags instead.
- Use `render`, never `include`. Pass in every variable the snippet needs.
- Don't put a filter chain inside a named parameter. Assign it to a variable first.
- Never write a live Liquid tag inside a comment.
- `{% stylesheet %}` can't contain Liquid. Settings-driven CSS goes in `{% style %}`.
- Every block root has `{{ block.shopify_attributes }}`.
- A `color_scheme` class always goes with Dawn's `gradient` class.
- Dawn hides empty `div`, `p` and heading elements. Draw decorative shapes with SVG or pseudo-elements.

## Schema checklist

- Every section has a colour scheme, four padding settings, `custom_class` and a preset.
- Ranges: `(max - min)` and `(default - min)` divide evenly by `step`, with no more than 101 steps.
- Before changing a range that already has saved values, pull and check those values.
- Every setting is used in the markup.

## CSS lessons

- Import our CSS files inside `layer(base|components|utilities)`. CSS outside a layer beats every Tailwind utility.
- Rich text settings output their own `<p>` tags. Style those with a scoped rule, not a class on the wrapper.
- Check a font's real file type before writing `format()`, because Shopify may convert uploads.
- Keep desktop layout and desktop padding on the same breakpoint, and always check around 900px.

## Motion rules

- Everything stops under `prefers-reduced-motion: reduce`, including timers.
- The hero has a pause button. The marquee has one too: with animations turned off on the device, it starts still and shows a Play button.
- Animate only `transform`, `translate`, `opacity` and `clip-path`. Small exceptions: the bubble `border-radius` and the mood panels' `flex-grow`.
- Content is fully visible without JavaScript. Nothing waits for an animation to appear.

## Commands

```bash
npm install                                    # once
npm run build                                  # rebuild the CSS whenever a file changes
npm run build:once                             # one minified build, before each commit
shopify theme dev --store sr-development.myshopify.com         # local preview at http://127.0.0.1:9292
shopify theme check                            # before each commit
shopify theme push --unpublished               # upload as a new, unpublished theme
```

Use `--nodelete` when pushing to a theme that already exists, so files that are only on the store aren't removed.

## Error log

Add a line for each real error: **Error**, **Cause**, **Fix**.

- **Error:** Marquee words looked faded, and the word colour was ignored. **Cause:** Dawn sets `color` to 75% of the text colour on every `.color-scheme-N` element, with the same specificity as one class. **Fix:** set text colour on a child element, or use two classes when it sits on the scheme element itself.
- **Error:** Content that should show without JavaScript stayed hidden. **Cause:** Dawn 16 always has `class="js"` on `<html>`, so `.js` and `.no-js` selectors tell you nothing. **Fix:** use `@media (scripting: enabled)` and `@media (scripting: none)`.
- **Error:** Shopify kept Dawn's old 404 and contact templates after a push, without any message in GitHub. **Cause:** a saved padding value was above the setting's maximum, so Shopify refused the whole file. `shopify theme check` doesn't catch this. **Fix:** check every value in `templates/*.json` against the section's schema, and compare the store's files with GitHub after each push.
- **Error:** `.nv-container` started 64px too far right. **Cause:** Dawn sets `box-sizing: inherit` on everything, outside any layer, so it beats `box-sizing` in our layered CSS. **Fix:** assume every box is `border-box`, and include padding in `max-width`.
- **Error:** Lighthouse measured the main content ("fresh") at about 7 seconds on desktop. **Cause:** the hero changed slide by itself, and the next word was larger than the first. **Fix:** the hero starts after the visitor's first move, scroll, tap or key press.
- **Error:** The page kept a slow phone's processor half busy while nothing happened. **Cause:** animations off the screen kept running, and `border-radius` can't be animated by the graphics chip. **Fix:** `custom-animation-saver` in the footer pauses every section that is off the screen.
