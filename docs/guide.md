# Khujut theme guide

Version 1.0.0, 26 November 2026. Made by ZeronKit (https://zeronkit.com).

Words in `code style` are the exact names in the Shopify theme editor. Search the editor for them and you land on the right field.

## 1. A spec sheet from Khujut Rabu

Khujut is a free Shopify theme for shops that sell technology: phones and their accessories, headphones and speakers, chargers and cables, keyboards and desk gear, smart home devices, cameras and the kit around them. It comes in English and Arabic. Switch the store to Arabic and every page reads from right to left.

The name comes from Khujut Rabu, a village just outside Baghdad. In the 1930s a small clay jar was found there, about two thousand years old. Inside the jar sat a copper cylinder, and inside the cylinder an iron rod. People have called it the Baghdad Battery ever since. Nobody knows for sure what it was for. It may have given off a weak current, or held a rolled scroll. Either way it is a few plain parts fitted together with care, and you understand it by looking at how they fit.

Khujut is built on that idea. People who buy a charger or a pair of earbuds want the numbers: how many watts, how many hours, which ports, what comes in the box. Khujut puts those numbers first. The design is called Datasheet, after the spec sheets that come with electronic parts:

- Graphite ink on pale paper, with ruled cells and solid lines.
- PCB green for the buttons that buy, and signal yellow for tags and highlights.
- Small mono labels with reference numbers, like "01 Shop" or "SKU KJ-ARC-BLK".
- Products on white test plates, with "Fig. 1" captions under the photos.
- Lists of products as tables you can compare, with a spec in each column.

[![Khujut home page: the full Datasheet store from the dark stage to the footer](images/home-overview-en.jpg)](images/home-overview-en.jpg)

### Who it suits

Khujut works best when your products have specs worth comparing. A shop with ten chargers and twenty cables gets more from it than a shop with three gift boxes. It also suits a store that sells in English and Arabic, or plans to.

## 2. What you get, and the licence

You get one zip file, `khujut-1.0.0.zip`. Upload it to Shopify as it is. Do not unzip it first.

The theme has:

- Eight home page sections made for an electronics store, plus the usual Shopify ones.
- A product page laid out like an instrument panel, with a readout of the key specs and a numbered spec sheet below.
- Collections and search results as comparison tables, with a switch back to cards.
- A compare drawer for up to three products.
- A free delivery gauge in the cart.
- English and Arabic for every text the theme writes, with its own Arabic font.
- No apps it depends on, no tracking, and nothing sent anywhere.

**The licence.** Khujut is free to use and change on stores you own or run. Do not sell it, share the files or upload it to a theme marketplace. It comes as is, with no warranty. Help is free but best effort, and updates come when they are needed, with no fixed dates.

## 3. Install it on a bench copy first

Treat your live theme like a device on the bench: you test the new part next to it before you swap anything.

### 3.1 Upload

1. Download `khujut-1.0.0.zip` from https://zeronkit.com/khujut/.
2. In Shopify admin, open `Online Store`, then `Themes`.
3. Click `Add theme`, then `Upload zip file`, and choose the zip.
4. The theme arrives in your theme library, unpublished. Your live store does not change.

### 3.2 Look before you publish

1. Click `Customize` on Khujut. The editor opens on the home page.
2. Open `Theme settings` (the brush icon). To try a whole look at once, use the theme style picker at the top of the settings. Khujut has five styles: Datasheet (the default), Bench, Circuit, Signal and Synth.
3. Use the page picker at the top of the editor to open a product, a collection, the cart and the search page.
4. Click `Preview` to see the store as a shopper does, on a phone too.

### 3.3 Publish

Once every page looks right, go back to `Online Store`, `Themes`, open the `...` menu on Khujut and click `Publish`.

### 3.4 Update without losing work

A theme uploaded as a zip never updates by itself. For a new version:

1. On your current theme, open `...` and click `Duplicate`. This is your backup.
2. Upload the new zip. It arrives unpublished, next to your live theme.
3. Copy your settings across in the editor: colours, texts, the free delivery amount, the spec columns, the contact email.
4. Check every page type, then publish.

The changelog at the end of this guide says what changed in each version.

## 4. Write the spec sheet before the pages

Khujut reads most of what it shows from your product data. Fill that in first. The pages then look finished on their own, and you only adjust them.

### 4.1 The basics on every product

- **Title, price and photos.** Use clean product photos on a plain light background. They sit on white plates, and busy backgrounds fight the ruled lines.
- **SKU.** Khujut shows it under the name, in tables and in the cart. Set it on each variant in `Products`.
- **Vendor.** Shown as the brand. Put your own store name if you make the products.
- **Compare-at price.** Fill it in and the product gets a Sale tag and a struck-out old price.
- **Product type.** Used for the key spec in tables when a product has no connectivity or battery spec.

### 4.2 Options: colour and size

Khujut spots colour and size options by their names. In `Theme settings`, `Product cards`:

- `Colour option names` lists the names it treats as colour (Color, Colour and the same word in other languages).
- `Size option names` lists the size-like ones: Size, Storage, Capacity, Memory, Length, Wattage and more.

If your option is called something else, add the name to the right list. Colour options then show as swatches, and storage or wattage options show as chips on the cards.

### 4.3 The metafields Khujut reads

Metafields are extra fields on a product. Create them in `Settings`, `Custom data`, `Products`, with the namespace and key shown here. Then fill them in on each product.

| Metafield | Type | What it does |
|---|---|---|
| `khujut.specs` | Multi-line text, list of single line text, or JSON | The specifications table. One `Label: value` per line. A line with no colon starts a group, for example `Battery`. |
| `khujut.key_features` | List of single line text, or multi-line text | Up to six feature tiles. One per line, written `Title \| detail`. The icon is picked from the words. |
| `khujut.in_box` | List of single line text, or multi-line text | The "In the box" list, and the parts count in the readout. |
| `khujut.box_image` | File (image) | A photo of the box contents. |
| `khujut.warranty` | Single line text | The warranty title, for example "2-year warranty". Also a spec column. |
| `khujut.warranty_details` | Rich text | The warranty terms for this product. |
| `khujut.battery` | Single line text | Battery life, for tables and the home spec table. |
| `khujut.connectivity` | Single line text | Bluetooth, Wi-Fi, ports. The first key spec in tables. |
| `khujut.captions` | Multi-line text | One caption per photo, in the same order as the photos. |

A short example of `khujut.specs`:

```
Audio
Drivers: 40 mm dynamic
Noise cancelling: Hybrid ANC, 4 mics
Battery
Play time: 40 h (30 h with ANC)
Fast charge: 5 min for 4 h
```

But you do not need them all on day one. A product with no `khujut.specs` still gets a table, from a "Specifications" heading in its description, then from the brand, SKU, type, weight and barcode. If a value does not apply, write "Not applicable" or leave it empty. Khujut shows a quiet dash and drops a row that no product fills.

### 4.4 Description headings

You can also keep everything in the description. Khujut splits it at Heading 3 titles and moves each part to its place:

- "Specifications" or "Tech specs" goes to the specifications chapter.
- "In the box" or "Included" goes to the box chapter.
- "Warranty" goes to the warranty chapter.
- "Shipping" or "Returns" goes to the shipping tab.

### 4.5 New and Sale tags

Each product card shows one tag only, in this order: Sold out, then Sale, then New. New shows on products tagged `new`, and on products created within the days set in `Theme settings`, `Product cards`, `Show New for products created within`. Set it to 0 if you want New only where you added the tag. That helps when you import a whole catalogue on one day.

### 4.6 Collections

Give each collection a short description and, if you have one, an image. A collection with no image shows a tray of its first four products instead.

Each collection can have its own spec columns. Create a collection metafield `khujut.spec_columns` (single line text) and write the keys separated by commas, for example `khujut.battery, weight`. Section 6 explains the columns.

### 4.7 Menus, pages and the journal

- **Main menu.** The header numbers each item: 01, 02, 03. Keep it to five or six items. Put your collections under the first one and they open as image tiles.
- **Footer menus.** One or two menus, for shop links and help links.
- **Pages.** Make Contact, About, FAQ and Shipping and returns. Set the FAQ page to the `faq` template in `Online Store`, `Pages`, `Theme template`.
- **Journal.** Buying guides and explainers sell gear. Tag each post with a topic, because the topics panel is built from those tags. To show products beside a post, link to them in the text, or fill the article metafield `khujut.products` (list of products).

## 5. The product page: an instrument panel

Shoppers make up their minds here. On a wide screen it has three columns. On the left is a readout of the key specs. In the middle is the viewer with its photos. On the right is the control panel where the shopper chooses and buys. Below them is the spec sheet, in numbered chapters.

The section is `Product information`, in the editor on any product.

### 5.1 The top of the page

[![Khujut product page: the readout column, the photo viewer and the control panel with the Sale tag and stock box](images/product-top-en.jpg)](images/product-top-en.jpg)

- **The readout column.** It shows the first lines of `khujut.specs`, the number of parts in the box (it links to that chapter) and an `All specifications` link. Turn it off with `Show the readout column`. `Key specs in the readout` sets how many lines it shows. Blocks with `Placement` set to `Readout column` are added under it.
- **The viewer.** Photos with a counter ("01 / 02") and the caption from `khujut.captions`. Thumbnails sit in a row underneath. `Gallery layout` switches to `Two columns` or `Single column`. With `Show only the selected colour's images` on, picking Black shows only the black photos.
- **The control panel.** It holds the blocks you add to the section: `Title` (with brand and SKU), `Price`, `Variant picker` and `Buy buttons`. A separate `Stock status` block is there if you want a stock line higher up, with its own `Low stock warning at` and `Delivery note`. The price shows a yellow Sale tag when there is a compare-at price.
- **The stock box.** Under Add to cart, the `Buy buttons` block shows the stock state with a coloured light (in stock, only a few left, available to order or sold out), then short lines for dispatch, delivery and returns, and the warranty from `khujut.warranty`. The dispatch, delivery and returns lines are theme texts with the demo store's rates, such as "US $8, free from $70, express $15". Change them to your own in `Online Store`, `Themes`, `...`, `Edit default theme content`: search for "Orders before 2 pm" and for "free from".

Add to cart is the only filled button. Buy it now is an outline, so the shopper never has two loud buttons fighting.

### 5.2 The spec sheet

[![Khujut spec sheet: the Sheet contents jump bar beside the Key features tiles and the grouped specifications table](images/product-sheet-en.jpg)](images/product-sheet-en.jpg)

Below the panel, every block with `Placement` set to `Spec sheet below` becomes a numbered chapter: 01 Overview, 02 Key features, 03 Specifications and so on. The jump bar on the left lists them and marks the chapter being read. Turn it off with `Show spec sheet jump bar`.

- `Key features` shows tiles from `khujut.key_features`. If the product has none, it shows the four features you type into the block, each with an `Icon`, `Title` and `Text`.
- `Specifications` shows the table. `Rows before "Show all"` keeps a long table short. `Add brand, SKU, type, weight and barcode` adds those rows at the end. `Fallback specifications` is for products that have no spec metafield.
- `Description` is the product text, without the parts moved to other chapters.

### 5.3 The box, the warranty and delivery

[![Khujut product chapters: In the box with numbered parts, Warranty and support, and the Shipping and returns tab](images/product-box-en.jpg)](images/product-box-en.jpg)

- `In the box` lists the parts from `khujut.in_box`, numbered 01, 02, 03. Add `khujut.box_image` for a photo of the contents.
- `Warranty and support` shows the warranty title and text, a support line with a link, and a link to your returns policy. `khujut.warranty` and `khujut.warranty_details` replace the block's text for one product.
- `Collapsible tab` with `Content source` set to `Shipping and returns` shows the shipping part of the description and links your shipping and refund policies. Say only what the stock box does not already say, such as international rates or how a return works.

### 5.4 Compare and related products

The `Compare button` block adds a Compare line to the panel. Shoppers can put up to three products side by side. The list is kept only in their browser.

[![Khujut Works with list: related products as a release log table with SKU, key spec, price and Add](images/product-works-en.jpg)](images/product-works-en.jpg)

Under the page, the `Related products` section shows products Shopify picks as related. With `Layout` set to `Release log (table)`, each one is a row with its SKU, key spec and price, and an Add button. Products with options get an option list next to Add. Fill in `Eyebrow text` and `Heading`, for example "Same bench" and "Works with".

### 5.5 Gift cards

[![Khujut gift card page: the card drawn as a datasheet figure, the value buttons and the email delivery note](images/gift-card-en.jpg)](images/gift-card-en.jpg)

A gift card product keeps two columns and skips the device chapters. It has no Buy it now button and no delivery rows, and it never shows as sold out. Pick the values as variants, for example $10, $25, $50 and $100.

## 6. Collections as comparison tables

A shopper choosing between five speakers wants to read across a row. Khujut shows each collection as a table: one product per row, one spec per column. The section is `Product grid`, in the editor on any collection.

[![Khujut collection page: the readout bar, the Table and Cards switch, spec columns and the Add and Compare buttons on each row](images/collection-en.jpg)](images/collection-en.jpg)

### 6.1 The readout bar

Across the top: the collection title, the number of items, the number of brands (only when there is more than one), and From, the lowest price. A small Fig. cell at the end shows the collection image. Turn the parts off with `Show readout`, `Show collection image` and `Show collection description`.

### 6.2 The table

Each row has the photo, the SKU and name, the spec columns, the price and a Buy cell. The Buy cell has Add (with an option list for products with options) and a `Compare` check box. Click Part or Price at the top to sort. The head row stays in view while the shopper scrolls.

Set the columns in `Spec column 1` to `Spec column 4`. Write a metafield as `namespace.key`, such as `khujut.battery`, or one of `vendor`, `type`, `weight` or `sku`. Leave a column empty to hide it. The defaults are connectivity, battery and warranty. A collection with its own `khujut.spec_columns` metafield uses that list instead.

### 6.3 Filters and long lists

[![Khujut All products list: the parts tray in the Fig. cell, the filter sidebar, products per page and sortable headers](images/collection-all-en.jpg)](images/collection-all-en.jpg)

- Filters come from the free Search & Discovery app. On screens 1200 px and wider they sit in a sidebar next to the table. On smaller screens they open in a drawer. Turn them on with `Enable filtering`.
- Lists under 12 products hide the filters and the per-page choice, because there is nothing to narrow down. Filter groups with only one choice are hidden too.
- `Products per page` sets the page size. `Let shoppers choose how many products to show` adds the per-page list.
- `Pagination` can be `Sheet 1 of 3` (the default), numbered pages, a `Load more button` or `Infinite scroll`.
- `Show colour bar` turns a colour filter into a row of swatch links.

### 6.4 Cards for browsing

[![Khujut collection in Cards view: one tag per card, the key spec line and the colour keys](images/collection-cards-en.jpg)](images/collection-cards-en.jpg)

Some shoppers want pictures. The Table / Cards switch above the list gives them a card grid, and the choice is remembered. Set the starting view in `Default view`, and hide the switch with `Show the Table / Cards switch`. On phones every list shows spec cards.

### 6.5 Comparing side by side

[![Khujut compare drawer: two speakers side by side with every spec row and the Show differences only box](images/compare-en.jpg)](images/compare-en.jpg)

Ticking `Compare` on two or three rows opens a small tray at the foot of the page. Its button opens the compare drawer, which lines up the spec tables. `Show differences only` hides the rows where both products agree. Turn the check boxes off with `Show Compare check boxes`.

### 6.6 The collections index

[![Khujut collections list page: an index of categories with numbers, descriptions, product counts and From prices](images/collections-index-en.jpg)](images/collections-index-en.jpg)

The page that lists all collections (`/collections`) is an index: number, photo, name, description, item count and the lowest price. The section is `Collections list page`.

## 7. Search: the console

People in this niche often search by model number or a spec. Khujut makes search easy to find and quick to read.

### 7.1 Search as you type

[![Khujut search dialog: typing usb shows suggestions, matching products with prices and a See all results link](images/search-dialog-en.jpg)](images/search-dialog-en.jpg)

The header search field opens a search dialog. As the shopper types, it suggests searches and shows matching products with their prices. Before anything is typed it shows popular searches. Set them in `Theme settings`, `Search`, `Popular searches`, separated by commas, for example "Headphones, Chargers, Smartwatch". `Enable search suggestions` turns the live results on or off.

### 7.2 The results page

[![Khujut search results: the query console, the numbered Result type index and products as a spec table](images/search-results-en.jpg)](images/search-results-en.jpg)

The results page opens with a dark console that holds the query. Beside the results, a numbered index lets the shopper pick All, Products, Articles or Pages, with a count on each. Products show as rows of the same spec table as collections. Articles and pages show as a dated list. The section is `Search results`. Its `Spec column 1` to `Spec column 3` work like the collection columns.

### 7.3 When nothing is found

[![Khujut empty search: the 0 results line, Try: chips from popular searches and a table of parts to start with](images/search-empty-en.jpg)](images/search-empty-en.jpg)

With no results, the console prints "0 results", lists the popular searches as "Try:" chips, and shows a five-row table of products. By default these are your newest products. Choose a best sellers collection in `Suggested collection when nothing is found` and the table shows that instead.

## 8. The home page, cell by cell

The home page of the demo store runs in this order. Each part is a section you can move, hide or delete. Click a section on the left of the editor to open its settings.

### 8.1 Console hero

[![Khujut Console hero: the product on a dark stage with its Fig. 1 caption, the copy panel and four readout cells](images/home-stage-en.jpg)](images/home-stage-en.jpg)

A full-width dark stage. Your product stands in the middle with a "Fig. 1" caption that shows its name and price. A light panel at the lower corner holds the headline and two buttons. A column of readout cells runs down the other edge.

- `Product` chooses what stands on the stage. Leave it empty and Khujut uses the first product with a photo. `Image` replaces the photo, and a cut-out on a plain background looks best.
- `Eyebrow text`, `Heading`, `Text`, `Button label` and `Second button label` fill the panel.
- Each `Readout` block is one cell, with a `Value` and a `Label`, for example "2 yr" and "Warranty, up to". Four fit well.
- `Stage position` moves the panel to the other side.

### 8.2 Category dock

[![Khujut Category dock: numbered collection rows with a photo and the number of products in each](images/home-dock-en.jpg)](images/home-dock-en.jpg)

Your main categories as numbered rows, each with a small photo and its product count. Add one `Collection` block per category. Empty blocks fill themselves from your own collections. `Show product count` and `Show View all link` can be turned off.

### 8.3 Product rail as a release log

[![Khujut New in release log: date added, SKU, key spec, price and an option list with Add on each row](images/home-log-en.jpg)](images/home-log-en.jpg)

The `Product rail` section shows products from a collection as a table, like the release notes of a device. Each row has the date added, SKU, photo, name, key spec and price, with Add on the end. Shoppers can add to cart without leaving the home page.

- `Layout` can be `Release log (table)`, `Grid` or `Scrolling row`.
- `First column of the release log` shows the `Date added`, a `Rank (order of the collection)` or `None`.
- `Collection` and `Products to show` choose the products. With no collection it shows your newest.

### 8.4 Anatomy

[![Khujut Anatomy section: numbered pins on a headphone photo matched to the numbered callout list](images/home-anatomy-en.jpg)](images/home-anatomy-en.jpg)

One device with numbered pins on its photo, and a matching list beside it. A shopper who points at a line sees its pin light up. Choose an `Image`, or a `Product` to use its photo. Each `Callout` block is one pin, with a `Heading`, `Text`, and `Pin across` and `Pin down` to place it in percent from the top left corner.

### 8.5 Spec table

[![Khujut Spec table: three products compared row by row, the Top pick column and a dash where a spec does not apply](images/home-spec-en.jpg)](images/home-spec-en.jpg)

Up to four products in columns, with a spec on each row. Pick the products in `Products`, or a `Collection`. Each `Spec row` block is one row. Its `Source` is a `Product metafield` (write the key in `Metafield`, for example `khujut.battery`) or a built-in value: `Price`, `Vendor`, `Product type`, `Availability`, `Weight` or `SKU`. `Highlight the first product` marks it as the top pick. A spec that does not apply shows a dash, and the `Note` under the table can say so.

### 8.6 Content canvas

[![Khujut Content canvas: a framed warranty message in signal yellow with a heading and a button](images/home-band-en.jpg)](images/home-band-en.jpg)

A free section for a short message. Add `Heading`, `Text`, `Button`, `Image` or `Group` blocks and stack them, or set `Layout` to `Two columns`. The demo uses it in the yellow scheme for the warranty promise.

### 8.7 Shop by setup

[![Khujut Shop by setup: Home office, On the move and Create and record cards with three product photos each](images/home-setups-en.jpg)](images/home-setups-en.jpg)

Cards for the way people use their gear, such as home office, travel or video. Each `Setup` block has an `Icon`, `Heading`, `Text` and `Collection`, and shows three product photos from it with the count. The cards get the letters A, B and C.

### 8.8 Product spotlight

[![Khujut Product spotlight: one product with its photos, a grid of key specs and the full buy form](images/home-spotlight-en.jpg)](images/home-spotlight-en.jpg)

One product with its photos, price, a small spec grid and the full buy form. Each `Spec row` block adds a cell, from a metafield or a built-in value. The cells update when the shopper picks another variant.

### 8.9 A second log and the sign-up panel

[![Khujut More to explore log that ranks products 07 to 10, above the Sign-up panel for release notes](images/home-explore-en.jpg)](images/home-explore-en.jpg)

The demo has a second `Product rail`, "More to explore". `Skip the first products` is set to 6, so it starts where "New in" stops and never repeats it. Its first column shows the rank.

The `Sign-up panel` collects emails. Shopify adds them to your customers with email marketing accepted. Fill in `Heading`, `Text` and `Note`.

## 9. The title row: header and announcement

### 9.1 The header

[![Khujut header: the store name cell, the numbered menu, the search field and the cart cell under the announcement bar](images/header-en.jpg)](images/header-en.jpg)

The header is a row of ruled cells: the store name with a "SPEC SHEET" label, the numbered menu, the search field, the language picker, account and the cart with its count. The `Header` section controls it.

- `Layout` is `Datasheet row of cells` by default. Six other layouts are there if you want a simpler bar.
- `Logo` and `Logo width on desktop` set an image logo. Without one, the `Text logo` (or the store name) is used.
- `Sticky header` can stay `Always visible`, `Show when scrolling up` or be `Not sticky`.
- `Search style` is a `Search bar` or an `Icon`. On narrow desktops the bar folds into a square search key, so the menu is never cut off.
- `Show language selector` and `Show country/region selector` add the pickers.

### 9.2 The menu index

[![Khujut menu index: numbered menu items with the Shop panel open on collection image tiles](images/navigator-en.jpg)](images/navigator-en.jpg)

Clicking a menu item that has sub-items opens the navigator. It lists the menu with numbers on the left, and the open item's collections as image tiles on the right. `Show the Shop navigator button` and `Navigator button label` control the button. `Quick link menu` adds a row of links under the header.

### 9.3 The announcement bar

The dark strip above the header. Add one `Message` block per line, each with `Text`, a `Link` and an `Icon`. `Display` can be `Static`, `Rotating fade` or `Marquee`. Keep each message short so it fits one line on a phone, for example "Free US delivery over $70".

## 10. Colours, type and the Arabic font

### 10.1 Colour schemes

Open `Theme settings`, `Colors`. Khujut has six schemes. In the demo they are used like this:

| Scheme | Background | Text | Button | Used for |
|---|---|---|---|---|
| Scheme 1 | #F4F5F2 paper | #15181B graphite | #0A6A4C PCB green | Pages, header |
| Scheme 2 | #0E2A24 deep green | #E8F1ED | #7FE0B8 mint | Stage, announcement, sign-up, footer |
| Scheme 3 | #E7EAE5 grey | #15181B | #15181B graphite | Anatomy, spotlight, related products |
| Scheme 4 | #F6D32D signal yellow | #15181B | #15181B | The warranty band |
| Scheme 5 | #FFFFFF white | #15181B | #0A6A4C | The spec table |
| Scheme 6 | #15181B graphite | #F4F5F2 | #F6D32D | Spare dark scheme |

To change a colour:

1. Click a scheme to open it.
2. Change `Background`, `Text`, `Accent and links`, `Button` or `Button label`.
3. Check the sections that use it. Each section picks its scheme in its own `Color scheme` setting.

For a quick change, `Theme settings`, `Style`, `Palette` has ready colour sets, among them Bench, Circuit, Signal, Synth, Graphite, Arctic, Volt, Copper, Mono and High contrast. A palette replaces schemes 1 and 3. Choose `Custom (use the colour schemes)` to go back to your own.

Keep one strong button colour. Khujut uses PCB green for buying and yellow only for tags and small highlights.

### 10.2 Type

In `Theme settings`, `Typography`:

- `Heading font` is Archivo by default.
- `Body font` is IBM Plex Sans.
- `Spec label font (mono)` is IBM Plex Mono. It sets the small labels, SKUs, prices in tables and readouts.
- `Heading size` and `Body size` scale them.

`Style`, `Font pairing` has ready pairs that use fonts already on the shopper's device, so nothing extra loads. `Custom (font pickers)` uses the three pickers above.

### 10.3 The Arabic font

On the Arabic store Khujut uses Cairo, a clear Arabic typeface that ships with the theme. It replaces the heading, body and mono fonts for Arabic letters only, so model names and numbers like "USB-C" or "65 W" keep the Latin fonts. You do not need to set anything.

### 10.4 Shape and spacing

`Style` also holds `Corners` (sharp in the demo), `Button style`, `Product card style`, `Spacing` and `Animations`. `Layout`, `Page width` sets how wide the content runs.

## 11. The cart and free delivery

### 11.1 The cart drawer

[![Khujut cart drawer: the free delivery gauge with the amount left, a cart line with its SKU and the Check out button](images/cart-drawer-en.jpg)](images/cart-drawer-en.jpg)

Add to cart opens a drawer from the side. Each line shows the photo, name, SKU, quantity and price. At the foot sits the summary with the Check out button.

The free delivery gauge has ten segments that light up as the order grows. It says "Add $25.00 more for free delivery", then "Free delivery unlocked for this order". To turn it on:

1. Check your free rate in `Settings`, `Shipping and delivery`, for example free over $70.
2. In `Theme settings`, `Cart`, set `Free delivery threshold` to the same amount, 70.

The gauge only reads this setting. If the two amounts differ, the gauge and the checkout will disagree. Set 0 to hide it. It also hides for shoppers who pay in another currency.

Other settings in `Theme settings`, `Cart`:

- `Cart type` is `Drawer` or `Page`.
- `Enable order note` adds a note field. It is off in the demo because the store does not offer gift notes.
- `Show suggestions in the empty cart drawer` and `Suggested products` fill an empty drawer.

### 11.2 The cart page

[![Khujut cart page: the parts list head, one cart line, the free delivery gauge and the Check out button](images/cart-page-en.jpg)](images/cart-page-en.jpg)

The cart page lists the order like a parts list, with the summary and the gauge beside it. The section is `Cart`. `Show secure checkout note` adds a line under the button. Under `Empty cart`, `Show product suggestions` lists products when the cart is empty.

### 11.3 Match the checkout

The checkout is not part of the theme. Make it match in `Settings`, `Checkout`, `Customize`:

- Background #F4F5F2, text #15181B, buttons #0A6A4C with white text.
- Order summary background #E7EAE5, form fields white with a #545B62 border.
- Headings in Archivo, body in IBM Plex Sans, square corners.

Some Shopify plans limit what you can change there.

## 12. Support pages and the journal

### 12.1 Contact

[![Khujut contact page: the support desk form with the device field and topic dropdown, the checklist and the links menu](images/contact-en.jpg)](images/contact-en.jpg)

The contact page works like a support desk. On the left is the form. On the right is a dark column with opening hours, a checklist of what to include, and a menu of links. The section is `Contact form`.

- Add fields as blocks: `Name field`, `Email field`, `Phone field`, `Order number field`, `Device field`, `Topic dropdown`, `Message field` and `Consent checkbox`. Each has `Label`, `Placeholder`, `Required` and `Width`.
- `Topic dropdown`, `Topics` takes a comma list, for example "Order, Return, Setup help, Warranty".
- In the side column: `Status label`, `Opening hours`, `Address`, `Show support checklist` and `Links menu`.

**Your email address.** Set it once in `Theme settings`, `Brand assets`, `Store contact email`. It then shows on the contact page and in the footer. Leave it empty and no address shows, and the form still works. Messages go to the email in `Settings`, `General`.

### 12.2 FAQ, About and other pages

[![Khujut FAQ page: the title with its reference line and a numbered contents list built from the questions](images/faq-en.jpg)](images/faq-en.jpg)

Normal pages use the `Page` section. They open with a title and a reference line, and the text runs in a narrow column. The FAQ and About pages add a numbered contents list from the page's Heading 2 titles. Write each question as a Heading 2 and the list builds itself. Set `Width` to `Wide` for long tables.

### 12.3 The journal

[![Khujut journal page: the Topics panel with counts, the Latest post and the date, topic and read time cells](images/journal-en.jpg)](images/journal-en.jpg)

The blog page reads like a knowledge base. A Topics panel with counts and a Years panel sit on the left. Posts are rows with a photo, a cell grid of date, topic and read time, the title, a short excerpt and Read. The newest post is first and marked Latest. The section is `Blog posts`. `Show topics`, `Show excerpt` and `Posts per page` control it.

### 12.4 A post

[![Khujut blog post: numbered contents from the headings, the meta grid, the Fig. 1 photo and Products in this article](images/article-en.jpg)](images/article-en.jpg)

A post has three columns on a wide screen. On the left, a numbered contents list from the post's Heading 2 titles. In the middle, the title, a grid of date, author, read time and section count, the photo with a "Fig. 1" caption, and the text. On the right, "Products in this article" with Add buttons. The products come from links in the text, then from the article metafield `khujut.products`. On phones the contents fold under the title and the products move to the end. The section is `Blog post`.

### 12.5 The 404 page

[![Khujut 404 page: the error readout, a search field and popular collections above You may like](images/not-found-en.jpg)](images/not-found-en.jpg)

A wrong address shows a readout with the status and the address that failed, a search field, popular collections and products. The section is `Page not found`. Choose the products in `Collection`.

## 13. The footer: the title block

[![Khujut footer: service perk cells, menu blocks, the facts row of store, currency, language and year, and payment icons](images/footer-en.jpg)](images/footer-en.jpg)

At the foot of an engineering drawing sits the title block, a grid of facts about the sheet. Khujut's footer works the same way.

- `Service perk` blocks make a strip of cells at the top, each with an `Icon`, `Title` and `Text`. `Show perk cells on product pages` is off by default, because the product page already lists delivery, returns and warranty in the stock box.
- `Menu`, `Text` and `Newsletter` blocks fill the columns. The labels "Sheet 2", "Sheet 3" are added for you.
- The facts row shows the store, currency, language and year, and the email when `Store contact email` is set.
- `Show payment icons`, `Show policy links`, `Show social icons` and the selectors are at the end. Social links go in `Theme settings`, `Social media`.

## 14. Arabic and other languages

Khujut ships with English and Arabic for every word the theme writes: buttons, labels, messages and the editor. Your own content, such as product titles, descriptions, metafields and collection names, needs translating once.

1. In `Settings`, `Languages`, add Arabic and publish it.
2. Install the free Translate & Adapt app and translate your products, collections, pages, menus and metafields. Spec metafields can be translated too.
3. Text you typed into theme sections, such as headings and readouts, is translated there as well, under `Online Store`, `Theme`.

Model names, ports and units like "USB-C", "Wi-Fi 6" or "65 W" can stay in Latin letters. Khujut keeps them on one line inside Arabic text.

Shopify's live search does not work on the Arabic store. There the search dialog shows only your popular searches, and Enter opens the full results page.

## 15. On a phone

Most shoppers will see the store on a phone, so Khujut rearranges each page for the small screen.

[![Khujut on a phone: the two-row header with Cart and Menu cells, the full-width search field and the stage](images/m-home-en.jpg)](images/m-home-en.jpg)

The header has two rows: the name with Cart and Menu cells, then a full-width search field.

[![Khujut phone header folded while scrolling: the search row tucks away and a search key appears](images/m-folded-en.jpg)](images/m-folded-en.jpg)

Once the shopper scrolls, the search row folds away and a search key appears in the top row.

[![Khujut phone menu: numbered menu items with the country and language pickers at the foot](images/m-menu-en.jpg)](images/m-menu-en.jpg)

[![Khujut collection on a phone: each product as a spec card with its specs in two columns and Add](images/m-collection-en.jpg)](images/m-collection-en.jpg)

Tables turn into spec cards, one per row, with the specs in two columns.

[![Khujut product page on a phone: the control panel with price, variants, Add to cart and the stock box](images/m-product-en.jpg)](images/m-product-en.jpg)

[![Khujut spec sheet on a phone: the sticky row of chapter numbers above the specifications table](images/m-sheet-en.jpg)](images/m-sheet-en.jpg)

On the product page the readout cells form a 2 by 2 grid, and the chapter numbers become a sticky row that follows the shopper down the sheet.

[![Khujut cart drawer on a phone: the free delivery gauge, the cart line and Check out](images/m-cart-en.jpg)](images/m-cart-en.jpg)

Every control on a phone is at least 44 px tall, so it is easy to tap.

## 16. When something looks wrong

**Products show as sold out in some countries.** Open `Settings`, `Markets`. A country in a market without your catalogue or without shipping sees your products as unavailable. Add those countries to your main market, and give them a shipping rate in `Settings`, `Shipping and delivery`.

**A product says sold out but you have stock.** The stock must sit at a location that fulfils online orders. Check `Settings`, `Locations`.

**The free delivery gauge is missing.** `Free delivery threshold` in `Theme settings`, `Cart` must be above 0, and the shopper must be paying in your store currency.

**The specifications table only shows brand and SKU.** The product has no `khujut.specs` metafield and no "Specifications" heading in its description. Add one of them.

**A spec column is empty for every product.** Check the key in `Spec column 1` to `Spec column 4`. It must match the metafield key letter for letter, for example `khujut.battery`, not `battery`.

**The readout says 00 parts in the box.** Fill `khujut.in_box` or add an "In the box" heading to the description.

**Every product says New.** You created the products less than 30 days ago. Set `Show New for products created within` to 0 and tag the real new ones `new`.

**No filters on a collection.** Filters show on lists of 12 products or more. Install Search & Discovery and add the filters there.

**No products beside a blog post.** Link to the products in the post, or fill `khujut.products` on the article.

**English words on the Arabic store.** Translate that text in Translate & Adapt, or clear the setting so the theme's own Arabic shows.

**Contact messages don't arrive.** Check the sender email in `Settings`, `General` and look in your spam folder.

## 17. Help, updates and changes

Help is free and best effort. Write through https://zeronkit.com or to info@zeronkit.com. Updates come when they are needed, with no fixed schedule. Each one is listed here and in `CHANGELOG.md` inside the zip.

### Changelog

**1.0.0 (26 November 2026)**: first public release. Before release the theme went through two rounds of store reviews and a round of page layouts. It includes the product page as an instrument panel with a readout column and a numbered spec sheet, collections and search as comparison tables with a Cards switch and a compare drawer, release log tables on the home page, the free delivery gauge, the knowledge base journal and three-column posts with their products, the `Store contact email` setting, one tag per product card, a description for every page for search engines, and Arabic for every theme text.
