# Changelog

All notable changes to the Khujut theme by ZeronKit.

## 1.0.1 (2026-11-26)

A patch after the owner's review of all six ZeronKit stores on 26 November 2026. The review found four things missing in every store: a favicon, a share picture on pages without a photo, structured data for lists and posts, and a few phone tap targets under 44 px. The design does not change.

### Added

- **Favicon and home screen icon.** Theme settings > Brand assets > Favicon now gives a 32 px browser icon and a 180 px apple-touch-icon (the image is cropped square). *Why:* the review found no icon in browser tabs or on phone home screens.
- **Default share image** setting in Theme settings > Brand assets (1200 x 630 px). Every page now has og:image and twitter:image: the page's own image (product, collection, blog post), else the Default share image, else the brand logo. *Why:* links to the home page, About, Contact, FAQ, the policies and the journal were shared without a picture.
- **Structured data for lists and posts.** Collection pages describe themselves as a CollectionPage with an ItemList of the products shown. The journal is a Blog with its posts. Blog posts use BlogPosting with the author, the dates, the image, the publisher and the blog. Product, BreadcrumbList, Organization and WebSite data stay as they were. *Why:* search engines had no data for collections and the journal, and posts were marked as a plain Article.

### Fixed

- **Tap targets on phones.** Text links in page copy (Shipping and Returns, About), in the store policies and the "Continue shopping" link on the cart page now have a 44 px tap area. The extra area is invisible padding, so the text, the underline and the line spacing do not move. *Why:* the review counted links of 20 px and 15 px height.

### How to update

1. In Online Store > Themes, duplicate your current theme as a backup.
2. Upload the new zip (Add theme > Upload zip file). It arrives unpublished.
3. Copy your settings across in the editor, as listed for 1.0.0, and set the two new images:
   - Theme settings > Brand assets > Favicon: a square image, at least 180 x 180 px.
   - Theme settings > Brand assets > Default share image: 1200 x 630 px, for pages with no image of their own.
4. Preview the home, a collection, a product, the journal, a post and the cart in both languages, then publish.

## 1.0.0 (2026-11-26)

First public release. It includes a second round of fixes from four store reviews. Those reviews found the same problems in several stores and a few problems only in this one. It also gives the theme page layouts of its own: products are rows and columns of specs, panels sit side by side like instruments, and navigation reads like a numbered index.

### Added

- **Comparison table** on collection pages: each product is a row with its photo, name and SKU, up to four spec columns, the price, Add (with an option list when the product has variants) and a Compare check box that feeds the compare tray. The Name and Price headers sort the list. A Table / Cards switch brings back the card grid. Spec columns are set in the section (a metafield such as khujut.battery, or vendor, type, weight, sku), and a collection can set its own in the metafield khujut.spec_columns. *Why:* every ZeronKit store used the same title band, toolbar and card grid; a spec table suits an electronics store.
- **Release log** layout for product rails and for "Works with" on product pages: a table with the date added (or a rank), SKU, photo, name, key spec, price and Add.
- **Readout column** on product pages, with the first key specs, the number of parts in the box and a jump to all specs. Blocks can be placed in it (placement "Readout column").
- **Products in this article** panel on blog posts, from the products linked in the post and the article metafield khujut.products.
- **page.faq template**, so the FAQ page can change apart from About.
- **Sheet pagination** ("Sheet 1 of 3" between Previous and Next) for collections, search and the blog.
- **Free delivery gauge** in the cart drawer and on the cart page. Ten signal segments fill up as the order gets closer to the free delivery amount. The gauge shows "Add $X more for free delivery", then a done message, in English and Arabic. Set the amount in Theme settings > Cart > Free delivery threshold. *Why:* reviewers asked for real progress towards free delivery, using the store's actual threshold.
- **Store contact email** setting in Theme settings > Brand. It is empty by default. When it is filled in, the address appears on the contact page and in the footer facts row. When it is empty, no address shows and the contact form still works. *Why:* the theme vendor's address was showing as the store's address.
- **Sale tag beside the price** on product pages, in the same style as the tag on product cards. *Why:* the sale was only announced to screen readers.
- **Skip the first products** setting for product rails. The home page's "More to explore" rail now continues where "New in" stops. *Why:* the two rails showed the same products.
- **Show perk cells on product pages** footer setting, off by default. *Why:* warranty, delivery and returns were repeated three times on product pages.
- **Parts tray** in the collection banner. A collection without its own image shows its first four products as numbered plates. *Why:* collections were borrowing the same headphone photo.
- **Meta description on every template**, with fallbacks from the collection, product, article or page and from the store, written in the page's language. Product pages also get BreadcrumbList structured data. *Why:* SEO.

