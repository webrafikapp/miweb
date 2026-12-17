# GoWebs redesign «Encre» Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Restyle the finished GoWebs site from the dark "AI-looking" theme to the approved white editorial «Encre» direction and rewrite the copy with the owner's real facts, without changing routes, logic or behaviour.

**Architecture:** Same app. Theme tokens in `src/styles/index.css` change; shared primitives (`Section`, `H2`, new `MarginLabel`, `Button`, `Logo`) carry the new look so pages mostly swap classes. Galaxy engine switches to ink-on-white (normal blending, no bloom, no pointer interaction). Copy stays in `src/content/fr.ts`.

**Tech Stack:** unchanged (Vite, React 19, TS, Tailwind v4, motion, three.js, Vitest, Playwright) + `@fontsource-variable/archivo`; remove `@fontsource/michroma`.

**Spec:** `docs/superpowers/specs/2026-12-17-gowebs-site-design.md` §14 (overrides §5–§8 where they conflict). Approved mockup: `.superpowers/brainstorm/1828-1797544982/content/direcciones-v5.html`, option A.

## Global Constraints

- Colors only: white `#FFFFFF`, ink `#0B0B0C`, muted `#55575E`, line `#E6E6E8`, Majorelle `#2340E8`, WhatsApp green `#25D366` (dot/icon only). No gradients, no blurred glow blobs, no large shadows. App-window mockups may stay dark inside.
- Headings: Archivo variable, weight 800, `font-variation-settings: 'wdth' 108`, letter-spacing ≈ −0.03em. Body: Inter. No Michroma anywhere.
- Buttons: primary = solid Majorelle, radius 4px; secondary = underlined text link; WhatsApp = black pill with green dot.
- Editorial layout: generous white space, thin `#E6E6E8` rules between sections, small sentence-case margin label at the left of each section (≥ md), no repeated rounded card grids, no ✓ lists in cards.
- Galaxy: black/blue ink dots on white, no bloom, no mouse/touch interaction; still morphs galaxy → browser → phone → dashboard → logo.
- Copy facts allowed (from the owner, nothing more): plus de 10 ans d'expérience; R-GYM déjà utilisé dans plusieurs salles de sport; je parle français, darija et espagnol; j'ai travaillé pour des commerces et entreprises locales; « L'image de votre entreprise, c'est ce qui compte. » Every visible string in `fr.ts`.
- All existing behaviour, routes, tests (81 unit, 9 e2e) keep passing; WhatsApp greeting stays « Bonjour GoWebs »; email still provisional; never push to `origin/main` without the owner's OK.
- Commit messages end with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## Review Focus

- Galaxy invisible on white (additive blending would vanish) → particles must read clearly on white at 1440 and 390 (screenshot check, Task 2).
- Contrast: muted `#55575E` on white and white on `#2340E8` must pass AA (both do; keep body text ≥ 15px).
- Mobile 360px: no horizontal scroll after layout changes (existing e2e).
- Leftover dark-theme classes (`text-text`, `bg-night`, `text-muted` meaning light-on-dark) producing white-on-white text (grep + screenshots every page).
- Copy honesty: no invented numbers beyond « plus de 10 ans » (unit test greps).

---

### Task 1: Theme, fonts, primitives, logo, header/footer

**Files:** Modify `src/styles/index.css`, `src/components/Logo.tsx`, `src/components/ui/{Button,Section,FinalCta}.tsx`, `src/components/layout/{Header,Footer,FloatingWhatsApp}.tsx`, `public/favicon.svg`, `package.json`. Create `src/components/ui/MarginLabel.tsx`. Test: `src/components/Logo.test.tsx`.

