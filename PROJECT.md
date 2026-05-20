# We Love Albania — Dokumentacion i Projektit

> Dokument i gjeneruar nga analiza e plotë e codebase-it. Përditësohet manualisht kur ndryshon struktura e projektit.

---

## Përmbledhje

**We Love Albania** është një platformë turistike premium për Shqipërinë — faqe marketingu dhe rezervimi me fokus në qytete, hotele dhe kulturë. Brandi: **WE LOVE ALBANIA**.

Projekti është krijuar fillimisht në **Google AI Studio**:
- Link AI Studio: https://ai.studio/apps/a67675a7-0ffb-4e9c-b821-5cf0f557fb09
- Metadata: `metadata.json` — emër "We Love Albania", përshkrim platformë turizmi

**Natyra aktuale:** SPA e plotë frontend, me të dhëna statike në TypeScript. Pa backend, pa API reale, pa integrim AI/Maps në kod (edhe pse varësitë janë instaluar).

---

## Stack teknologjik

| Shtresë | Teknologji | Version (approx.) |
|--------|------------|-------------------|
| Frontend | React | ^19.0.1 |
| Gjuha | TypeScript | ~5.8.2 |
| Build | Vite | ^6.2.3 |
| Stilizim | Tailwind CSS | ^4.1.14 (`@tailwindcss/vite`) |
| Routing | React Router DOM | ^7.15.1 |
| Animacione | Motion (Framer Motion) | ^12.23.24 |
| Ikona | Lucide React | ^0.546.0 |

### Varësi të instaluara por **jo të përdorura** në `src/`

| Paketë | Qëllimi i deklaruar | Status në kod |
|--------|---------------------|---------------|
| `@google/genai` | Gemini AI API | ❌ Asnjë import/thirrje |
| `@vis.gl/react-google-maps` | Google Maps | ❌ Asnjë përdorim |
| `express` | Server backend | ❌ Nuk ekziston `server.js` ose API routes |
| `dotenv` | Variabla mjedisi | ❌ Vetëm në konfigurim AI Studio |

### Skedarë konfigurimi

| Skedar | Përshkrim |
|--------|-----------|
| `vite.config.ts` | React + Tailwind; alias `@` → root; `GOOGLE_MAPS_PLATFORM_KEY` në `define`; HMR mund të çaktivizohet me `DISABLE_HMR=true` |
| `tsconfig.json` | ES2022, `jsx: react-jsx`, path `@/*` → `./*`, `noEmit: true` |
| `index.html` | Titull: "My Google AI Studio App" (mund të përditësohet) |
| `.env.example` | `GEMINI_API_KEY`, `APP_URL`, `GOOGLE_MAPS_PLATFORM_KEY` |
| `metadata.json` | Emër, përshkrim, `MAJOR_CAPABILITY_SERVER_SIDE_GEMINI_API` |
| `netlify.toml` | Build: `npm run build`, publish: `dist/` (hosting Netlify) |
| `public/_redirects` | SPA fallback: `/*` → `/index.html` (kopjohet në `dist/` nga Vite) |

**Netlify / SPA:** Pa `_redirects`, URL si `/cities/elbasan` (refresh ose `<a href>`) kthen 404 nga serveri. Me rregullin e mësipërm, React Router trajton rrugën.

---

## Si ta nisësh projektin

```bash
npm install
npm run dev    # http://localhost:3000 (port 3000, host 0.0.0.0)
npm run build  # prod build → dist/
npm run preview
npm run lint   # tsc --noEmit
npm run clean  # fshin dist dhe server.js
```

**Shënim:** `GEMINI_API_KEY` dhe `GOOGLE_MAPS_PLATFORM_KEY` janë opsionale për momentin — nuk përdoren në kodin aktual.

---

## Struktura e skedarëve