### Changed

- **Page layouts** (each page now looks like this store only):
  - **Collection:** a one-line readout bar (title, items, brands, from price and a small Fig. cell), the filter sidebar beside the comparison table, a sticky head row, and spec cards on phones.
  - **Search:** the query console on top, the result types as a numbered index beside a spec table of products and a dated log of articles and pages. No results prints a status line, "Try:" command chips and five parts to start with.
  - **Product:** an instrument panel of three columns (readout, the viewer with thumbnails under it, the control panel), then the spec sheet with a sticky vertical jump bar that marks the chapter being read. On phones the jump bar is a sticky row of chapter numbers.
  - **Home hero:** one full-width dark stage with the product in the centre and its Fig. 1 caption, the copy panel over the lower corner and a column of readout cells along the edge.
  - **Home rails:** New in shows the newest six as a release log; the second rail continues the log with a rank.
  - **Blog:** a knowledge base, a sticky topics panel with counts and the years beside the posts as horizontal spec cards; the newest post is the first row, marked Latest.
  - **Article:** a document of three columns, numbered contents from the post's headings, the text with a Fig. 1 photo, and the products panel.
  - **Phone header:** two rows, the name with Cart and Menu cells, then a full-width search field that folds into a search key when the page scrolls.
  - *Why:* the owner's rule is that every store is completely different from the other five on every page. A layout review found the collection, product, search, hero, product row, blog and article pages shared one skeleton across the six stores.
- **Header:** the menu always keeps its full width. On narrow desktops the search field folds into a square search key. *Why:* "Support" was cut off at 1280px.
- **Product page:**
  - The figure plate stays in view beside a longer control panel, and the plate is shorter on tablets.
  - Buy it now is an outline button, so Add to cart is the one loud action.
  - Key features and warranty moved into the numbered chapters below the panel. The stock box keeps only the short delivery, returns and warranty facts.
  - *Why:* there was a large empty gap beside the gallery, and the same facts were repeated in the panel, the tabs and the footer.
- **Badges:** each card shows one tag, in the order Sold out, Sale, New. New shows for products tagged "new" or created within the set number of days (30 by default; set 0 to use the tag only).
- **Lists:**
  - Lists with fewer than 12 products hide the Filter button, the filter sidebar and the per-page choice.
  - Filter groups with fewer than two choices are left out.
  - The filter sidebar opens only from 1200px wide. Below that, filters open in the drawer.
- **Collection banner:** the FROM figure is now worked out from the collection's products. Gift cards are left out.
- **Announcement:** fits on one line on phones, with shorter messages and a smaller mono size.
- **Touch targets:** every visible control on phones is at least 44px. On phones, product cards show two colour keys and a +N count.
- **Home hero:** the photo is larger on its plate, and the dark band is shorter.
- **Articles:** the lead photo uses a fixed 16:9 crop, at most 65% of the screen height. Reading time rounds up and counts words across line breaks.
- **Spec values:** values that say "not applicable" are treated as empty. Comparison rows that no product fills are dropped.
- **Search fields:** the placeholder is shorter, so it fits at 390px in English and Arabic.
- **404 page:** the readout shows "404" on its own.
- **Phone menu button:** now named "Menu" for screen readers.

### Fixed

- The cart now shows each line price once. The unit price appears only for quantities above one.
- Cart photos are 110 to 116px.
- Product pages no longer show a "Shipping calculated at checkout" line next to the delivery box.
- Gift card pages have no Buy it now button and no delivery rows, and gift cards never show as sold out on cards.
- Breadcrumbs wrap instead of being cut off mid-word.
- Decorative image copies have an empty alt, and real photos keep their descriptive alt.
- Footer section titles use the full text colour.
- Arabic feature titles get the right icons, and the Arabic colour name for "natural" is recognised.
- The product section is back under Shopify's Liquid complexity limit, and theme check reports 0 offenses.

### How to update

