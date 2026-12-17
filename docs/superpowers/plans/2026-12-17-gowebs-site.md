# GoWebs site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build gowebs.site: a dark 4-page French site (Accueil, Webmaster, Applications, Contact) with an interactive GPU particle-galaxy hero, a MAD price calculator and WhatsApp-first contact flows.

**Architecture:** Vite SPA with React Router. Each page is a folder of section components that read all copy from `src/content/fr.ts`. Pure logic (pricing, WhatsApp/mailto message builders, validation) lives in small TS modules with Vitest tests. The galaxy is a framework-free Three.js engine (ported from the approved prototype), wrapped in a lazily loaded React component.

**Tech Stack:** Vite 6, React 19, TypeScript, Tailwind CSS v4 (`@tailwindcss/vite`), Framer Motion (`motion` package, import from `motion/react`), React Router 7 (`react-router`), Three.js 0.160+, Vitest + Testing Library (jsdom), Playwright (smoke e2e), `sharp` (one-off image crop script).

**Spec:** `docs/superpowers/specs/2026-12-17-gowebs-site-design.md` (Spanish). The prototype for the hero is `.superpowers/brainstorm/135-1797517320/content/particules-v4.html` (section A + shared engine). Logo and photo treatment: `.superpowers/brainstorm/135-1797517320/content/foto-y-logo.html` (dark logo, "Color natural" photo). Old copy: `Contenido web actual.md`.

## Global Constraints

- All visible copy in French, stored only in `src/content/fr.ts`. No Spanish words inside French copy. Never "Rafik Web Design" / rafik.site.
- No invented team, office, stats, testimonials, client logos, "urgent" option, PDF quote, financial partners, 6-instalment plans.
- Integrations offered: WhatsApp, Google Maps, paiements en ligne, réservations only; everything else "sur devis".
- Hosting NOT included: hébergement à partir de 400 MAD/an, domaine à partir de 150 MAD/an.
- Colors: night `#04060F`, surface `#0A1024`, line `rgba(160,180,255,.18)`, text `#E8ECFF`, muted `#9FB0D9`, cyan `#22D3EE`, violet `#8B5CF6`, pink `#F0ABFC`, whatsapp `#25D366`. The cyan→violet gradient appears ONLY in: hero, primary button, calculator amount, logo.
- Fonts: Michroma (headings + logo wordmark only), Inter (everything else).
- Anti-AI rules (spec §6): no emoji, no uniform 3-icon-card grids, no ALL-CAPS eyebrows, no "→" on every button, no 01/02/03 except the real process timeline, no fade-up-on-every-section, no hover-lift-on-every-card, no buzzwords.
- WhatsApp number `212639083315`; every prefilled message starts "Bonjour GoWebs". Email `contact@gowebs.site` (PROVISIONAL), defined once in `src/config/site.ts`.
- `prefers-reduced-motion` respected everywhere. Mobile-first, keyboard focus visible, WCAG AA contrast.
- **Never push to `origin/main` until the user has confirmed the email and seen the site locally** (pushing publishes on Vercel).
- Commit messages end with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## Review Focus

- Direct load / refresh on `/webmaster`, `/applications`, `/contact`, unknown path → correct page or 404, never a Vercel 404 (Task 1 `vercel.json` + Task 10 e2e).
- 360px-wide phone: no horizontal scroll on any route, hero text readable over the galaxy (Task 10 e2e overflow check).
- WhatsApp text containing accents, `&`, `?`, `#` and newlines arrives intact (Task 2 test on `waLink`).
- No WebGL / reduced motion / tab hidden: galaxy must not throw; shows fallback or a static frame and stops its loop (Task 5 tests).
- Contact phone formats people really type ("06 39 08 33 15", "+212 639083315", "0639083315") accepted; garbage rejected with a message next to the field (Task 9 test).

---

### Task 1: Project scaffold, theme and deployment config

**Files:**
- Create: `package.json`, `vite.config.ts`, `tsconfig*.json`, `index.html`, `src/main.tsx`, `src/App.tsx`, `src/styles/index.css`, `vercel.json`, `.gitignore`, `vitest.setup.ts`
- Test: `src/App.test.tsx`

