# QA report

**Date:** 26 December 2026
**Scope:** every template, before the final commit

## How it was tested

The real theme files, templates and Dawn scripts were rendered on a local copy with the store's product data. Live metaobjects, metafields, menus, collections and articles were checked on the store itself with a temporary draft page.

**Not tested yet:** the finished pages on the store, checkout, real emails from the forms, Safari and Firefox, a real screen reader, and Lighthouse on the published theme. The store is behind a password, so these need a person.

## Results

| Check | Result |
|---|---|
| Accessibility (axe, WCAG 2.1 A and AA) | 0 failures on all 17 pages, at 1440px and 390px. Also 0 with the cart drawer, submenu, search and phone menu open |
| Colour contrast (axe) | 0 failures |
| Buttons and controls | All passed: gallery, sizes, quantity, add to bag, error message, sticky bar, drawer, bubbles, slider, FAQ, menus, search |
| Keyboard | Escape closes menus, search and drawer, and focus returns to the button |
| Reduced motion | Animations stop |
| Without JavaScript | All moods and ingredient cards show, and the menu works |
| Screen sizes | No sideways scrolling at 320, 390, 768, 900, 1024, 1440 and 1920px |
| Layout shift | Below 0.01 on every page (0.1 is the usual limit) |
| Headings | One visible h1 on every page |
| Structured data | Valid JSON on every page |
| Our CSS and JavaScript | About 9 KB compressed, plus 53 KB of fonts |
| Shopify theme check | 0 errors. The warnings are about shared style classes and Dawn's own files |

## Lighthouse (homepage)

| Test | Mobile | Desktop |
|---|---|---|
| Store preview, 26 December, before the fixes | 56 | 54 |
| Store preview, 26 December, after the hero and animation fixes | 66 | 77 |
| Local copy, before the fixes | 78 | 94 |
| Local copy, after the fixes | 83 | 100 |

The store test also measured a Chrome extension (Google Translate) and Shopify's preview bar, so those scores are lower than real visitors would get. The local copy leaves out Shopify's own scripts, so its scores are higher. Test again on the published theme, in an incognito window.

## Found and fixed

1. A white band above the home hero.
2. Three-card rows left an empty fourth column.
3. Content meant to show without JavaScript stayed hidden, in new and older sections.
4. The header was 39px too wide at 320px.
5. The search box could not be seen on white.
6. Barrier Cream's stage had the same colour as the page.
7. Dew Serum would have shown two of its pictures twice.
8. A grey block appeared under the header when search was open.
9. Flowers sat behind the titles on Journal cards.
10. After the first upload, Shopify refused the 404 and contact templates, because two padding values were above their limits (170 of 150, and 120 of 100).

## Known limits

- Dawn's password page has a title outside the page landmarks. This is minor, and it is Dawn's own file.
- Collection pages show Availability and Price filters. The Search & Discovery app is installed. The Skin type and Concern filters are added inside the app (Filters > Add filter), because they can't be created from the theme. The theme's filter bar was tested locally with sample filters at 1440px, 900px and 390px.
- The hero word is very large text, so its contrast is a design choice. It is decorative and hidden from screen readers.