1. In Online Store > Themes, duplicate your current theme as a backup.
2. Upload the new zip (Add theme > Upload zip file). It arrives unpublished.
3. Copy your settings across in the editor:
   - Theme settings > Cart > Free delivery threshold: use the same amount as your free rate in Settings > Shipping and delivery.
   - Theme settings > Brand > Store contact email.
   - Your logo, colours and section texts.
   - Collection section: the spec columns. Optional: a collection metafield khujut.spec_columns (single line text, for example "khujut.battery, weight").
   - Blog posts: optional article metafield khujut.products (list of products) for the Products in this article panel.
   - Pages: assign the FAQ page to the page.faq template (Online Store > Pages > FAQ > Theme template).
4. Preview the home, collection, product, cart, blog, article, contact and 404 pages in both languages, then publish.

---

## القسم العربي

### الإصدار 1.0.1 (2026-11-26)

إصدار تصحيحي بعد مراجعة المالك لمتاجر ZeronKit الستة في 26 نوفمبر 2026. وجدت المراجعة أربعة أمور ناقصة في كل المتاجر: أيقونة الموقع، وصورة المشاركة في الصفحات التي لا صورة لها، والبيانات المنظمة للقوائم والمقالات، وبعض أهداف اللمس على الهاتف أصغر من 44 بكسل. التصميم لم يتغير.

#### إضافات

- **أيقونة الموقع وأيقونة الشاشة الرئيسية.** إعداد إعدادات القالب > عناصر العلامة التجارية > أيقونة الموقع يعطي الآن أيقونة 32 بكسل للمتصفح وأيقونة apple-touch-icon بمقاس 180 بكسل (تُقص الصورة مربعة). *السبب:* لم تظهر أي أيقونة في تبويبات المتصفح ولا على الشاشة الرئيسية للهاتف.
- **صورة المشاركة الافتراضية** في إعدادات القالب > عناصر العلامة التجارية (1200 × 630 بكسل). لكل صفحة الآن og:image وtwitter:image: صورة الصفحة نفسها (منتج أو مجموعة أو مقال)، وإلا صورة المشاركة الافتراضية، وإلا شعار العلامة. *السبب:* روابط الصفحة الرئيسية ومن نحن والتواصل والأسئلة الشائعة والسياسات والمدونة كانت تُشارك بلا صورة.
- **بيانات منظمة للقوائم والمقالات.** صفحات المجموعات من نوع CollectionPage مع ItemList بالمنتجات المعروضة، والمدونة من نوع Blog مع مقالاتها، والمقالات من نوع BlogPosting مع الكاتب والتواريخ والصورة والناشر والمدونة. بيانات المنتج ومسار التنقل والمنظمة والموقع باقية كما هي. *السبب:* لم تكن لمحركات البحث بيانات عن المجموعات والمدونة، وكانت المقالات من نوع Article عام.

#### إصلاحات

- **أهداف اللمس على الهاتف.** روابط النص في الصفحات (الشحن والإرجاع، من نحن) وفي سياسات المتجر ورابط "متابعة التسوق" في صفحة السلة صار لها مساحة لمس 44 بكسل. المساحة الإضافية حشوة غير مرئية، فلا يتحرك النص ولا الخط تحته ولا تباعد الأسطر. *السبب:* وجدت المراجعة روابط بارتفاع 20 و15 بكسل.

#### طريقة التحديث

1. من المتجر الإلكتروني > القوالب، انسخ قالبك الحالي احتياطيًا.
2. ارفع الملف المضغوط الجديد. يصل القالب غير منشور.
3. انقل إعداداتك في المحرر كما في الإصدار 1.0.0، وأضف الصورتين الجديدتين:
   - أيقونة الموقع: صورة مربعة لا تقل عن 180 × 180 بكسل.
   - صورة المشاركة الافتراضية: 1200 × 630 بكسل، للصفحات التي لا صورة لها.
4. عاين الرئيسية ومجموعة ومنتجًا والمدونة ومقالًا والسلة باللغتين، ثم انشر القالب.

### الإصدار 1.0.0 (2026-11-26)

أول إصدار عام. يضم جولة ثانية من الإصلاحات بعد مراجعة أربعة متاجر. وجدت المراجعات مشكلات تكررت في عدة متاجر، وبعض المشكلات الخاصة بهذا المتجر وحده. ويمنح القالب أيضًا تخطيطات صفحات خاصة به: المنتجات صفوف وأعمدة من المواصفات، واللوحات متجاورة كأجهزة القياس، والتنقل يُقرأ كفهرس مرقّم.

#### إضافات