**Interfaces:**
- Produces: Tailwind theme tokens usable as classes: `bg-night`, `bg-surface`, `border-line`, `text-text`, `text-muted`, `text-cyan`, `text-violet`, `text-pink`, `bg-whatsapp`, `font-display` (Michroma), `font-sans` (Inter); utility class `.text-gradient` and `.bg-gradient-brand` (cyan→violet, 90deg). `npm run dev|build|preview|test|test:e2e` scripts.

- [ ] **Step 1:** `git init -b main`, `git remote add origin https://github.com/webrafikapp/miweb.git`. Scaffold Vite react-ts in the repo root (keep `CLAUDE.md`, `Contenido web actual.md`, `imagenes/`, `docs/`). Install deps listed in Tech Stack.
- [ ] **Step 2:** `.gitignore` includes `node_modules`, `dist`, `.superpowers/`, `test-results`, `playwright-report`.
- [ ] **Step 3:** `vercel.json`: `{"rewrites":[{"source":"/(.*)","destination":"/index.html"}]}`.
- [ ] **Step 4:** `src/styles/index.css` with `@import "tailwindcss";` and an `@theme` block defining the Global Constraints colors and fonts; `body` = night bg, text color, Inter. Load Michroma + Inter from Google Fonts in `index.html` with `preconnect` and `display=swap`; `<html lang="fr">`. Global `:focus-visible` ring in cyan. A global reduced-motion rule disabling CSS animations.
- [ ] **Step 5: Write the failing test** `src/App.test.tsx`: `render(<App/>)` inside `MemoryRouter` shows a heading — placeholder until Task 4 (assert `document.body` contains "GoWebs").
- [ ] **Step 6:** Run `npm test` → PASS after minimal `App`. Run `npm run build` → exit 0.
- [ ] **Step 7: Commit** `chore: scaffold Vite + React + Tailwind project`

### Task 2: Site config and WhatsApp/mailto helpers

**Files:**
- Create: `src/config/site.ts`, `src/lib/links.ts`
- Test: `src/lib/links.test.ts`

**Interfaces:**
- Produces:
  - `SITE = { name: 'GoWebs', url: 'https://gowebs.site', whatsapp: '212639083315', whatsappDisplay: '+212 639 083 315', email: 'contact@gowebs.site', city: 'Al Hoceima', country: 'Maroc' } as const`
  - `waLink(text?: string): string` → `https://wa.me/212639083315` or `…?text=<encodeURIComponent(text)>`
  - `mailtoLink(subject: string, body?: string): string`
  - `GREETING = 'Bonjour GoWebs'`

- [ ] **Step 1: Write the failing tests**
```ts
expect(waLink()).toBe('https://wa.me/212639083315')
expect(waLink('Bonjour GoWebs, devis & délai ?\nType : #1'))
  .toBe('https://wa.me/212639083315?text=Bonjour%20GoWebs%2C%20devis%20%26%20d%C3%A9lai%20%3F%0AType%20%3A%20%231')
expect(mailtoLink('Démo R-GYM')).toBe('mailto:contact@gowebs.site?subject=D%C3%A9mo%20R-GYM')
expect(mailtoLink('A', 'x\ny')).toBe('mailto:contact@gowebs.site?subject=A&body=x%0Ay')
```
- [ ] **Step 2:** Run `npx vitest run src/lib/links.test.ts` → FAIL.
- [ ] **Step 3:** Implement.
- [ ] **Step 4:** Run → PASS.
- [ ] **Step 5: Commit** `feat: site config and WhatsApp/mailto link helpers`

### Task 3: Price calculator logic

**Files:**
- Create: `src/features/calculator/pricing.ts`
- Test: `src/features/calculator/pricing.test.ts`

**Interfaces:**
- Produces:
```ts
type SiteType = 'vitrine'|'ecommerce'|'portfolio'|'blog'
type Pages = '1-5'|'6-10'|'11-20'|'20+'
type Design = 'template'|'surMesure'|'premium'
type Seo = 'basique'|'avance'
type Extra = 'multilingue'|'reservation'|'membre'
interface Selection { type: SiteType; pages: Pages; design: Design; seo: Seo; extras: Extra[] }
const DEFAULT_SELECTION: Selection // vitrine, 1-5, template, basique, []
const BASE_PRICE = 3000
const OPTIONS // labels (French) + deltas for every choice, single source for UI
function computeTotal(s: Selection): number
function formatMAD(n: number): string   // '6 500 MAD' with U+00A0 between thousands and before MAD
function buildDevisMessage(s: Selection): string
```
Deltas (spec §9): ecommerce +5000, portfolio −500, blog −1000; pages 6-10 +1500, 11-20 +3500, 20+ +6000; surMesure +3000, premium +6000; avance +2500; multilingue +2000, reservation +1500, membre +3000. French labels: Site vitrine, E-commerce, Portfolio, Blog; 1 à 5 pages, 6 à 10 pages, 11 à 20 pages, Plus de 20 pages; Template adapté, Design sur mesure, Design premium (animations & interactions avancées); SEO basique, SEO avancé (recherche, vitesse, schema markup); Site multilingue, Réservation / prise de RDV, Espace membre / connexion.