```
we-love-albania/
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── metadata.json
├── README.md
├── netlify.toml
├── .env.example
├── PROJECT.md          ← ky dokument
├── public/
│   └── _redirects      # SPA fallback për Netlify
└── src/
    ├── main.tsx        # Entry: StrictMode + App
    ├── App.tsx         # Router, Navbar, Footer, ScrollToTop
    ├── index.css       # Fontet, @theme Tailwind, animacione
    ├── data/
    │   ├── cities.ts   # 7 qytete
    │   └── hotels.ts   # 12 hotele
    ├── pages/
    │   ├── Home.tsx
    │   ├── Hotels.tsx
    │   ├── HotelDetail.tsx
    │   ├── CityDetail.tsx
    │   └── Contact.tsx
    └── components/
        ├── Navbar.tsx
        ├── Footer.tsx
        ├── CityCard.tsx
        ├── BookingWidget.tsx
        ├── MapSection.tsx
        ├── HotelPricing.tsx
        ├── PropertyTypes.tsx
        ├── BusinessManagement.tsx
        ├── AppDownloadSection.tsx
        └── CultureSection.tsx
```

**Imazhe lokale:** Disa qytete/harta referojnë `/src/assets/images/...` — në analizën fillestare nuk u gjetën skedarë `.png` në repo; shumica e imazheve vijnë nga Unsplash URL.

---

## Routing dhe navigimi

### Rrugët (React Router)

| Rruga | Komponent | Përshkrim |
|-------|-----------|-----------|
| `/` | `Home` | Faqja kryesore me të gjitha seksionet |
| `/hotels` | `Hotels` | Listë hotelesh me filtra dhe kërkim |
| `/hotels/:hotelId` | `HotelDetail` | Detaje hoteli sipas `id` |
| `/cities/:cityId` | `CityDetail` | Detaje qyteti sipas `id` |
| `/contact` | `Contact` | Kontakt + formular |

### `ScrollToTop` (`App.tsx`)

- Kur ndryshon `pathname` → scroll në krye
- Kur ka `hash` në URL → `scrollIntoView` te elementi me atë `id`

### Lidhje navigimi (`Navbar`)

| Emër | Path |
|------|------|
| Home | `/` |
| Hotels | `/hotels` |
| Attractions | `/#attractions` |
| Contact | `/contact` |
| CTA | `/contact` — "Book Your Trip" |

**Problem i njohur:** Linku `/#attractions` nuk ka target në `Home.tsx` — `id="attractions"` ekziston vetëm në `CityDetail.tsx`. Footer ka gjithashtu `#attractions` dhe `#cities`.

---

## Të dhënat statike

### `src/data/cities.ts`

**Interface `CityData`:**
- `id`, `name`, `tagline`, `description`, `heroImage`
- `themeColor?`, `themeBase?` (për ngjyra dinamike)
- `gallery: string[]`
- `attractions: Attraction[]` — name, description, image
- `hotels: Hotel[]` — id?, name, rating, image, price (string, p.sh. "from €120")
- `restaurants: Restaurant[]` — name, cuisine, image
- `beaches?: string[]`
- `coordinates: { lat, lng }`

**7 qytete:**

| ID | Emri | Tagline | themeBase |
|----|------|---------|-----------|
| `saranda` | Saranda | The Pearl of the Ionian Sea | blue |
| `tirana` | Tirana | The Heart of Albania | amber |
| `vlora` | Vlora | Where Two Seas Meet | cyan |
| `gjirokaster` | Gjirokastër | The Stone City | slate |
| `korca` | Korça | The Little Paris of Albania | indigo |
| `elbasan` | Elbasan | The City of Summer | emerald |
| `tepelena` | Tepelena | The Gate of the South | (pa themeBase — default blue) |

**Lidhje hotele ↔ qytet:** Hotelet në listën e qytetit kanë `id` që përputhet me `HOTELS_DATA` në `hotels.ts` (p.sh. Saranda → id `8`, `4`).

**Imazhe hero lokale (referenca):**
- Tirana: `/src/assets/images/tirana_skanderbeg_square_1779178643451.png`
- Vlora: `/src/assets/images/vlora_coastal_view_1779179977577.png`
- Gjirokastër: `/src/assets/images/gjirokaster_old_town_1779180001093.png`
- Korça: `/src/assets/images/korca_cathedral_square_1779180025538.png`

