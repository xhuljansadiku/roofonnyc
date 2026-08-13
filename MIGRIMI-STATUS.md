# RoofOnNYC — Migrimi WordPress → Next.js — STATUSI

> Përditësoje këtë skedar sa herë mbyllet një pikë. Para launch-it, çdo kuti duhet të jetë ✅ ose e shënuar qëllimisht si "s'do bëhet".

**Përditësuar së fundi:** 2026-08-04

**Struktura:** të gjitha materialet burimore (backup WP, sitemap-e, CSV, schema, GTM, robots) janë te `wp-material/`. Imazhet e shkarkuara nga siti live do të futen po aty (`wp-material/wp-uploads/`) pas përfundimit të shkarkimit. Rrënja e projektit mbetet për Next.js.

---

## ❌ ÇFARË NA MUNGON AKOMA (bllokuese ose në pritje)

- [ ] **GA4 Measurement ID (G-XXXXXXX)** — kërkuar nga klienti me email; jeton brenda GTM container-it. S'na bllokon ndërtimin (GTM-ja mjafton), por duhet verifikuar PARA launch-it që GA4 po merr të dhëna.
- [ ] **Google Search Console access** — kërkuar nga klienti me email. Duhet për: submit sitemap i ri, monitorim indeksimi pas launch-it.
- [x] ~~Imazhet nga siti live~~ ✅ **U SHKARKUAN** (2026-07-19): 465 skedarë / 336 MB në `wp-material/wp-uploads/` (2025 + 2026). Të gjitha imazhet reale u morën; 29 referencat e munguara janë artefakte LiteSpeed/variante inekzistente (lista: `wp-material/referenca-stale-404.txt`). 788 referenca të vjetra 2017–2022 ishin mbetje demo Elementor — s'ekzistojnë në server, s'na duhen.
- [ ] **Kodi i widget-it Trustindex** — vendimi u mor (✅ live widget), por duhet embed code i ri nga llogaria Trustindex e klientit (ose e rikrijojmë falas me Google Place ID e biznesit).
- [ ] **⚠️ GHL Inbound Webhook — KRITIKE PARA LAUNCH-IT** — formulari tani është NATIVE (jo iframe): dërgon te `/api/lead`, që përcjell te GoHighLevel përmes webhook-ut. Duhet: në llogarinë GHL të klientit → Automation → Create Workflow → Trigger "Inbound Webhook" → kopjo URL-në → vendose si `GHL_LEAD_WEBHOOK_URL` në env të hostingut (shih `.env.example`). TEST para launch-it: submit real → kontakti shfaqet në GHL.
- [x] **Email njoftimi (Resend) ✅ aktivizuar dhe testuar (2026-08-13, `4db3aaf`)** — `/api/lead` dërgon paralelisht edhe email direkt te `roofonweb@gmail.com` (shih `lib/site.ts` → `EMAIL`), i pavarur nga GHL (Promise.allSettled — njëri s'e bllokon tjetrin). Llogaria Resend u krijua, `RESEND_API_KEY` u vendos lokalisht (`.env.local`, s'commit-ohet), test real lokal → email mbërriti te roofonweb@gmail.com (konfirmuar nga useri). Dërgohet ende nga sandbox `onboarding@resend.dev` (domain roofonnyc.com pa verifikuar akoma te Resend, deliverability më e ulët) — pasi të verifikohet domain-i, cakto `RESEND_FROM_EMAIL` (p.sh. `Roof On NYC <leads@roofonnyc.com>`).
- [ ] **Vendos `RESEND_API_KEY` (+ `GHL_LEAD_WEBHOOK_URL`) te env i prodhimit** — llogaria e hosting-ut (Vercel, e shtyrë qëllimisht nga useri, s'është krijuar ende) duhet krijuar dhe env vars vendosur para launch-it.

## ✔️ VENDIME TË MARRA (2026-07-19)

- **Dizajni:** i ri, modern — ruhet brandi (logo, ngjyra, përmbajtje), jo kopje piksel-për-piksel e Elementor-it
- **Testimonials:** widget Trustindex live (reviews live nga Google, si në sitin e vjetër)
- **Formulari:** iframe embed GoHighLevel (Form ID ekzistues) — native form me API mbetet si përmirësim i mëvonshëm

## ✅ ÇFARË KEMI (verifikuar më 2026-07-19)

- [x] Backup DB i plotë (`db.gz` → 171 MB SQL, prefix `wpih_`) — përmbajtja, Elementor JSON, gjithçka
- [x] Struktura e URL-ve — sitemap-et Yoast (≈32 faqe, ≈20 postime, 6 kategori, 1 author)
- [x] SEO titles + meta descriptions — **në tabelën `wpih_yoast_indexable`** (CSV-ja ka vetëm titles — mos e përdor si burim kryesor)
- [x] Schema homepage (Yoast): WebPage, WebSite, Organization, BreadcrumbList, ImageObject
- [x] GTM Container ID: `GTM-NN9KXN54` (+ snippet i plotë në `Google Tag Manager.txt`)
- [x] GoHighLevel form: iframe `https://api.leadconnectorhq.com/widget/form/tPiWvLZuucyZkRf6jX9M`, Form ID `tPiWvLZuucyZkRf6jX9M`, "Roof ON NYC Quote Form" + script `link.msgsndr.com/js/form_embed.js`
- [x] robots.txt aktual: `user-agent: *` / `disallow:` bosh / `crawl-delay: 60` (screenshot)
- [x] Redirects ekzistuese: **konfirmuar që s'ka fare** — duhen vetëm nëse ndryshojmë URL gjatë migrimit
- [x] Alt text: 25 imazhe me alt në DB (`_wp_attachment_image_alt`) — pjesa tjetër duhen shkruar të reja

## 📋 PUNË QË S'KA FILLUAR AKOMA (plani, Hapi 2+)

- [x] Plani i detajuar i punës (Hapi 2) — u paraqit; vendimet kryesore u morën (shih "Vendime")
- [x] Setup Next.js ✅ (2026-07-19): Next 16.2.10, App Router, TS, Tailwind 4, `trailingSlash: true` — build OK
- [x] Integrimi GTM ✅ — `GTM-NN9KXN54` në `app/layout.tsx` (script + noscript); GA4 verifikohet në pre-launch
- [x] **Faza 2 — Nxjerrja e përmbajtjes ✅ (2026-07-19):** 35 faqe + 17 postime (52/52 publish) të nxjerra nga db.sql në `content/` (pages/, posts/, alt-text.json, index.json). Elementor JSON i konvertuar në listë widget-esh të pastra (heading/tekst/imazh/buton); postimet me HTML të plotë + kategori. GHL iframe + Google Maps embed të kapura te contact-us. Shënim: `/home/` në WP servirej si `/` (front page statik); `/blog/` është listing dinamik pa përmbajtje.
- [x] **Faza 3 — Ndërtimi i faqeve ✅ (2026-07-19):** 63 rrugë statike, build OK. Header (nav + dropdown services + telefon CTA), Footer (services + 18 zona + company), dizajn i ri (e kuqja e brandit + slate). Template: PageTemplate (hero + seksione nga widget-et e migruara), PostTemplate (artikull i plotë), blog/ + category/[slug] listing. Verifikuar në server real: titles/descriptions Yoast 1:1, GTM, GHL iframe te contact.
- [x] Migrimi metadata SEO ✅ — çdo faqe merr title + description nga `wpih_yoast_indexable`; postimet pa description marrin excerpt nga vetë teksti. **Mbeten 4 faqe pa description** (blog/ ka një të shkruar minimal; contact-us/, gallery/, thank-you/ pa fare) — për t'u kuruar në pre-launch.
- [x] Formulari GoHighLevel ✅ — `components/GhlForm.tsx` (iframe + form_embed.js), renderohet automatikisht kudo ku faqja e vjetër e kishte (contact-us + faqet me formular inline).
- [ ] Schema markup: homepage (5 llojet ekzistuese + **LocalBusiness/RoofingContractor** — e re) + faqet e lokacioneve me `areaServed`
- [ ] Formulari GoHighLevel (vendos: iframe embed vs native form + API)
- [ ] Redirect mapping 301 (vetëm për URL që ndryshojnë, nëse ka)
- [ ] Alt text për të gjitha imazhet (25 ekzistuese nga DB + të rejat)
- [ ] Testimonials (sipas vendimit lart)
- [x] robots.txt i ri ✅ — `app/robots.ts`, pa crawl-delay + sitemap.xml dinamik me të 52 URL-të (`app/sitemap.ts`)
- [x] **Homepage bespoke redesign ✅ (2026-07-21):** `/` s'kalon më nga auto-renderer-i gjenerik (WidgetRenderer) — `components/Home.tsx` i dedikuar, ndërtuar vetëm me tekst real nga `content/pages/home.json` (+ tekstet "Six Reasons" të rikuperuara nga `db.gz`, që s'ishin kapur në ekstraktimin e Fazës 2 — shih `title_text_b`/`description_text_b` te flip-box widgets). Foto reale pune nga `wp-material/wp-uploads` (jo stock): hero = rooftop deck me skyline Manhattan-i. Paleta e brand-it (`--color-brand-*` te `globals.css`) u përditësua me vlerat e sakta të nxjerra me pixel-sampling nga logo (600=#AA1018, 800=#690B0C) + `--color-ember` (#E8383A) si theks. **Testimonials është hequr përkohësisht nga homepage** — mbetet i varur nga embed code i Trustindex (shih bllokuesin lart); mos shto testimonials të rreme. Faqet e tjera (services/, lokacionet, blog) mbeten ende me PageTemplate/WidgetRenderer gjenerik — nuk u prekën.
- [x] **CRO/UX pass ✅ (2026-07-21):** klienti solli një brief CRO (charcoal+amber, before/after slider, cost estimator, neighborhood map, video testimonials). U rikonciliua me realitetin — dokumentuar si artifact "UX/UI Blueprint" (jo skedar në repo, publikuar në sesionin e Claude). Nga ai blueprint, u zbatuan pjesët "zero input":
  - `--color-amber` (#F26522) + `--color-amber-ink` te `globals.css` — theks urgjence, i ndarë nga e kuqja e brandit (jo CTA kryesor)
  - `components/StickyMobileBar.tsx` — shirit fiks poshtë vetëm mobile (<640px): Call 24/7 (e kuqe) + Free Quote (amber), lidhur në `app/layout.tsx` (site-wide)
  - Badge "24/7 Emergency" te `components/Header.tsx` trust bar (mbështetur nga FAQ real: "emergency roof repair team... available 24/7")
  - `components/Counter.tsx` — numrat e stats (2.5k/84/12+/05) animohen nga 0 kur hyjnë në ekran (IntersectionObserver, zero libra)
  - **Before/After real** — seksion i ri "Flat Roofs & Brownstones" në Home.tsx, mes About dhe Services: 3 çifte before/after **gjetur në arkiv** (`public/wp-content/uploads/2026/03/Blank-2-Grids-Collage-{1,2,6}.png` — koleksione të gatshme nga puna reale e Roof On, jo stock Unsplash siç ishte planifikuar fillimisht). Teksti real nga `content/pages/flat-roof-installation-repair.json` (përmend "brownstones in Park Slope").
  - Link real "See our reviews on Google" te fundi i seksionit "Why Us" → `google.com/maps?cid=18255031662204915150` (CID i nxjerrë nga Place ID real në embed-in e vjetër të hartës te contact-us.json) — jo yje/recensione të shpikura, thjesht portë reale drejt Google.
  - Ikonat e "Standard Working Process" (Group-38390..93) u rritën h-16→h-20 + `w-auto` (aspect ratio i saktë, s'shtrembërohen më).
  - **Neighborhood coverage ✅ (2026-07-22):** seksion i ri "Where We Work" në Home.tsx (mes Services dhe Why Us) — 18 faqet reale të lokacioneve grupuar në 6 rajone (Brooklyn HQ, Queens, Manhattan, Staten Island, Long Island, New Jersey), secili areal një pill i klikueshëm drejt faqes reale.
  - **Gallery lightbox ✅ (2026-07-22):** `components/Lightbox.tsx` (klikim → modal fullscreen, prev/next, Escape/arrow keys, counter). Lidhur te "Latest Projects" në homepage + rregulluar `/gallery/` (widget-i "gallery" i Elementor-it ishte bosh më parë — tani shfaq të njëjtat 6 foto reale me lightbox). Verifikuar me build + Playwright (klikim, navigim, mbyllje, s'ka console errors).
  - **Vendimi u mor: PO ✅ (27 korrik, `6c24375`)** — të 9 faqet e shërbimit u rindërtuan bespoke (hero foto reale, ndarje shërbimi, FAQ, galeri before/after), e njëjta gjuhë dizajni si homepage; u zëvendësua auto-renderer-i gjenerik. Rrugës u rregulluan edhe disa bug përmbajtjeje të trashëguar nga WP (FAQ e gabuar te Rooftop Deck, markup i rrjedhur ChatGPT UI në 2 faqe, seksion Shingle Roof i papërshtatshëm te Flat Roof). Faqet e **lokacioneve** mbeten qëllimisht me PageTemplate/WidgetRenderer gjenerik (përmbajtja e tyre është historia reale e biznesit e nxjerrë nga WP, jo filler AI — shih [[roofonnyc-content-editorial-pass]]).
  - **Mobile fix + Back to Top ✅ (28 korrik, `673a5ea`)** — H1-i mbivendosej/dilte jashtë ekranit në telefona të ngushtë (homepage + faqet bespoke të shërbimeve); u ul minimumi i clamp-it + `break-words`/`min-w-0` + `overflow-x: hidden` global si rrjetë sigurie. Shtuar buton global "Back to Top" (shfaqet pas scroll, mbi shiritin sticky mobil).
  - **Pastrim shtesë i 4 gushtit ✅ (`df88ccd` + `debc773`)** — hequr `&mdash;/&ndash;` entities të mbetura në Home/About pas pastrimit të parë të vizave; zëvendësuar ~15+ referenca fotosh stock (shkretëtirë, tjegull evropiane, shtëpi CGI, shtëpi periferike gjenerike) me foto reale nga jobsite-t e Roof On, në homepage dhe disa faqe lokacioni/blog.
  - **2 bug të vegjël të gjetur pas pastrimit të 4 gushtit, u rregulluan (2026-08-04):** tekst mbetje "Humanize 132 words" në fund të një paragrafi te `elmhurst-ny.json`; linku "Call or text" te postimi `how-much-does-roof-replacement-cost` shkonte gabimisht te një URL `claude.ai/chat/...` në vend të `tel:+19297204223`.
  - **4 foto të thyera u gjetën dhe u rregulluan (2026-08-04, raportuar nga useri "s'ka foto" te `/services/` dhe `/blog/`):** (1) `services.json` karta #3 "Roof Inspections & Maintenance" kishte `src` absolut `https://roofonnyc.com/img/hero-rooftop.jpg` — `localizeUrl()` në `lib/content.ts` lokalizon vetëm path-et `/wp-content/*`, jo `/img/*`, kështu që mbeti si URL e plotë drejt domain-it LIVE të WP-së ku ai path s'ekziston → 404. Rregullim: hequr origin-i, mbeti relative `/img/hero-rooftop.jpg`. Po në atë kartë, buton-i "Call Now" kishte `tel: (929) 720-4223v` (një "v" e mbetur në fund) — hequr. (2) 2 postime blogu (`functional-requirements-of-roof.json`, `roofing-material-warranties-matter-more-than-price.json`) s'kishin fare fushën `featured_image` (jo bosh — mungonte krejt) → karta e tyre te `/blog/` renderohej pa imazh fare (shih `PostCard.tsx` — `{img && ...}`). Iu shtuan foto reale nga arkivi (`Shingle Roof Installation & Repair/20250501_083007.jpg` dhe `Flat Roof Installation & Repair/20260420_141101.jpg`, të papërdorura gjetkë). (3) `waterproofing-queens-ny.json` referonte `Foundation Waterproofing Service/20260319_143441.jpg`, skedar që s'ekziston në atë dosje (ekziston vetëm te dosjet e Commercial/Flat Roof, filename i përsëritur nga import-i i fotove) → zëvendësuar me foto reale ekzistuese në dosjen e duhur (`20260620_143120.jpg`). **Shënim për herën tjetër:** `content/pages/commercial-roofing-services.json` ka gjithashtu një referencë të thyer (`eee.avif`), por s'prek asgjë live — ai skedar është "orfan", faqja `/services/commercial-roofing-services/` renderohet nga `lib/service-content.tsx` bespoke që nga 27 korriku, jo më nga ky JSON. Verifikuar gjithçka me skanim skriptesh (çdo `src`/`featured_image` në `content/` kundrejt skedarëve në `public/`) + `npm run build` (64 rrugë, pa gabime).
  - **Editorial pass — heqja e vizave em/en-dash ✅ (2026-08-04):** hequr çdo `—`/`–` nga teksti i dukshëm i sitit (Home, About, service-content.tsx, komponentët e formularit, 19 faqe lokacioni + 13 postime blogu) — zëvendësuar me presje/pikë/dy-pika sipas kontekstit, dhe intervalet numerike (`20–30 vjet`, `$300–$700`) me vizë të thjeshtë ASCII. Rishkruar edhe disa "reasons/values" gjenerike në Home/About që tingëllonin si AI (shih memory-në `roofonnyc-content-editorial-pass`). **Mbetet për t'u rregulluar** (jashtë qëllimit të kësaj here, u pa rrugës): (1) `elmhurst-ny.json` ka tekst mbetje "Humanize 132 words" në fund të një paragrafi; (2) postimi `how-much-does-roof-replacement-cost` ka linkun "Call or text" që shkon gabimisht te një URL `claude.ai/chat/...` në vend të `tel:`.
- **Design review + fixes ✅ (2026-07-25):** review live me Playwright (screenshots reale desktop+mobile) zbuloi 2 probleme, të dyja u rregulluan:
  - **Logo bug fix** — `fulllogo_transparent_nobuffer.png` (wordmark-i raster "ROOF ON") kishte "speed lines" dekorative që bëheshin "zhurmë"/mjegull në madhësinë e header-it (40px) pas `invert` filter. U zëvendësua me: `public/img/roofon-icon.png` (vetëm ikona "R", cropped e pastër nga po ai file burimor) + tekst HTML "ROOF ON" në fontin display (Anton) — i mprehtë në çdo madhësi. Ndryshuar te `components/Header.tsx` dhe `components/Footer.tsx`.
  - **Before/After curation** — seksioni kishte 25 çifte (50 foto) si mur i vetëm, tani rendor: **6 të kuruara** (shingle repair, flat roof + skyline Manhattan, skylight, brownstone me krew, 2 transformime deck-i) + buton **"Show N More Projects"** që zbulon pjesën tjetër (19) client-side. Logjika e kurimit + alt text specifik për secilën te `lib/before-after.ts`; komponent i ri `components/BeforeAfterGallery.tsx` (wrap mbi `Lightbox`).
  - Testimonials mbetet i shtyrë me qëllim te fundi i procesit (varet nga Trustindex embed — shih bllokuesin lart); klienti konfirmoi renditjen: logo → before/after → testimonials.
  - **Hero photo fix ✅ (2026-07-25)** — foto e sfondit të hero-it (`Group-38397.jpg`) ishte vetëm 454×278px burim, e shtrirë ~5-8x → dukej e mjegullt/pixelated (raportuar nga klienti). Zgjidhje: në `wp-material/wp-uploads/2026/03/` ekziston një arkiv fotosh reale me rezolucion shumë të lartë (4000×3000 deri 4242×4236 — burimet origjinale nga të cilat u ndërtuan before/after-et), të papërdorura ende. U gjet e njëjta skenë (deck + skyline Manhattan) në `project-7.jpg` (4242×4236, gjysma "after" pa etiketë teksti), u krop-ua në `public/img/hero-rooftop.jpg` (2101×1950) dhe u zëvendësua te `components/Home.tsx`. **Shënim për të ardhmen:** shumica e fotove të vjetra WP (`Rectangle-4xx.webp`, `Group-3839x.jpg`, ~450×280px) janë OK për kartat e vogla të shërbimeve, por s'duhen përdorur kurrë si sfond full-bleed — për çdo foto të re "hero-size", kontrollo fillimisht `wp-material/wp-uploads/2026/03/` para se të kërkosh nga klienti.

## 🚀 PRE-LAUNCH CHECKLIST (mos u nis pa këto)

- [ ] Test i çdo URL-je të vjetër → përgjigjet 200 ose 301 drejt faqes së duhur
- [ ] GTM firing + GA4 merr të dhëna (Tag Assistant / Realtime)
- [ ] Test formulari GHL — submission mbërrin në GoHighLevel + faqja `/thank-you/`
- [ ] Validim schema me Rich Results Test (homepage + 2-3 faqe lokacionesh)
- [ ] Performance check (Lighthouse / PageSpeed)
- [ ] robots.txt i ri live + sitemap i ri i submit-uar në Search Console (kërkon aksesin ↑)
- [ ] Verifikim manual: telefoni `(929) 720-4223`, adresa, orari — të njëjta kudo (faqe + schema)