- **جدول المقارنة** في صفحات المجموعات: كل منتج صف فيه صورته واسمه ورمزه وحتى أربعة أعمدة للمواصفات والسعر وزر الإضافة (مع قائمة الخيارات للمنتجات متعددة الخيارات) ومربع "قارن" الذي يملأ شريط المقارنة. عناوين الاسم والسعر ترتّب القائمة. ويعيد مفتاح "جدول / بطاقات" شبكة البطاقات. تُضبط أعمدة المواصفات من إعدادات القسم، ويمكن لكل مجموعة أن تحدد أعمدتها في حقل التعريف khujut.spec_columns.
- **سجل الإصدارات** لأشرطة المنتجات ولقسم "يعمل مع" في صفحة المنتج: جدول فيه تاريخ الإضافة (أو الترتيب) والرمز والصورة والاسم والمواصفة الأساسية والسعر وزر الإضافة.
- **عمود القراءات** في صفحة المنتج: أول المواصفات الأساسية وعدد القطع في العلبة ورابط لكل المواصفات. ويمكن وضع الكتل فيه.
- **لوحة "منتجات في هذا المقال"** في المقالات، من المنتجات المذكورة في المقال ومن حقل التعريف khujut.products.
- **قالب page.faq** لصفحة الأسئلة الشائعة، لتتغير مستقلة عن صفحة "من نحن".
- **ترقيم الأوراق** ("الورقة 1 من 3") في المجموعات والبحث والمدونة.
- **مؤشر التوصيل المجاني** في درج السلة وصفحة السلة. تمتلئ عشر خانات كلما اقترب الطلب من حد التوصيل المجاني. يعرض المؤشر عبارة "أضف X ليصبح التوصيل مجانيًا"، ثم رسالة تأكيد عند بلوغ الحد. يُضبط المبلغ من إعدادات القالب > السلة > حد التوصيل المجاني.
- **إعداد البريد الإلكتروني للمتجر**، وهو فارغ افتراضيًا. إذا ملأته ظهر العنوان في صفحة التواصل وفي بيانات التذييل. وإذا تركته فارغًا لا يظهر أي عنوان، ويبقى نموذج التواصل متاحًا.
- **علامة التخفيض بجانب السعر** في صفحة المنتج، بنفس شكلها على بطاقات المنتجات.
- **إعداد "تخطي أول المنتجات"** لأشرطة المنتجات، حتى لا يكرر شريط "المزيد لتستكشفه" منتجات شريط "وصل حديثًا".
- **إعداد لإظهار خانات المزايا في صفحات المنتجات**، وهو مطفأ افتراضيًا.
- **صينية القطع** في رأس المجموعة التي ليس لها صورة: تعرض أول أربعة منتجات منها بدل استعارة صورة مجموعة أخرى.
- **وصف ميتا لكل القوالب**، مع بديل من محتوى الصفحة نفسها، بلغة الصفحة. وتحصل صفحات المنتجات على بيانات مسار التنقل المنظمة (BreadcrumbList).

#### تغييرات

- **تخطيطات الصفحات** (كل صفحة صارت خاصة بهذا المتجر):
  - **المجموعة:** شريط قراءات في سطر واحد، ثم شريط التصفية الجانبي بجانب جدول المقارنة، مع صف عناوين ثابت، وبطاقات مواصفات على الهاتف.
  - **البحث:** لوحة الاستعلام في الأعلى، وأنواع النتائج كفهرس مرقّم بجانب جدول المنتجات وسجل مؤرخ للمقالات والصفحات. وعند عدم وجود نتائج يظهر سطر الحالة وأزرار "جرّب:" وخمس قطع للبدء بها.
  - **المنتج:** لوحة أجهزة من ثلاثة أعمدة (القراءات، والصور مع المصغرات تحتها، ولوحة الشراء)، ثم ورقة المواصفات مع شريط قفز عمودي ثابت يميّز الفصل المقروء. وعلى الهاتف يصير شريط القفز صفًا ثابتًا من أرقام الفصول.
  - **الواجهة الرئيسية:** منصة داكنة بعرض الصفحة كله، المنتج في وسطها مع تسمية "شكل 1"، ولوحة النص فوق ركنها السفلي، وعمود خانات القراءات على طرفها.
  - **أشرطة المنتجات:** "الجديد" يعرض أحدث ستة منتجات كسجل إصدارات، والشريط الثاني يكمل السجل بالترتيب.
  - **المدونة:** قاعدة معرفة، لوحة مواضيع ثابتة مع الأعداد والسنوات بجانب المقالات كبطاقات مواصفات أفقية، وأحدث مقال هو الصف الأول بعلامة "الأحدث".
  - **المقال:** وثيقة من ثلاثة أعمدة، فهرس مرقّم من عناوين المقال، والنص مع صورة "شكل 1"، ولوحة المنتجات.
  - **ترويسة الهاتف:** صفّان، الاسم مع خانتي السلة والقائمة، ثم حقل بحث بعرض الشاشة يُطوى إلى زر بحث عند التمرير.
  - *السبب:* قاعدة المالك أن يختلف كل متجر تمامًا عن المتاجر الخمسة الأخرى في كل صفحة.