---

### `src/data/hotels.ts`

**Interface `Hotel`:**
- `id`, `name`, `city`, `rating` (numër, p.sh. 9.4), `price` (numër €)
- `image`, `gallery: string[]`, `type`, `description`
- `rooms: { name, guests, price }[]`
- `coordinates: { lat, lng }`

**12 hotele:**

| ID | Emri | Qyteti | Çmim/natë | Tipi |
|----|------|--------|-----------|------|
| 1 | Maritim Marina Bay Resort | Vlora | €150 | Resort |
| 2 | Rogner Hotel Tirana | Tirana | €135 | Luxury |
| 3 | Hotel Boutique Kotoni | Tirana | €115 | Boutique |
| 4 | Santa Quaranta Resort | Saranda | €185 | Resort |
| 5 | The Plaza Tirana | Tirana | €210 | Luxury |
| 6 | Mazarine Hotel | Vlora | €120 | Boutique |
| 7 | Hotel Tradita | Shkoder | €85 | Traditional |
| 8 | Bougainville Bay | Saranda | €145 | Resort |
| 9 | Kulla e Zenel Beut | Gjirokaster | €90 | Guesthouse |
| 10 | Hotel Life Gallery | Korça | €85 | Boutique |
| 11 | Hotel Real | Elbasan | €50 | Business |
| 12 | Hotel Uji i Ftohtë | Tepelena | €45 | Nature |

**Filtra në `/hotels`:** `ALL`, `TIRANA`, `VLORA`, `SARANDA`, `SHKODER`, `GJIROKASTER` — Shkodra dhe Tepelena nuk kanë buton filter të dedikuar (por hotelet ekzistojnë në listë kur filter = ALL).

---

## Faqet — detaje

### `Home.tsx`

**Hero slider:**
- Qytetet: vlora, saranda, elbasan, tirana, korca, gjirokaster (6 nga 7)
- Auto-advance çdo **8 sekonda**
- Kontrolle majtas/djathtas
- Ndryshon CSS variables: `--theme-accent`, `--theme-footer-bg` sipas `themeBase`
- Përmban `BookingWidget` me `currentThemeClass` dinamik

**Seksionet (rendi):**

1. `#hero` — Slider me imazhe hero
2. `#stats` — 4 statistika (Blue Flag Beaches 15+, UNESCO 4, National Parks 14, Years 3000+)
3. `MapSection` — `#map-explorer`
4. `PropertyTypes` — karusel llojesh pronash
5. `HotelPricing` — 6 hotelet e para, karusel horizontal
6. `BusinessManagement` — Holisense (PMS, Channel Manager, Booking Engine)
7. `AppDownloadSection` — promovim app
8. `#cities` — grid 6 `CityCard` (`cities.slice(0, 6)` — Tepelena nuk shfaqet këtu)
9. `CultureSection` — CTA kulturor

---

### `Hotels.tsx`

- Header + search bar (emër ose qytet)
- Filtra qyteti (butona)
- Grid kartash me link te `/hotels/:id`
- Animacione layout me Motion `AnimatePresence`
- Empty state kur nuk ka rezultate

---

### `HotelDetail.tsx`

- Galeri 5 imazhesh (grid)
- Tipi, rating me yje, përshkrim
- Lista dhomash me "Book now" (pa logjikë)
- "Location" — hartë **mock** (background URL Google Maps tiles + pin animuar)
- Sidebar: Check Availability, çmim fillestar, amenities (WiFi, Bath, Parking, A/C)
- 404 nëse `hotelId` nuk gjendet

---

### `CityDetail.tsx`

- Hero 70vh me gradient temë
- Seksione: Overview, Tourist Attractions, Stay (hotele), Eat (restorante), Beaches (nëse ka)
- Sidebar: `BookingWidget` + "Get Free Guide"
- Vendos `--theme-accent` nga `themeBase` i qytetit
- Link hotele → `/hotels/:id` kur ka `hotel.id`

---

### `Contact.tsx`