- [ ] **Step 1: Write the failing tests**
```ts
expect(computeTotal(DEFAULT_SELECTION)).toBe(3000)
expect(computeTotal({...DEFAULT_SELECTION, type:'blog'})).toBe(2000)
expect(computeTotal({...DEFAULT_SELECTION, pages:'6-10', extras:['multilingue']})).toBe(6500)
expect(computeTotal({type:'ecommerce',pages:'20+',design:'premium',seo:'avance',extras:['multilingue','reservation','membre']})).toBe(31000)
expect(computeTotal({...DEFAULT_SELECTION, extras:['membre','membre']})).toBe(6000) // duplicates counted once
expect(formatMAD(6500)).toBe('6\u00a0500\u00a0MAD')
expect(formatMAD(31000)).toBe('31\u00a0000\u00a0MAD')
expect(buildDevisMessage({...DEFAULT_SELECTION, pages:'6-10', extras:['multilingue']})).toBe(
 'Bonjour GoWebs, je souhaite un devis pour un site web.\nType : Site vitrine\nPages : 6 à 10 pages\nDesign : Template adapté\nSEO : SEO basique\nOptions : Site multilingue\nEstimation : 6\u00a0500\u00a0MAD')
expect(buildDevisMessage(DEFAULT_SELECTION)).toContain('Options : Aucune')
```
- [ ] **Step 2:** Run → FAIL. **Step 3:** Implement (format with a manual thousands grouping, not `Intl`, which emits U+202F). **Step 4:** Run → PASS.
- [ ] **Step 5: Commit** `feat: website price calculator logic`

### Task 4: Content file, layout shell, routing, SEO head

**Files:**
- Create: `src/content/fr.ts`, `src/components/Logo.tsx`, `src/components/layout/{Header,Footer,FloatingWhatsApp,Layout,ScrollToTop}.tsx`, `src/components/ui/{Button,WhatsAppButton,Section}.tsx`, `src/components/icons/*.tsx`, `src/lib/useSeo.ts`, `src/pages/{Home,Webmaster,Applications,Contact,NotFound}.tsx` (stubs with their `<h1>`), `public/favicon.svg`
- Modify: `src/App.tsx`
- Test: `src/components/layout/Layout.test.tsx`

**Interfaces:**
- Consumes: `SITE`, `waLink`, `GREETING` (Task 2).
- Produces:
  - `fr` object: `fr.nav`, `fr.footer`, `fr.home`, `fr.webmaster`, `fr.applications`, `fr.contact`, `fr.notFound`, `fr.seo[route] = { title, description }`. Later tasks add their keys here.
  - `<Logo size?: number animated?: boolean />` — the orbit "G" SVG (path `M50 18 A22 22 0 1 0 54 34 L36 34`, viewBox 64, stroke gradient cyan→violet, width 5.5, round caps) + pink dot `r=3.2` at (32,4) rotating around (32,32) in 6s linear; dot static when `animated={false}` or reduced motion. Wordmark "GOWEBS" in `font-display`.
  - `<Button variant="primary"|"ghost" as="a"|"button"|Link …/>`; `<WhatsAppButton message?: string label?: string />` (green, opens `waLink(message)` in new tab with `rel="noopener"`).
  - `<Section id? className?>` container (max-w 1200px, responsive padding).
  - `useSeo(route: keyof typeof fr.seo)` sets `document.title` and meta description.
  - Routes: `/`, `/webmaster`, `/applications`, `/contact`, `*` → NotFound.
