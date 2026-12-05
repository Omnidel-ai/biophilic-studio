# Bengali Translation Audit

## Method

- Inventory of all `data-i18n` keys in `index.html`
- Compare against `I18N.en` / `I18N.bn` in `js/main.js`
- Identify previously hardcoded English blocks

## Previously untranslated (now fixed)

- Benefits list titles + descriptions
- Trust quote, attribution, four stats + captions, flagship references
- Contact hours / email / address labels
- Form fallback strings
- Footer blurb, Contact/Explore/Social headings, explore links
- Skip link, menu open/close aria, language group aria
- New Podcast Studio section
- Find Us section
- Sticky CTA labels
- Directions / Maps CTAs
- FAQ podcast-near-me question

## Coverage

| Surface | EN | BN |
|---|---|---|
| Nav (incl. Podcast / Find Us) | Yes | Yes |
| Hero / About / Services / Rates | Yes | Yes |
| Why / Process / Benefits | Yes | Yes |
| Gallery headings | Yes | Yes |
| Trust | Yes | Yes |
| Find Us | Yes | Yes |
| FAQ (6 Q&A) | Yes | Yes |
| Contact + form chrome | Yes | Yes |
| Footer | Yes | Yes |
| Sticky bar | Yes | Yes |
| Google Form fields inside iframe | N/A | Controlled by Google Form (owner must add BN form language separately) |

## Persistence

Language choice stored in `localStorage` key `bs_lang` and reapplied on load.

## Proper nouns kept

Brand names (Biophilic Studio / karmyog Vātika), place names where useful, email, phone digits, package prices.

## Image-baked English (not HTML)

The hero background photo (`images/banner-b-bg.png`) contains English service copy baked into the artwork. HTML/i18n cannot translate that layer without a redesigned Bengali (or text-free) banner asset from the design owner.