- **الترويسة:** القائمة تحتفظ بعرضها الكامل دائمًا، ويتحول حقل البحث إلى زر مربع على الشاشات الأضيق.
- **صفحة المنتج:**
  - تبقى صورة المنتج ظاهرة بجانب لوحة الشراء الأطول، وتقصر الصورة على الأجهزة اللوحية.
  - زر "اشترِ الآن" صار بإطار فقط، ليبقى "أضف إلى السلة" الزر البارز الوحيد.
  - انتقلت المزايا الرئيسية والضمان إلى الفصول المرقمة أسفل اللوحة، حتى تُذكر كل معلومة مرة واحدة.
- **العلامات:** علامة واحدة لكل بطاقة، بالترتيب: نفدت الكمية، ثم التخفيض، ثم جديد. تظهر علامة "جديد" للمنتجات التي تحمل الوسم new، أو التي أُضيفت خلال عدد الأيام المحدد (30 يومًا افتراضيًا).
- **القوائم:**
  - تختفي أزرار التصفية والشريط الجانبي واختيار عدد المنتجات في الصفحة إذا قل عدد المنتجات عن 12.
  - تُحذف مجموعات التصفية التي فيها أقل من خيارين.
  - لا يظهر الشريط الجانبي للتصفية إلا من عرض 1200 بكسل.
- **رأس المجموعة:** يُحسب رقم "يبدأ من" من أسعار منتجات المجموعة، دون بطاقات الهدايا.
- **شريط الإعلانات:** صار في سطر واحد على الهاتف.
- **أهداف اللمس:** كل عنصر ظاهر على الهاتف لا يقل عن 44 بكسل.
- **الواجهة الرئيسية:** صورة المنتج أكبر على لوحتها، والشريط الداكن أقصر.
- **المقالات:** الصورة الرئيسية بقص ثابت 16:9، وارتفاعها لا يتجاوز 65% من الشاشة. وقت القراءة يُقرَّب للأعلى.
- **المواصفات:** القيم التي تقول "لا ينطبق" تُعامَل كأنها فارغة.
- **حقول البحث:** نص إرشادي أقصر يتسع للحقل باللغتين.
- **صفحة 404:** تعرض "404" وحدها.
- **زر القائمة على الهاتف:** اسمه "القائمة" لقارئات الشاشة.

#### إصلاحات

- صار سعر كل بند يظهر مرة واحدة في السلة.
- صور السلة بين 110 و116 بكسل.
- لم يعد سطر "الشحن يُحسب عند الدفع" يظهر بجانب صندوق التوصيل.
- صفحات بطاقات الهدايا بلا زر "اشترِ الآن" ولا أسطر توصيل، ولا تظهر بطاقات الهدايا كأنها نفدت.
- مسار التنقل ينتقل إلى سطر جديد بدل أن تُقطع الكلمات.
- الصور الزخرفية بنص بديل فارغ، والصور الحقيقية تحتفظ بوصفها.
- عناوين التذييل صارت بلون النص الكامل.
- فحص القالب يعطي 0 ملاحظات.

#### طريقة التحديث

1. من المتجر الإلكتروني > القوالب، انسخ قالبك الحالي احتياطيًا.
2. ارفع الملف المضغوط الجديد. يصل القالب غير منشور.
3. انقل إعداداتك في المحرر:
   - حد التوصيل المجاني: نفس مبلغ السعر المجاني في إعدادات الشحن.
   - البريد الإلكتروني للمتجر.
   - الشعار والألوان ونصوص الأقسام.
   - أعمدة المواصفات في قسم المجموعة، وحقل التعريف khujut.spec_columns للمجموعات إن أردت.
   - حقل التعريف khujut.products للمقالات إن أردت لوحة المنتجات.
   - اربط صفحة الأسئلة الشائعة بقالب page.faq.
4. عاين الصفحات الرئيسية باللغتين، ثم انشر القالب.