- Header: fixed; transparent at top, `bg-night/80 backdrop-blur` + bottom border after 24px scroll; active link state; WhatsApp pill right; ≤768px hamburger → full-screen menu (focus trapped, Esc closes, body scroll locked). Page transitions: `AnimatePresence` fade 0.25s keyed on pathname (none under reduced motion). `ScrollToTop` on route change. `FloatingWhatsApp` round button bottom-right, hidden on `/contact`. Footer per spec §8.

- [ ] **Step 1: Write the failing tests** (render `<App/>` in `MemoryRouter initialEntries=[path]`):
  - each of `/`, `/webmaster`, `/applications`, `/contact` renders nav links named Accueil, Webmaster, Applications, Contact and a WhatsApp link whose `href` starts with `https://wa.me/212639083315`;
  - `/nimporte` renders the 404 heading and a link to `/`;
  - floating WhatsApp button (`aria-label="Écrire sur WhatsApp"`) present on `/` and absent on `/contact`;
  - footer contains `+212 639 083 315` and the `SITE.email`;
  - `document.title` on `/webmaster` equals `fr.seo.webmaster.title`;
  - mobile menu button toggles `aria-expanded` and Esc closes it.
- [ ] **Step 2:** Run → FAIL. **Step 3:** Implement. **Step 4:** Run → PASS; `npm run build` → 0.
- [ ] **Step 5: Commit** `feat: layout shell, routing, logo and content file`

### Task 5: Galaxy particle engine and hero canvas

**Files:**
- Create: `src/features/galaxy/shapes.ts`, `src/features/galaxy/shaders.ts`, `src/features/galaxy/engine.ts`, `src/features/galaxy/GalaxyCanvas.tsx`, `src/features/galaxy/quality.ts`
- Test: `src/features/galaxy/shapes.test.ts`, `src/features/galaxy/quality.test.ts`, `src/features/galaxy/GalaxyCanvas.test.tsx`