**Interfaces — Produces:** Tailwind tokens renamed to their new meaning: `bg-paper` (#fff), `text-ink`, `text-muted` (#55575E), `border-line` (#E6E6E8), `text-blue`/`bg-blue` (#2340E8), `bg-whatsapp`; `font-display` = Archivo with `--display-wdth`. `<SectionRow label: string id? children>` = section with top rule, `md:grid-cols-[200px_1fr]`, label in the left column. `buttonClasses('primary'|'link'|'whatsapp')`. `<Logo>` renders the orbit mark (ink stroke, blue dot, still orbiting) + text "GoWebs" in Archivo.

- [ ] Step 1: failing test — `Logo` renders text "GoWebs" (exact case) and no element with class `font-michroma`; `buttonClasses('link')` contains `underline`.
- [ ] Step 2: run → FAIL. Step 3: implement (install `@fontsource-variable/archivo`, uninstall michroma, fallback `@font-face` "Archivo Fallback" from Arial with measured size-adjust). Step 4: `npx vitest run` → all pass; `npm run build` → 0.
- [ ] Step 5: commit `style: Encre theme, fonts, primitives, logo, header and footer`.

### Task 2: Galaxy in ink on white, no pointer interaction

**Files:** Modify `src/features/galaxy/{engine.ts,shaders.ts,quality.ts,GalaxyCanvas.tsx}`; Test `src/features/galaxy/quality.test.ts`.

- [ ] Step 1: failing tests — `getQuality(...)` returns `bloom: 0` on desktop too; desktop `count` 26000 (ink dots need fewer points than glow), light 12000.
- [ ] Step 2: FAIL. Step 3: implement — remove EffectComposer/bloom and all pointer listeners; `NormalBlending`, fragment outputs `vec4(vC, a * vA)` with premultiplied-free alpha; colors ink `#0B0B0C` (70%), blue `#2340E8` (30%), occasional lighter `#6B7BF0`; scene background `#FFFFFF`; group x offset unchanged; reduced-motion static frame kept. Step 4: tests PASS; build 0.
- [ ] Step 5: screenshot `/` at 1440×900 after 6 s (browser shape) and 390×844: dots clearly visible, title readable. Commit `style: ink galaxy on white`.

### Task 3: Copy rewrite with the owner's real facts

**Files:** Modify `src/content/fr.ts`, `src/pages/home/AboutMe.tsx` (message moved into fr), Test `src/content/fr.test.ts`.

- [ ] Step 1: failing tests — `fr.home.about` text contains "Plus de 10 ans", "français, darija et espagnol"; `fr.home.motto === "L'image de votre entreprise, c'est ce qui compte."`; `fr.applications.rgym.text` contains "plusieurs salles de sport"; whole `fr` JSON contains no digits-with-"projets", no "clients satisfaits", no "%" outside payment steps.
- [ ] Step 2: FAIL. Step 3: rewrite hero (« Je crée des sites web et des applications pour les entreprises du Rif. »), about, why, process, finals in first person, short, concrete. Step 4: PASS (update any page tests whose literal strings changed). Step 5: commit `copy: first-person copy with real facts`.

### Task 4: Home page layout

**Files:** Modify `src/pages/home/*.tsx`, `src/pages/Home.tsx`. Test: existing `Home.test.tsx` + add motto visible.

- Hero: white, title top-left (Archivo 52–64px desktop), subtitle, primary + link buttons; galaxy right; no shape label overlap with WhatsApp button.
- WhatIDo: two columns separated by a vertical rule, no cards. About: margin label « Qui suis-je », photo (natural, no dark fade) + text. Motto: one large quote line in Archivo between sections. Why: definition list under label. Process: 3 steps horizontal with numbers (real sequence). Final CTA: plain, left-aligned, no glow.
- [ ] Steps: failing test (motto text on `/`), implement, tests + build, screenshot 1440 and 390, commit `style: home page in Encre`.

### Task 5: Webmaster page

**Files:** `src/pages/Webmaster.tsx`, `src/pages/webmaster/*.tsx`, `src/components/mockups/BrowserFrame.tsx`, `src/components/ui/Accordion.tsx`.

- Calculator: options as underlined words per group (radio/checkbox semantics unchanged, keyboard focus visible), price large Archivo in blue, notes below, WhatsApp pill. Examples: frames with light border on white. Info/FAQ under margin labels.
- [ ] Steps: existing Calculator/Accordion/Webmaster tests must keep passing (they encode behaviour); implement; tests + build; screenshots; commit `style: webmaster page in Encre`.

### Task 6: Applications, Contact, 404

**Files:** `src/pages/Applications.tsx`, `src/pages/applications/*.tsx` (not the mockup internals), `src/components/mockups/AppWindow.tsx`, `src/pages/Contact.tsx`, `src/pages/contact/ContactForm.tsx`, `src/pages/NotFound.tsx`.

- R-GYM block: white with thin rule, mention « déjà utilisé dans plusieurs salles de sport ». Devis form and contact form: underlined-word choices / bordered inputs on white, error text in a red that passes AA on white (`#B42318`).
- [ ] Steps: existing tests keep passing; implement; tests + build; screenshots; commit `style: applications, contact and 404 in Encre`.

### Task 7: Assets and full verification

**Files:** `scripts/og-image.mjs` (white/ink/blue version), `public/og-image.png`, `index.html` theme-color `#FFFFFF`.

- [ ] Regenerate OG image and view it. Grep `src` for leftover dark tokens (`night`, `surface`, `cyan`, `violet`, `pink`, `text-text`, `Michroma`) → none. `npx vitest run` all pass; `npx playwright test` all pass; screenshots of all 5 routes at 1440 and 390 reviewed; Lighthouse mobile on `/`. Commit `chore: Encre assets and verification`.