- Info: hello@welovealbania.al, +355 4 123 4567, Sheshi Skënderbej
- Formular: First Name, Last Name, Email, Message
- Submit → vetëm state lokal `submitted` (pa API)
- Social: Instagram, Facebook, Twitter (href `#`)

---

## Komponentët — detaje

### `Navbar.tsx`

- Fixed top, backdrop blur
- `useScroll` + `useTransform`: background transparent → white, text white → blue (në home), shadow
- Mobile menu me Motion
- Mbyllet automatikisht kur ndryshon route
- Përdor `var(--theme-accent)` për logo dhe CTA

### `Footer.tsx`

- `var(--theme-footer-bg)` dhe `var(--theme-accent)`
- Kolona: Brand, Quick Links, Contact, Newsletter (pa submit logic)
- Copyright dinamik me `new Date().getFullYear()`

### `CityCard.tsx`

- Aspect 4/5, hover scale imazhi
- Link te `/cities/:id`
- Animacion `whileInView` me delay sipas `index`

### `BookingWidget.tsx`

**Props:** `currentThemeClass`, `defaultDestination?`

- Destinacion (input)
- Data: "May 15 - May 22, 2026" (statike)
- Udhëtarë: "2 Adults • 1 Room" (statike)
- Buton "Search Trip" — pa handler

### `MapSection.tsx`

- Layout: majtas hartë 3D, djathtas scroll qytetesh
- Imazh harte: import nga `src/assets/images/albania_stylized_3d_map_1779182790276.png` (Vite e emeton në `dist/assets/` në prod)
- `CITY_COORDS` — pozicione % për markerat (tirana, elbasan, vlora, saranda, gjirokaster, korca)
- `IntersectionObserver` sinkronizon `activeCity` me scroll
- Klik marker → scroll te seksioni i qytetit
- Background seksioni: `#FFD98E`

### `HotelPricing.tsx`

- Shfaq `HOTELS_DATA.slice(0, 6)`
- Karusel horizontal me dots dhe shigjeta
- Link "See all hotels" → `/hotels`

### `PropertyTypes.tsx`

**6 lloje (të dhëna hardcoded):** Hotels, Apartments, Resorts, Villas, Boutique Hotels, Guest Houses — me numra "stays" fictive. Të gjitha linkojnë `/hotels`.

### `BusinessManagement.tsx`

**3 zgjidhje Holisense:**
1. Management PMS
2. Channel Manager
3. Booking Engine

Tekst në anglisht; përshkrim produkte hospitality B2B.

### `AppDownloadSection.tsx`

- Butona App Store / Google Play (pa URL)
- QR placeholder me ikonë
- Kartë floating "-25% in Rome" (tekst jo i përshtatshëm për Shqipërinë — mund të jetë placeholder)

### `CultureSection.tsx`

- Sfond slate-950, citat, buton "Learn More About Our Culture" me `--theme-accent`

---

## Stilizim dhe dizajn

### Fontet (`index.css`)

- **Inter** — `--font-sans` (body)
- **Outfit** — `--font-display` (tituj)
- **Playfair Display** — `--font-serif` (statistika)

### Variabla CSS dinamike

| Variabël | Vendoset nga | Përdoret në |
|----------|--------------|-------------|
| `--theme-accent` | Home slider, CityDetail | Navbar, Footer, butona, akcente |
| `--theme-footer-bg` | Home slider | Footer background |

**themeBase → hex:**

| themeBase | Accent | Footer BG |
|-----------|--------|-----------|
| blue | #2563eb | #020617 |
| amber | #d97706 | #451a03 |
| cyan | #0891b2 | #083344 |
| slate | #475569 | #020617 |
| indigo | #4f46e5 | #1e1b4b |
| emerald | #059669 | #022c22 |

### Animacione custom

- `@keyframes zoom-slow`
- `@keyframes float` + `.animate-float`
- `.hide-scrollbar` — fsheh scrollbar në karusele

### Mobile dhe responsive (2026)

