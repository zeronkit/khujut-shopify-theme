# Khujut

A free Shopify theme for electronics and gadget stores: phones and accessories, audio, wearables, smart home, computer gear and cameras. Made by [ZeronKit](https://zeronkit.com).

Khujut is designed as a **Datasheet**: the store reads like an engineering spec sheet on a lab bench. Graphite ink on paper, ruled cells with solid lines, PCB green for actions and signal yellow for the second action, mono labels with reference numbers, dimension lines and numbered callouts, and products shown whole on white test plates. It is built on Online Store 2.0: JSON templates, sections everywhere, header and footer section groups, theme blocks, app blocks and Custom Liquid. It ships with English and Arabic (full right-to-left support) and has no app dependencies, no build step, no frameworks, no tracking and sends no data anywhere.

## Free, as is, no warranty

- Khujut is free to use and change on your own store or stores. It is distributed only by ZeronKit, not from the Shopify Theme Store.
- It is **not for resale or redistribution**: do not sell it, share it, upload it to theme marketplaces or present it as your own work.
- It is provided **as is, without any warranty**, to the extent permitted by law. See `LICENSE`.
- **Support is best-effort, on request only**, through https://zeronkit.com. Support is not guaranteed.
- **Updates are released when needed and when time allows.** There is no schedule and no guarantee of future updates.

## Installing

1. Download the theme zip (`khujut-1.0.0.zip`).
2. In Shopify admin go to **Online Store > Themes > Add theme > Upload zip file** and choose the zip.
3. Click **Customize**, pick a style preset in **Theme settings**, then publish when you are ready.

## Updating

Themes uploaded as a zip **do not update automatically** in Shopify. To update:

1. **Duplicate your current theme first** (Themes > ... > Duplicate). This keeps a backup of your settings and content.
2. Upload the new zip as a new theme.
3. Copy your settings across, or re-apply your customizations, and check every page before you publish.

## Niche features

### Home page
- **Console hero.** A spec sheet cover: headline, two buttons and up to four mono readouts (warranty, returns, dispatch) in ruled cells beside a white test plate that shows one product whole, with dimension lines (Fig. 1 and the product weight), a label and a price link. Empty uses the first store product with an image.
- **Category dock.** Compact collection tiles with a contained thumbnail, product count and index number. Empty blocks fill from your own collections.
- **Product rail.** A collection rail with arrows (no scrollbar) and a mono "8 of 24" count, or a grid. With no collection it shows the newest products.
- **Anatomy.** A device photo with numbered pins and a matching numbered list. Hovering an item lights its pin.
- **Spec table.** Up to four products side by side. Each row reads a product metafield (`khujut.battery`, `khujut.connectivity` or any `namespace.key`) or a built-in value: price, vendor, type, availability, weight or SKU. The first column stays put while scrolling and the first product can be marked "Top pick".
- **Shop by setup.** Use-case cards (home office, on the move, play and stream) with an icon, three product thumbnails and a product count.
- **Product spotlight.** A featured product with its full buy form and a spec grid that updates when the variant changes.
- **Sign-up panel.** A split newsletter panel.

### Product page
- **Media viewer** with a thumbnail rail (vertical on desktop, a strip on phones), arrows, a mono image counter and a lightbox. The gallery can show only the selected colour's images.
- **Control panel**: breadcrumbs, brand and SKU line, a stock LED (in stock, low stock, backorder, sold out), price, variant picker, buy buttons and accelerated checkout.
- **Key features** tiles with 14 device icons (battery, Bluetooth, Wi-Fi, water resistance, display, chip, camera, audio, weight, cable and more).
- **Numbered spec sheet** (01 Overview, 02 Specifications and so on) with a sticky jump bar. Every content block can sit in the panel or in the sheet.
- **Specifications table** from `khujut.specs` (JSON or "Label: value" lines with groups), a fallback text, a "Specifications" heading in the description, then brand, SKU, type, weight and barcode. It is never empty.
- **Compare** up to three products. The list is kept only in the shopper's browser. A drawer lines up the spec tables and can show differences only.
- **In the box** and **Warranty and support** blocks, per product through metafields, with a support link and a returns policy link.
- Related products as a numbered rail, pickup availability, complementary products, and video and 3D loaded on request.

### Collection, search, cart and other pages
- Collection banner in three styles (panel, split, minimal) with a readout: number of items, brands and the lowest price.
- Filters in a drawer or, on wide screens, as a sticky sidebar. Sort, per-page selector, load more and infinite scroll.
- Console-style search page and predictive search with brand, price and collection product counts.
- Cart page and drawer with spec-row lines, SKU, a sticky summary, an optional free-shipping meter and suggestions in an empty cart.
- Contact page laid out as a support desk, with a device or model number field and a checklist.
- A "NO SIGNAL" 404 page, a blog with a featured newest post, read time and topics, and articles with previous and next links.

### Everywhere
- Six header layouts (inline, centred below, split, minimal, editorial, side bar), logo position, a search bar or icon, and a column navigator that becomes sliding panels on phones.
- Footer with a service strip of perks (icon, title, text), menus, newsletter, social icons and country/language selectors.
- **Datasheet header**: one ruled row of cells with the shop name and a reference label, numbered menu links, a white boxed search field, the language picker and a dark cart cell with a yellow count. On phones: menu, name, search and cart.
- **Title block footer**: numbered perk cells, the shop name, menu sheets and the newsletter in ruled cells, a labelled facts row (store, currency, language, year) with the country and language picker, then policies, payment icons and the credit.
- Page layouts: collection as a parts catalogue with a ruled toolbar and part cards (SKU and a spec line), collections list as a numbered index table, search as a dark query console, cart as a bill of materials with a totals block, contact as a service ticket with numbered fields and a desk card, blog as a technical notes register, article as a technical note, page as a numbered document with a contents column, 404 as an error readout, password as a sealed unit.
- Five style presets: **Datasheet** (default, paper, graphite, PCB green and signal yellow), **Bench** (cool white and cobalt), **Circuit** (dark board, lime signal), **Signal** (warm white, signal orange) and **Synth** (violet night, pink signal), plus ten palettes and font pairs in Theme settings > Style.
- Six colour schemes, keyboard support everywhere, visible focus, reduced motion respected and forced colours supported.

## Metafields used (all optional)

Create them in **Settings > Custom data > Products**.

| Namespace and key | Type | Used by |
| --- | --- | --- |
| `khujut.specs` | JSON or multi-line text | Product specifications table and compare drawer. JSON like `{"Battery": "30 h"}` or one `Label: value` per line. A line without a colon starts a group |
| `khujut.battery` | Single line text | Home spec table and spotlight rows (default row) |
| `khujut.connectivity` | Single line text | Home spec table and spotlight rows (default row) |
| any `namespace.key` | Text | Extra home spec rows, set per row block |
| `khujut.key_features` | List of text | Key features, one per line as `Title \| detail` |
| `khujut.in_box` | List of text or multi-line text | In the box list |
| `khujut.box_image` | File (image) | In the box image |
| `khujut.warranty` | Single line text | Warranty title for this product |
| `khujut.warranty_details` | Rich text | Warranty text for this product |
| `khujut.captions` | Multi-line text | One caption per product image |

The home page rows read single values (`khujut.battery`), while the product page and compare read the full `khujut.specs` list. Fill both if you use both.

## Theme Store feature checklist

| Feature | Where |
| --- | --- |
| Discounts per item, per order, in cart | `snippets/cart-lines.liquid`, `snippets/cart-summary.liquid` |
| Accelerated checkout on product and cart | `snippets/buy-form.liquid` (`payment_button`), `snippets/cart-summary.liquid` |
| Faceted filtering on collection and search | `snippets/facets.liquid`, `assets/facets.js` |
| Gift card page (Apple Wallet, code, QR, logo or shop name) | `templates/gift_card.liquid` |
| Image focal points | `snippets/image.liquid` |
| `page_image` for social sharing | `snippets/meta-tags.liquid` |
| Country/currency and language selectors | `snippets/localization.liquid` (header navigator and footer) |
| Nested menus (3 levels) | `sections/header.liquid` |
| Newsletter | footer block, `sections/newsletter.liquid`, `sections/home-signup.liquid`, password page |
| Pickup availability | `sections/pickup-availability.liquid` |
| Related and complementary products | `sections/product-recommendations.liquid`, complementary block |
| Rich media (video, external video, 3D, AR) incl. featured product | `snippets/media.liquid` |
| Search template and predictive search | `sections/main-search.liquid`, `sections/predictive-search.liquid` |
| Selling plans on product and in cart | `snippets/buy-form.liquid`, `snippets/cart-lines.liquid` |
| Shop Pay Installments banner | `payment_terms` in `snippets/buy-form.liquid` |
| Unit pricing on collection, product and cart | `snippets/price.liquid`, `snippets/cart-lines.liquid` |
| Variant images and swatches | `snippets/variant-picker.liquid`, `snippets/swatch.liquid` |
| Follow on Shop | footer |
| `shopify-account` component | header |
| SEO, canonical, Open Graph, Twitter, structured data | `layout/theme.liquid`, `snippets/meta-tags.liquid` |
| App blocks and Custom Liquid | product, footer, canvas, hero, apps section, Custom Liquid section and block |

## Accessibility and performance

Keyboard support everywhere, visible focus, labelled controls, 4.5:1 text contrast in the default schemes, 24 px minimum touch targets (most are 44 px), `prefers-reduced-motion` respected, forced colours supported. One base CSS file plus one per page type (`home.css`, `product.css`, `pages.css`), one small ES module, section scripts loaded only when their section is on the page, responsive images with focal points, video and 3D loaded on request.

## Theme credit

The footer shows a small "Theme by ZeronKit" link. You can switch it off in **Theme settings > Theme credit**.

## Licence

Copyright (c) 2026 ZeronKit. Khujut is released under the ZeronKit Free Theme Licence (see `LICENSE`). In short:

- You may use and modify it, free of charge, on stores you own or run.
- You may not redistribute, resell, sublicense or upload it to theme marketplaces, or present it as your own work.
- Copyright, author and signature notices must stay in the files.
- It is provided as is, with no warranty.

## Credits

- Design and code: ZeronKit (https://zeronkit.com).
- Fonts are served by Shopify's font library under their own licences.
- Payment icons, the Apple Wallet badge and the QR code script are provided by Shopify at runtime and are not part of this package.
- Icons are drawn for the theme as inline SVG.

## Authenticity

Every copy made by ZeronKit carries the signature `ZK-KHUJUT-928A31CD95B9`: in the `--zk-sig` property in `assets/theme.css`, a comment in `assets/theme.js`, and a comment, a generator meta tag and the `data-zk` attribute in `layout/theme.liquid` and `layout/password.liquid`. It is plain static text: it sends nothing, tracks nothing and does not change how the store works.

## Developer notes: the design system

### Concept: the Datasheet
The store as an engineering spec sheet on a lab bench. Ruled cells with solid 1px lines and a 2px ink rule for heads and frames, mono labels with reference numbers (01, 02, Fig. 1, Note 3), dimension lines and square numbered callouts, square corners, products shown whole (`object-fit: contain`) on white plates. PCB green (`--oh-accent`, scheme 1) carries actions, signal yellow (`--kj-yellow`) the second action and highlights, graphite (`--kj-graphite`) the dark cells. Plain backgrounds only, no patterns. The design layer is `assets/khujut.css`, loaded after `theme.css` on every layout; its rules are scoped under the body class `kj` so they win over the section files loaded later. Keep this language in new sections.

Text in sections and blocks comes from the locale files through `snippets/kj-t.liquid`: merchant text wins, then `kj.s.<section key>.<setting>` for the demo templates, then the theme default `kj.d.<file>.<setting>`. Rich text keys end in `_html`. Arabic pages load Cairo (`snippets/kj-arabic-font.liquid`, `assets/cairo-arabic-*.woff2`) and nothing else changes.

### Prefixes
- CSS classes: `oh-` (BEM style: `oh-block__element--modifier`). Custom elements: `<oh-*>`. JS classes: `Oh*`.
- CSS variables: `--oh-*`. JS: `window.Khujut` (helpers: addItems, announce, parseHTML, strings, routes, afterAdd, readJSON, cartSectionIds, closeDialog). Open a dialog with `data-oh-open="<dialog id>"`, which fires the `oh:open` event.
- Config JSON in layout: `#oh-config`. Product metafield namespace: `khujut.*`.
- Section CSS goes in its page file (`home.css`, `product.css`, `pages.css`), loaded from the section with `{{ 'home.css' | asset_url | stylesheet_tag }}`. Use logical properties only (inline/block, start/end) so right-to-left works.

### Colour tokens (set per colour scheme by `snippets/scheme-vars.liquid`)
Always style through these, never hard-coded colours. Wrap a section in `color-{{ section.settings.color_scheme }}`.

| Variable | Meaning |
|---|---|
| `--oh-bg` | scheme background |
| `--oh-bg-gradient` | background or gradient (use for section `background`) |
| `--oh-text` | text |
| `--oh-accent` | signal colour: links, LED dots, active states, sale price |
| `--oh-accent-soft` | accent mixed 14% into bg, for icon wells and highlights |
| `--oh-button` / `--oh-button-label` | primary button fill and label |
| `--oh-line` | hairline (16% text) |
| `--oh-line-strong` | hover or emphasis line (38% text) |
| `--oh-muted` | secondary text (passes AA) |
| `--oh-tint` | 6% overlay for hover fills |
| `--oh-soft` | 5% tinted background |
| `--oh-panel` | recessed surface for tiles, fields, cards |
| `--oh-glow` | box-shadow: accent ring plus soft drop, for hover |

### Schemes (Datasheet preset, the default)
| Scheme | Use | bg / text / accent |
|---|---|---|
| scheme-1 | body, paper | #F4F5F2 / #15181B / #0A6A4C (PCB green) |
| scheme-2 | dark PCB bands, hero, footer, announcement | #0E2A24 / #E8F1ED / #7FE0B8 |
| scheme-3 | soft band | #E7EAE5 / #15181B / #095E44 |
| scheme-4 | signal yellow band (warranty certificate) | #F6D32D / #15181B / #0E2A24 |
| scheme-5 | white plates | #FFFFFF / #15181B / #0A6A4C |
| scheme-6 | graphite | #15181B / #F4F5F2 / #F6D32D |

### Presets (`config/settings_data.json`)
| Preset | Mood | Fonts (heading / body) | Corners, buttons, cards, spacing |
|---|---|---|---|
| Datasheet (default) | paper #F4F5F2, graphite #15181B, PCB green #0A6A4C, signal yellow #F6D32D | Archivo 700 / IBM Plex Sans, labels IBM Plex Mono | sharp, solid, part card, regular |
| Bench | cool white, graphite, cobalt | Work Sans 600 / Manrope | soft 6px, solid, spec tile, regular |
| Circuit | dark board, lime signal | Oswald 500 / Figtree | sharp, solid, panel, tight, bold type |
| Signal | warm white, signal orange | Archivo Narrow 700 / DM Sans | round 16px, pill, minimal, regular |
| Synth | violet night, pink signal | Outfit 700 / Instrument Sans | round 16px, outline, overlay, airy |

Style palettes (Theme settings > Style > Palette): bench, circuit, signal, synth, graphite, arctic, volt, copper, mono, contrast. Font pairs (system stacks): system, technical (mono headings), condensed, rounded, humanist, arabic.

### Type
- `--oh-font-heading`, `--oh-font-body`, `--oh-font-mono` (system mono stack, always available).
- Weights: `--oh-font-heading-weight`, `--oh-font-body-weight`, `--oh-font-body-weight-bold`. Scale: `--oh-heading-scale`, `--oh-body-scale`.
- Classes: `oh-display`, `oh-h1` to `oh-h4`, `oh-text--large`, `oh-small`, `oh-muted`.
- Spec label: `oh-eyebrow` or `oh-spec-label` (mono, 0.72rem, uppercase, LED dot before `oh-eyebrow`) for section kickers, spec names, counters and step numbers.
- Prices and counts render in mono (`oh-price`). In Arabic, letter-spacing is reset automatically. `oh-led` is a standalone status dot.

### Shape, spacing and motion
- `--oh-radius` (sharp 0, soft 6, round 16 or custom), `--oh-radius-lg`, `--oh-chip-radius`, `--oh-button-radius`.
- `--oh-gutter`, `--oh-space-section` (tight/regular/airy), `--oh-page-width`, `--oh-header-h`.
- Layout helpers: `oh-wrap` (`--narrow`), `oh-section`, `oh-section__head`, `oh-grid oh-grid--2..5` with `oh-grid--m1/m2`, `oh-grid--rail` + `oh-slider` for carousels (arrows, no scrollbar, see `snippets/slider-controls.liquid`).
- Motion: `--oh-ease`, `--oh-fast` (160ms), `--oh-slow` (420ms). Add `oh-reveal` for scroll reveal. Wrap transforms in `@media (prefers-reduced-motion: no-preference)`.

### Components
- Buttons: `oh-button oh-button--primary` (status dot before the label, glow on hover), `oh-button--ghost`, `oh-button--text`, `oh-button--full`, `oh-link-button`, `oh-icon-button`.
- Fields: `oh-field`, `oh-input`, `oh-select`. The focus ring is the accent.
- Badges: `oh-badge`, `oh-badge--accent`, `oh-badge--muted` (mono chips). Pills: `oh-pill`.
- Product card: `snippets/product-card.liquid`, body class `oh-cards-{spec|panel|minimal|overlay}`. Spec tile: bordered panel media, contained image, mono price chip (`oh-card__tag`), accent viewfinder corners on hover.
- Collection card `oh-ccard`, article card `oh-article-card`, text card `oh-text-card`.
- Icons: `{% render 'icon', name: ... %}`, including `shield`, `chat` and `bolt`. The `bag` icon draws a cart. Device icons live in `snippets/feature-icon.liquid`.
- Compare on other cards: add a button with `data-oh-compare-toggle`, `data-handle`, `data-title` and `data-image`, then render `compare-tray` once on the page.

### Rules
English only in code and demo data, Arabic only in `locales/ar.json` and `locales/ar.schema.json`. No em dash in any text.