**Interfaces:**
- Produces:
  - `type ShapeName = 'galaxy'|'browser'|'phone'|'dashboard'|'logo'`
  - `buildShapes(count: number): Record<ShapeName, Float32Array>` (length `count*3`; canvas-sampled shapes exactly as in the prototype's `sample()` draws; `galaxy` = 4-arm spiral from the prototype)
  - `getQuality(env: { width: number; cores: number; reducedMotion: boolean }): { count: number; bloom: number; pixelRatio: number; animate: boolean }` — width < 768 or cores ≤ 4 → `{count:15000, bloom:0.45, pixelRatio:1.5}`, else `{count:40000, bloom:0.85, pixelRatio:2}`; `animate = !reducedMotion`
  - `createGalaxy(canvas: HTMLCanvasElement, opts: { quality; onShape?(name: ShapeName): void }): { dispose(): void; setPaused(p: boolean): void }` — ports the prototype engine + section A behaviour: sequence galaxy→browser→phone→dashboard→logo every 4.6s, morph 1.9s, colors cyan/violet/pink on `#04060F`, pointer (mouse and touch) repulsion and tilt, group at x=2.3 (desktop) / centred, scale .7, opacity reduced (mobile). When `animate` is false: render one frame of the galaxy and stop. `dispose()` frees geometry, material, composer, renderer and listeners.
  - `<GalaxyCanvas className? onShape? />` — default export, loaded with `React.lazy`; checks WebGL (`canvas.getContext('webgl2')||getContext('webgl')`), renders fallback `<div data-testid="galaxy-fallback">` (radial violet glow on night) when absent or on error; pauses via `IntersectionObserver` + `visibilitychange`.
- [ ] **Step 1: Write the failing tests**
  - `buildShapes(1000)`: every shape has length 3000, all values finite, `browser` x-extent within [−3.2, 3.2];
  - `getQuality({width:390,cores:8,reducedMotion:false}).count === 15000`; `({width:1440,cores:8,reducedMotion:false}).count === 40000`; `reducedMotion:true` → `animate === false`;
  - `GalaxyCanvas` in jsdom (no WebGL) renders `galaxy-fallback` and does not throw.
- [ ] **Step 2:** Run → FAIL. **Step 3:** Implement (canvas sampling in jsdom: guard `getContext('2d')` null by returning zeroed arrays — tests use a mocked 2D context via `vitest-canvas-mock` if needed). **Step 4:** Run → PASS.
- [ ] **Step 5:** Manual check: `npm run dev`, open `/` on desktop and with DevTools device mode (Pixel 7, 4× CPU throttle): morph loop runs, ≥ 45 fps desktop, no console errors; toggle "Emulate prefers-reduced-motion" → static galaxy; switch route and back → no WebGL context warnings (dispose works).
- [ ] **Step 6: Commit** `feat: GPU particle galaxy hero engine`

### Task 6: Accueil page

**Files:**
- Create: `src/pages/home/{Hero,WhatIDo,AboutMe,WhyMe,Process,FinalCta}.tsx`, `src/components/ui/SplitTitle.tsx`, `src/components/ui/MagneticButton.tsx`, `scripts/crop-photo.mjs`, `public/images/rafik.webp` (generated)
- Modify: `src/pages/Home.tsx`, `src/content/fr.ts`
- Test: `src/pages/home/Home.test.tsx`

**Interfaces:**
- Consumes: `GalaxyCanvas` (lazy), `Button`, `WhatsAppButton`, `Section`, `fr.home`.
- Produces: `<SplitTitle text: string as?: 'h1'|'h2' />` (per-letter blur→sharp reveal, words never break mid-word, full text in `aria-label`, plain text under reduced motion); `<MagneticButton>` (pointer-follow ≤ 0.25×/0.35× offset, off on touch and reduced motion).
- Hero title: **« Du site vitrine à l'application de gestion. »** (builder's choice from spec §13: it matches the morph sequence); subtitle « Sites web et applications sur mesure pour les entreprises d'Al Hoceima et de tout le Maroc. Vous travaillez directement avec votre développeur. »; buttons « Créer mon site web » → `/webmaster`, « Créer mon application » → `/applications`; shape label bottom-right fed by `onShape`.
- Photo: `scripts/crop-photo.mjs` uses `sharp` to crop `imagenes/rafik.webp` to the region left 385, top 120, width 520, height 700 (source is 928×1114; the sign lettering ends near x=370) (him only; no sign, no "GoWebs" lettering), resize to width 800, webp q80 → `public/images/rafik.webp`. AboutMe renders it with dark edge fade (spec §5 / `foto-y-logo.html` "Color natural"), `alt="Rafik, fondateur de GoWebs"`, copy from the mockup (« Je m'appelle Rafik… »), button « Écrire à Rafik sur WhatsApp ».
- Sections per spec §8 Accueil 2–6; WhatIDo = two unequal blocks (Web / Applications), not three cards; Process = real 3-step timeline (numbers allowed).
- [ ] **Step 1: Write the failing tests:** `/` has `h1` with accessible name « Du site vitrine à l'application de gestion. »; links « Créer mon site web » → `/webmaster`, « Créer mon application » → `/applications`; image with alt « Rafik, fondateur de GoWebs »; three process steps in an `<ol>`; text never contains "Rafik Web Design", "50 projets", "équipe".
- [ ] **Step 2:** FAIL. **Step 3:** Run `node scripts/crop-photo.mjs`, view the output image and confirm the sign and lettering are gone; implement sections. **Step 4:** PASS; build 0.
- [ ] **Step 5:** Manual check at 360px, 768px, 1440px: hero text readable over galaxy, no overlap with header.
- [ ] **Step 6: Commit** `feat: home page`

### Task 7: Webmaster page (website mockups + calculator + info)

**Files:**
- Create: `src/components/mockups/BrowserFrame.tsx`, `src/pages/webmaster/mockups/{DarNour,AtlasBoutique,RiadTamsamane}.tsx`, `src/pages/webmaster/{Services,Examples,Calculator,Included,Payment,Faq}.tsx`, `src/components/ui/Accordion.tsx`, `src/components/ui/AnimatedNumber.tsx`
- Modify: `src/pages/Webmaster.tsx`, `src/content/fr.ts`
- Test: `src/pages/webmaster/Calculator.test.tsx`, `src/components/ui/Accordion.test.tsx`

**Interfaces:**
- Consumes: `computeTotal`, `formatMAD`, `buildDevisMessage`, `OPTIONS`, `DEFAULT_SELECTION` (Task 3); `waLink`.
- Produces: `<BrowserFrame url: string children />` (3 dots + URL bar, rounded, shadow; content area with `overflow:hidden`; on hover/focus the inner page scrolls down slowly; reused by nothing else). `<Accordion items: {q: string; a: ReactNode}[] />` (buttons with `aria-expanded`/`aria-controls`, one open at a time). `<AnimatedNumber value: number format(n) />` (tween 0.4s; instant under reduced motion; `aria-live="polite"`).
- Mockups are HTML/CSS (no images), contents per spec §8 Webmaster 2 (Dar Nour / dar-nour.ma, Atlas Boutique / atlas-boutique.ma, Riad Tamsamane / riad-tamsamane.ma), each animating its own elements in once when scrolled into view. Caption « Projets fictifs, créés pour illustrer ce que je peux réaliser. »
- Calculator: radio groups for type/pages/design/seo (native radios styled as chips, keyboard operable), checkboxes for extras; amount uses `.text-gradient` + `AnimatedNumber`; notes under price per spec §9; button « Discuter de ce devis » → `waLink(buildDevisMessage(selection))`.
- Info blocks and FAQ copy per spec §8 Webmaster 4–9 (rewrite from `Contenido web actual.md`).
- [ ] **Step 1: Write the failing tests:** default shows `3 000 MAD` (match `/3\s000\sMAD/`); click « E-commerce » → `8 000 MAD`; click « 6 à 10 pages » + « Site multilingue » (from default) → `6 500 MAD`; « Discuter de ce devis » `href` equals `waLink(buildDevisMessage(...))` for that selection; Accordion: clicking a question sets `aria-expanded="true"` and closes the previously open one; page text contains « Hébergement » with « non inclus » and does not contain « urgent ».
- [ ] **Step 2:** FAIL. **Step 3:** Implement. **Step 4:** PASS; build 0.
- [ ] **Step 5: Commit** `feat: webmaster page with mockups and price calculator`

### Task 8: Applications page (app windows + R-GYM + devis form)

**Files:**
- Create: `src/components/mockups/AppWindow.tsx`, `src/pages/applications/mockups/{RGymWindow,PharmacieWindow,PointDeVenteWindow}.tsx`, `src/pages/applications/{AppTypes,Examples,RGym,AppDevis}.tsx`, `src/features/app-devis/message.ts`
- Modify: `src/pages/Applications.tsx`, `src/content/fr.ts`
- Test: `src/features/app-devis/message.test.ts`, `src/pages/applications/Applications.test.tsx`

**Interfaces:**
- Consumes: `waLink`, `mailtoLink`, `SITE`.
- Produces:
  - `type AppType = 'gym'|'pharmacie'|'pointDeVente'|'restaurant'|'entreprise'|'webMobile'|'autre'` with labels « Salle de sport (R-GYM) », « Pharmacie », « Point de vente & stock », « Restaurant », « Gestion d'entreprise », « Application web ou mobile », « Autre »
  - `type AppFormat = 'ordinateur'|'web'|'mobile'`
  - `buildAppDevisMessage(input: { type: AppType; formats: AppFormat[]; activity: string }): string`
  - `<AppWindow title: string children />` desktop window chrome (title bar, 3 controls), dark UI.
- Windows per spec §8 Applications 3: side by side ≥ 1024px; horizontal scroll-snap carousel below (with visible next-card peek, keyboard scrollable). Each animates once in view (counters rise, chart bars draw, rows appear, a fake cursor clicks; POS ticket fills and stock numbers decrease). Fictional caption.
- R-GYM block per spec §8 Applications 4; single button « Demander une démo » → `mailtoLink('Démo R-GYM', 'Bonjour GoWebs, je souhaite une démonstration de R-GYM.')`.
- AppDevis: type radios (required), format checkboxes, activity textarea (≤ 300 chars), text « Prix sur devis : chaque application est adaptée à votre activité. », button « Demander le prix sur WhatsApp » (disabled-looking + message until a type is chosen).
- [ ] **Step 1: Write the failing tests**
```ts
expect(buildAppDevisMessage({type:'pharmacie',formats:['ordinateur','mobile'],activity:'Pharmacie à Imzouren'}))
 .toBe("Bonjour GoWebs, je souhaite un devis pour une application : Pharmacie.\nFormat : Ordinateur, Mobile\nMon activité : Pharmacie à Imzouren")
expect(buildAppDevisMessage({type:'autre',formats:[],activity:'  '}))
 .toBe("Bonjour GoWebs, je souhaite un devis pour une application : Autre.")
```
  Page test: three windows with captions R-GYM / Pharmacie / Point de vente; « Demander une démo » href starts with `mailto:contact@gowebs.site?subject=D%C3%A9mo%20R-GYM`; selecting « Pharmacie » then clicking « Demander le prix sur WhatsApp » produces href `waLink(buildAppDevisMessage(...))`; no price figure in MAD appears on the page.
- [ ] **Step 2:** FAIL. **Step 3:** Implement. **Step 4:** PASS; build 0.
- [ ] **Step 5: Commit** `feat: applications page with app mockups, R-GYM and quote request`

### Task 9: Contact page

**Files:**
- Create: `src/features/contact/validate.ts`, `src/features/contact/message.ts`, `src/pages/contact/ContactForm.tsx`
- Modify: `src/pages/Contact.tsx`, `src/content/fr.ts`
- Test: `src/features/contact/validate.test.ts`, `src/pages/contact/ContactForm.test.tsx`

**Interfaces:**
- Produces:
  - `interface ContactInput { nom: string; telephone: string; type: 'site'|'application'|'rgym'|'autre'; message: string }`
  - `validateContact(i: ContactInput): Partial<Record<keyof ContactInput, string>>` — nom required (« Indiquez votre nom. »), message required (« Écrivez quelques mots sur votre projet. »), telephone optional but if present must match Moroccan formats after stripping spaces/dots/dashes: `^(?:\+212|00212|0)[5-7]\d{8}$` (« Numéro invalide, exemple : 06 39 08 33 15. »)
  - `buildContactMessage(i: ContactInput): string` → `"Bonjour GoWebs, je m'appelle {nom}.\nProjet : {label}\nTéléphone : {tel}\n\n{message}"` (Téléphone line omitted if empty)
- Page: big WhatsApp block, email, location; form with visible labels, errors under each field (`aria-describedby`, `aria-invalid`), buttons « Envoyer sur WhatsApp » (primary, opens `waLink(buildContactMessage)`) and « Envoyer par email » (`mailtoLink('Projet – ' + label, same body)`); validation runs on submit, then live per field.
- [ ] **Step 1: Write the failing tests:** valid: `'06 39 08 33 15'`, `'+212 639083315'`, `'0639083315'`, `'00212639083315'`, `''`; invalid: `'abc'`, `'12345'`, `'0839083315'`; empty nom → error text; form submit with empty fields shows both errors next to fields and does not call `window.open`; valid form calls `window.open` with `waLink(buildContactMessage(...))`.
- [ ] **Step 2:** FAIL. **Step 3:** Implement. **Step 4:** PASS; build 0.
- [ ] **Step 5: Commit** `feat: contact page with WhatsApp/email form`

### Task 10: SEO assets, e2e smoke tests, final verification

**Files:**
- Create: `public/robots.txt`, `public/sitemap.xml`, `public/og-image.png` (1200×630, logo + headline on night, generated by `scripts/og-image.mjs` with sharp from an SVG), JSON-LD `LocalBusiness` script in `index.html`, `playwright.config.ts`, `e2e/smoke.spec.ts`
- Modify: `index.html` (OG/Twitter meta, theme-color `#04060F`, favicon links)

- [ ] **Step 1: Write the e2e tests** (`webServer: npm run build && npm run preview`): for each of `/`, `/webmaster`, `/applications`, `/contact`, `/xyz` loaded directly: correct `h1` visible (404 for `/xyz`); at viewport 360×780 `document.documentElement.scrollWidth <= 360`; no `console.error`; on `/webmaster` choosing E-commerce shows `8 000 MAD`.
- [ ] **Step 2:** Run `npm run test:e2e` → FAIL until assets/config exist, then implement until PASS.
- [ ] **Step 3:** `npm test && npm run build` → all green. Run Lighthouse (Chrome DevTools, mobile) on `/`: Performance ≥ 80, Accessibility ≥ 95; fix regressions.
- [ ] **Step 4:** Anti-AI and content review against Global Constraints: grep the built `dist` for "Rafik Web Design", "rafik.site", "urgent", "50 projets", "équipe", "→", Spanish words (" o ", "decisiones", "campo", "téléchargez" misuse); read every page as a visitor.
- [ ] **Step 5: Commit** `feat: SEO assets and e2e smoke tests`
- [ ] **Step 6: Stop.** Show the user the site locally (`npm run preview`), ask them to confirm the email `contact@gowebs.site`; only after both, `git push -u origin main` (publishes on Vercel) and check the deployment.