- **Viewport:** `viewport-fit=cover` në `index.html` për notch / safe area; `theme-color` për shfletues mobil.
- **Trupi:** `overflow-x: clip` në `index.css` për të shmangur scroll horizontal nga elemente të gjerë.
- **Navbar:** `padding-top: env(safe-area-inset-top)` që përmbajtja të mos futet nën status bar.
- **Footer:** `padding-bottom` me `max(2rem, env(safe-area-inset-bottom))` për home indicator.
- **MapSection:** nën `lg`, layout kolone me lartësi të lirë (jo `h-screen` i dyfishtë që fshte listën e qyteteve); `IntersectionObserver` me `root: null` në mobile dhe me kolonën scroll në desktop; markerat me sipërfaqe prekjeje më të madhe (`min 44px`).
- **Hero Home:** `100svh`, kontrolle slider me margin nga buzët dhe safe area; tituj dhe stats me `py`/`text` më të përshtatshëm për ekrane të vogla; përshkrimet e statistikave të dukshme pa hover në mobile.
- **Karusela (HotelPricing, PropertyTypes):** gjerësi kartash me `vw` + `max-w` për scroll horizontal të lexueshëm.

### Paleta e përgjithshme

- Sfond kryesor: white / slate-50 / slate-900
- Akcent default: blue-600
- Stil: premium, booking-platform aesthetic, shumë `font-black`, `tracking-widest`, rounded-2xl/3xl

---

## Funksionalitete që **nuk** janë implementuar

| Funksion | Status |
|---------|--------|
| Rezervim real | ❌ Butonat janë vetëm UI |
| Formular kontakti → server/email | ❌ Vetëm state lokal |
| Newsletter subscribe | ❌ Pa handler |
| Gemini AI chat/rekomandime | ❌ Paketa e papërdorur |
| Google Maps interaktive | ❌ Mock në HotelDetail |
| Backend / API | ❌ Nuk ekziston |
| Autentifikim përdoruesi | ❌ |
| Aplikacion mobil | ❌ Vetëm seksion promovimi |
| "Get Free Guide" | ❌ Pa handler |
| Property type filters | ❌ Të gjitha shkojnë te /hotels |

---

## Kontakt dhe brand (nga UI)

| Burim | Email | Telefon | Adresë |
|-------|-------|---------|--------|
| Contact page | hello@welovealbania.al | +355 4 123 4567 | Sheshi Skënderbej, Tirana 1001 |
| Footer | visit@welovealbania.al | +355 4 222 2222 | Skanderbeg Square, Tirana |

*(Numrat/email mund të ndryshojnë midis faqeve — të unifikohen nëse duhet konsistencë.)*

---

## Licenca dhe origjina

- Skedarët kryesorë kanë header: `SPDX-License-Identifier: Apache-2.0`
- `package.json` emër: `react-example` (mund të rinomohet në `we-love-albania`)
- README referon AI Studio dhe `GEMINI_API_KEY`

---

## Sugjerime për zhvillim të ardhshëm

1. **Imazhe:** Shto ose verifiko `src/assets/images/` për qytetet dhe hartën 3D
2. **Navbar:** Shto `id="attractions"` në Home ose ndrysho linkun te një seksion ekzistues
3. **Titulli:** Përditëso `index.html` title nga "My Google AI Studio App" → "We Love Albania"
4. **Integrime:** Lidh Google Maps në HotelDetail; Gemini për asistent udhëtimi (nëse kërkohet)
5. **Backend:** API për formular kontakti dhe rezervime
6. **Konsistencë:** Unifiko email/telefon; rregullo placeholder "-25% in Rome" në AppDownloadSection
7. **package.json name:** Ndrysho nga `react-example` në emrin e duhur të projektit
8. **Tepelena:** Shfaq në grid cities në Home (`slice(0, 6)` e përjashton)

---

## Komanda të shpejta

```bash
# Dev
npm run dev

# Build prod
npm run build

# Preview build
npm run preview

# Type check
npm run lint
```

---

*Dokumenti u krijua më 19 maj 2026. Për ndryshime në kod, përditëso këtë skedar kur shtohen faqe, API, ose struktura e re.*
