# DSK Legal — Project Memory

## Knowledge base
- Client: DSK Legal (India + UAE law firm, est. 2001). Tagline: "True Value, True Values".
- Brand (from BRAND Guideline.pdf): grey #9a9c9e, charcoal #292929, red #e11e25; secondary #db5c56, #000. Fonts: IrisUPC Bold (titles), TheSans B3 Light/Italic + B5 Plain (body) — commercial, not bundled. REAL brand fonts now installed (from ~/Downloads/Fonts) in `client/public/fonts` + @font-face in `styles.css` (IrisUPC Bold with size-adjust 128% since it renders small; TheSans B3 Light/Italic, B5 Plain). Google Fonts link removed; fallbacks Georgia/system-ui. Coral #db5c56 = --coral (hover accents).
- Images: pulled from dsklegal.com/wp-content/uploads (user confirmed rights) into `client/public/img` (banners, about, 6 offices, 6 award badges). Offices on site: Mumbai, New Delhi, Bengaluru, Chennai, Pune, Dubai.
- Original nav: About Us, Practice Areas, Sectors & Industries, Our Team, Knowledge Centre, Careers, Contact Us.
- Assets: `Firm Logo.jpeg` (cropped to `client/public/logo.jpg`).
- Port 5000 is taken by macOS AirPlay → server uses 5001.
- Node: no system Node/brew on this Mac; Node 22 installed at ~/.local/node (prepend ~/.local/node/bin to PATH). Preview tool sets PORT=5173 → must run `PORT=5001 npm run dev` or server collides with Vite. Launch config: ../.claude/launch.json (name dsk-legal-dev).

## Stack / layout
- `client/` Vite + React 18 (components in `src/components`, styles in `src/styles.css`).
- `server/` Express; `GET /api/home` (content in `server/data/home.js`), `POST /api/subscribe` (in-memory), serves `client/dist` in prod.
- Run: `npm run install:all`; dev `npm run dev` (client :5173 proxies to :5001); prod `npm run build && npm start` → http://localhost:5001.

- v2 redesign lives in `client/src/v2/` (App2, Sections2, fx.jsx, v2.css), route `/v2`; v1 untouched at `/`. `main.jsx` switches by pathname. No Tailwind — React Bits/Magic UI effects hand-ported in plain CSS (no new deps).

## Open items
- All 10 original hero banners downloaded (`client/public/img/banner1..10`) and used in v2 hero; v1 hero uses first 2.
- Team/sector/practice inner pages not built.
- Nav links are anchors only; no inner pages yet. Subscribe not persisted.
- Copy transcribed from a low-res screenshot; verify text.


## 2026-11-13 — Legal pages, cookie banner, sector pages, editable Home/About/Awards text
- **Legal:** live dsklegal.com has only `/disclaimer` (copied verbatim from `/termspopup/disclaimer/`) and `/email-disclaimer` (copied). **No Privacy/Terms exist there** → `/privacy-policy` and `/terms-and-conditions` are my DRAFTS (client/src/v2/legalData.js) — firm's counsel must review before launch. A custom page with the same slug overrides them. Footer shows the 3 links + "Cookie settings". All 4 are in REGISTRY (SEO editable) and the sitemap.
- **Cookie banner:** components/CookieBanner.jsx; Essential only / Accept all → localStorage `dsk_cookie`, `window.__COOKIE`. Site sets no analytics/ad cookies today.
- **Sector pages:** `/sectors/:slug` (slug = slugify(name), 37 sectors from server/data/menu.js; server `exists()` + sitemap + SEO). dsklegal.com has NO per-sector content (only the shared intro) → description per sector is editable in admin (Page Text → Sector pages); empty = shared intro. Lists the 14 practice areas + other sectors.
- **Page Text (admin, cap `pages`):** server/cms/texts.js registry + `texts.json` (in backup). Home overrides patched into `/api/home` by path (applyHomeTexts); About/Awards/sector text via `window.__TEXT` + `tx(key, fallback)` (seo.js). Empty/unchanged = built-in. Not editable still: headings with typewriter parts on About/Awards, Home hero slide copy per image, belief list, offices.
- Verified on temp instance: all routes 200/404, texts API (unknown keys ignored, default-equal dropped), UI save, mobile 375 (banner, legal, sector, footer, admin tabs) no overflow. Real server restarted on 5001.
## 2026-11-16 — Awards timeline redesign
Red tile masonry (`.x-tile`, 3D tilt, shimmer) replaced by a year-grouped ledger in Rankings.jsx `Timeline`: sticky serif year + rows (rank | publication | practice), neutral ink, red only on the active year tab; "Firm of the Year" rows get a dark "Winner" pill. Old tile CSS/tilt/TileMark removed. Desktop + 375px checked, no overflow. Uncommitted.

## Build log
- 2026-10-21 — Home page replicated (header, hero, values, profile, recognition, testimonials carousel, practice areas, awards, knowledge centre, offices, footer). Client build passes; served on :5001 and visually checked (hero/header).
- 2026-10-21 (v2) — Redesign against original dsklegal.com: real copy/images, full-bleed hero crossfade slider + glass stats with count-up, scroll reveals, sticky header w/ progress bar, hover lifts/zoom, award marquee. Build OK, no broken images.
- 2026-10-21 (v2 sections) — Built /v2: word-reveal hero + shiny accent + cursor glow + magnetic buttons, spotlight value cards, bento practice grid, 2-row testimonial marquee, tilt award badges + rank ticker, hover-accordion offices, CTA band. Build OK; checked hero, practice, offices visually. Profile/Recognition/Footer reused from v1.
- 2026-10-21 — v2 hero now cycles all 10 original banners (10 pips, 6.5s). Build OK.
- 2026-10-21 — v2 Hero redesigned (Ken-Burns+mouse parallax, glass stat card, thumbnail rail w/ progress, counter, prev/next, pause on hover). v2 Practice redesigned (category filter chips + numbered list + sticky live panel; copy/categories in `v2/practiceMeta.js` — blurbs are drafted by me, verify with firm). Checked visually.
- 2026-10-21 — v2 header: floating pill island (announcement chip collapses on scroll, sliding hover highlight, scroll-spy dot, hide on scroll-down/show on up, progress line, full-screen circle-reveal mobile menu). File: v2/Header2.jsx. v2 nav uses section anchors (About, Practice, Recognitions, Offices, Knowledge); original Sectors/Team/Careers only in the mobile menu.
- 2026-10-21 — Brand guideline applied: font stack swapped to Philosopher/Source Sans 3 look-alikes, headings weight 700, coral secondary added, v2 h1 resized for wider font.
- 2026-10-21 — v2 header v2: utility strip (email, Read: Law Meets AI, Country Selector India→dsklegal.com / UAE→dsklegal.ae), full original nav with Practice Areas (14 groups) + Sectors (37) mega menus from `server/data/menu.js` (served in /api/home as `menu`), transparent logo `client/public/logo.png` on white pill so it merges. Sub-item links all scroll to #practice (no inner pages yet).
- 2026-10-21 — v2 header: start state is now full-width flat bar (red strip + white bar, like original); morphs into floating pill only after scroll.
- 2026-10-21 — v2 testimonials: all 47 unique quotes from dsklegal.com (`server/data/testimonials.js`, API key `testimonialsAll`) in 2 marquee rows; v1 still uses the 5-item `testimonials`. Fintech quote trimmed to its first sentence; role shown as 'Asia-Pacific' (Chambers/Legal500) or 'Client feedback' (Asialaw).
- 2026-10-21 — v2 mobile pass (375px): compact header, hero spacing + stacked CTAs, Practice list becomes tap-accordion (side panel hidden <700px), awards 2-col, smaller testimonial cards. No horizontal overflow; mobile menu verified.
- 2026-10-21 — Real brand fonts wired. Fixed stray `.xh.sc ` selector in v2.css (left over from progress-line removal) that hid/leaked `.x-pa-inline` on desktop.
- 2026-10-21 — Mobile re-check with real fonts: no horizontal overflow; fixed hero eyebrow wrap + testimonial card heights (flex-start, 8-line clamp). Hero headings animate in a moment after load (screenshots right after navigate can look empty).
- 2026-10-21 — v2 Knowledge Centre redesigned: sticky intro + feature pills, 2 big cards (index number, image reveal on hover, rotating arrow), working subscribe strip (POST /api/subscribe).
- 2026-10-21 — v2 Knowledge: removed subscribe strip (duplicate CTA; footer already has mailing list) → sticky intro no longer overlaps. Single closing CTA = 'Have a complex mandate? Let's talk.' band.
- 2026-10-21 — Pushed to https://github.com/techinfinitydevelopers/DSK-Legal (branch main, commit a1cb7ad). Added README + .gitignore. Repo includes brand PDF/logo and commercial font files (IrisUPC/TheSans) — check licence/visibility.
- 2026-10-22 — Vercel setup: `vercel.json` (build client → client/dist, SPA rewrite, /api/* → /api), `api/index.js` serverless entry importing the Express app (server/index.js now exports app, skips listen when VERCEL set). Root package.json now type:module + express/cors deps. Vercel import: Framework preset = Other, root ./ . /api/subscribe is in-memory (not persistent on serverless).
- 2026-10-22 — Deployed to https://dsk-legal.vercel.app (API, fonts, images OK). Bug: /v2 rendered UNSTYLED in production because the lazy App2 CSS chunk was never requested (worked only in dev). Fix: import v2.css statically in main.jsx + separate lazy components. Lesson: always verify /v2 on the production build (npm run build; node server/index.js → :5001), not just vite dev.
- 2026-10-22 — Animated logo mark (v2/Mark.jsx): SVG of the 3 red + 3 grey lines. Used as loader, hero watermark (draws in, mouse-parallax, breathes), CTA band (lines slide apart on hover), rankings ticker icon. Respects prefers-reduced-motion. Not yet committed/pushed.
- 2026-10-23 — Logo-mark: removed hero watermark; added large faint animated mark as background of 'Our Values' (draws in on scroll, slow drift). CTA band + ticker + loader marks unchanged. Uncommitted (user reviewing).
- 2026-10-23 — v2 softer corners: cards 16px, big panels/images 20px, buttons/inputs 10px, chips/pills fully rounded, circles for arrow buttons (tokens --r/--r-lg/--r-sm on .v2). Full-width bands (hero/testimonials/ticker/CTA) stay square. Uncommitted.
- 2026-10-23 — Original has 34 listed practice rankings (dsklegal.com/awards: DR 10, Projects/Infra/Energy 7, Real Estate 6, Corporate M&A 6, Banking 5) + 6 homepage badges; added `server/data/awards.js` (API key awardsByPractice) and a tabbed 'Practice area rankings' panel in v2 Awards. Offices now 7 incl. Abu Dhabi, notes = real phone numbers (removed my invented neighbourhood names); footer office list matches original. Awards-page banner image (Awards_Recognitions.png) not used. Uncommitted: logo-mark bg, radius, awards/offices.
- 2026-10-23 — Values bg logo lines are now scroll-scrubbed (ScrollMark in v2/Mark.jsx): draw in as the section scrolls into view, un-draw scrolling up, light parallax; fully drawn when section ~centred. Other marks (loader, CTA band, ticker) unchanged. Uncommitted.
- 2026-10-26 — v2 rankings redesigned: 5 'Law Firm of the Year' trophy cards (brand mark icon) + practice × publisher matrix (9 publisher columns, tier-coloured chips, click/hover cell → detail bar). awards.js now has a derived `pub` field. Matrix scrolls horizontally below ~900px. Uncommitted.
- 2026-10-26 — v2 rankings simplified (matrix was too cluttered): left = big total + practice list (counts), right = clean rows (rank in serif, source, 'Winner' tag for Firm-of-the-Year). Trophy cards/matrix/chips/legend removed; `pub` field in awards.js now unused by UI. Uncommitted.
- 2026-10-26 — v2 rankings 3rd layout (user disliked matrix and practice-list versions): one white card per publisher (9 cards, masonry columns 3/2/1), each listing rank + 'Practice · year'; Firm-of-the-Year ranks in red. Uncommitted.
- 2026-10-26 — v2 rankings 4th layout: dark full-bleed 'rankings reel' — one ranking at a time in giant serif type (auto-advance 4.5s, pause on hover/button), logo-mark redraws per slide, scrubber of 34 ticks grouped by practice (click to jump), prev/pause/next. Replaces publisher cards (user found lists/cards too basic). Uncommitted.
- 2026-10-26 — Rankings: user rejected 4 layouts; now 4 switchable review variants in v2/Rankings.jsx: ?rk=minimal (button + right drawer with all 34), seals (SVG award seals for 12 top-tier), timeline (2021→2024 columns), numbers (count-up stats + publisher names). Review-only bottom switcher shows when URL has ?rk. Reel/cards/matrix removed. After the user picks one: delete the other 3, the switcher and the ?rk logic in Awards2. Uncommitted.
- 2026-10-26 — User chose TIMELINE for rankings. Removed minimal/seals/numbers variants, the review switcher and ?rk logic. Rankings = 2021→2024 timeline columns + 'View all' drawer with all 34 (Esc/overlay closes). Uncommitted.
- 2026-10-26 — Awards split: /v2 home Awards = scrolling strip of all 13 original logos (award1..13.png) + 'View all awards & rankings' → new page /v2/awards (src/v2/AwardsPage.jsx: dark hero, logo grid, 2021→2024 timeline with all 34 rankings, CTA, footer). Routing in main.jsx by pathname; Header2 prefixes '/v2' on subpages; footer 'Awards & Recognition' links to /v2/awards. Timeline module in v2/Rankings.jsx (drawer/variants removed). Vercel rewrite already covers /v2/awards. Uncommitted.
- 2026-10-26 — /v2/awards: timeline replaced by MASONRY of 34 ranking tiles (CSS columns 3/2/1, newest first, year outline numeral per tile, Firm-of-the-Year tiles red) with year filter tabs (All/2024/2023/2022/2021/Others). 'n/a' renamed 'Others'. Verified at 1280px: 3 columns balanced within ~150px. Uncommitted.
- 2026-10-26 — Awards tiles hover: (7) 3D tilt ±4.5° + cursor glare (JS handler in Rankings.jsx; only on hover-capable devices, respects reduced motion), (4) logo-mark lines draw in tile corner (TileMark, CSS stroke-dashoffset), (5) shimmer sweep on red Firm-of-the-Year tiles. Verified with a real hover: tilt vars set, mark drawn, glare on, shimmer moved. On touch devices marks show static at 50%. Uncommitted.
- 2026-10-26 — Pushed 0d52fd2 to origin/main (all v2 work incl. awards page). NOTE: two gh accounts are logged in (Shravani-Todankar active, techinfinitydevelopers inactive); plain 'git push' fails with 403 as Shravani-Todankar. Push with the techinfinitydevelopers token for the one command: git -c credential.helper= -c 'credential.helper=!f() { echo username=techinfinitydevelopers; echo "password=$(gh auth token -u techinfinitydevelopers)"; }; f' push origin main. Vercel redeploys from main. .claude/ is gitignored.
- 2026-10-27 — v2 main headings (hero h1, all section h2s incl. CTA band, and /v2/awards h1+h2s = 12 total) use a GSAP typewriter: v2/Typewriter.jsx (gsap + @gsap/react installed in client). All chars pre-rendered hidden, GSAP timeline reveals them + blinking caret, starts when scrolled into view via useInView; reduced-motion shows text instantly; aria-label keeps full text. Hero accent is now solid red italic (.x-accent) because a background-clip gradient ignored per-char reveal. Note: per-char spans lose kerning slightly. Dev-pane rAF throttled (~2fps) so typing looked slow in tests only. Uncommitted.
- 2026-10-27 — Awards logos (home strip + /v2/awards grid): no boxes, all 170x170 (130 mobile), grayscale+70% opacity, colour + scale 1.08 on hover; touch devices show colour. Awards section bg is now white because the PNGs have a pure-white backing (mix-blend-multiply was defeated by the strip's fade mask). Uncommitted.
- 2026-10-27 — Ribbon intro at top of /v2 (before hero): v2/RibbonIntro.jsx (420vh section, sticky 100vh stage, scroll → progress) + v2/Ribbon3D.jsx (three@0.169 + @react-three/fiber@8, lazy-loaded). Knot = torus-knot tangle morphing to a straight line (per-point stagger + writhe), satin red MeshPhysicalMaterial with canvas text texture 'True Value, True Values · Fairness · Integrity · Excellence', breathing idle, additive glow plane at the end; heading 'Clarity in Complexity.' via GSAP Typewriter (new active prop) when progress>0.84 + sub 'It was always one line'. Fallback (no WebGL / reduced motion): static flat red ribbon + heading. Verified p=0 knot, 0.3 loose bow, 0.55 wave, 0.98 line+heading in the throttled pane (rAF ~2fps so screenshots right after scrolling can be blank). Mobile + real-speed feel untested. Uncommitted.
- 2026-10-27 — /v3 created = copy of v2 page structure + ribbon intro; v2 restored WITHOUT ribbon (unchanged structure). src/v3: App3.jsx, Header3.jsx (base '/v3', brand '/v3'), Sections3.jsx (copies of the v2 files), RibbonIntro.jsx, Ribbon3D.jsx, v3.css (ribbon css only). SHARED with v2: v2.css (all page styles), fx.jsx, Typewriter.jsx, Mark.jsx, practiceMeta.js, AwardsPage (v3 links to /v2/awards). main.jsx routes /v3 → App3 and imports v3.css statically (lazy-chunk CSS isn't requested in prod). Style edits in v2.css affect both; JSX edits in v2/ or v3/ affect only that version. Uncommitted.
- 2026-10-27 — /v3 ribbon is now a full-screen PRELOADER (no header/footer): v3/RibbonPreloader.jsx (replaces RibbonIntro; fixed overlay z300, virtual progress from wheel/touch/arrow keys, Skip button + Esc, auto-leaves ~3.2s after the line+heading, slides up). App3 phases: 'pre' (only preloader) → 'leaving' (site mounts under lifting overlay so hero typing starts on reveal) → 'site'. No WebGL / reduced-motion → site opens directly. Scroll lock on <html> while active. Shown on every /v3 load (no sessionStorage). Verified with simulated wheel: preloader → site, overflow restored. Touch untested. /v2 unaffected. Uncommitted.
- 2026-10-27 — Ribbon ball reworked to match user's reference (pom-pom of loops): v3/Ribbon3D.jsx now builds 24 loops radiating from the core along Fibonacci-sphere directions with varied loop sizes (layers), CatmullRom-smoothed, N=1000; ribbon W=0.34 with its broad face turned outward (width = tangent × radial); deeper crimson twill texture; fog for depth (clears as it straightens); shadows on; camera z 8.2. Line length = ribbon length (~120 units, far wider than screen). Verified: ball fills ~75% height, loose-bow mid state, final line + heading. Uncommitted.
- 2026-10-27 — Ribbon ball mouse-interactive (v3/Ribbon3D.jsx): tilts toward cursor, drag-to-spin with inertia (mouse only; touch still drives unwind), loops near the cursor part (radial push in ball-local space), warm point light follows the cursor (+9 intensity on hover). All interaction fades out as the ribbon straightens. Cue text: 'Drag to turn · Scroll to loosen'. Verified hover + drag with real mouse events. Uncommitted.
- 2026-10-27 — Ribbon final-line glitches fixed (v3/Ribbon3D.jsx): (1) tilted/perspective line — idle spin grew with time (t*0.12) so rotation*calm never reached 0; now tied orientation is slerped to identity (Q_FLAT) by E; (2) blocky dark patches — glow plane was coplanar with the ribbon (z-fighting): glow now offset z -0.08 behind + renderOrder -1; self-shadow receive turned off once E>0.45 (shadow acne on the flat ribbon); (3) glow softened: opacity 0.55→0.3, width 4.5W→3W. Verified after 20s idle + drag. Uncommitted.
- 2026-10-27 — v3 heading morph: when the preloader leaves with the heading fully typed, a fixed clone (.x-morph) of 'Clarity in Complexity.' flies (GSAP 1.2s, power3.inOut; left/top/font-size/line-height/letter-spacing, glow fades) onto the hero h1's first part (.tw-part0) while the overlay slides up; then window event 'dsk:morph-done' {morphed:true} → hero Typewriter shows part 1 instantly (new Typewriter prop preset) and types the rest. Skip/unfinished heading → no morph (event morphed:false, hero types normally). Typewriter parts now carry classes tw-part tw-part{n}. Verified: clone created at heading position, hero ends fully typed; mid-flight frame not captured (throttled pane). Uncommitted.
- 2026-10-27 — Ribbon textured: procedural normal map (makeNormalMap in v3/Ribbon3D.jsx: twill diagonal + weft threads + raised selvedges + jacquard lettering from the same drawText as the colour map, Sobel → normals, regenerated after IrisUPC loads), normalScale 0.6, anisotropy 0.35, specularIntensity 0.45 with reddish specular (first try at 0.55 anisotropy/full specular looked silver/plastic). Uncommitted.
- 2026-10-27 — Ribbon now unwinds from BOTH ends (stagger by min(u,1-u): ends pull out left/right first, middle straightens last). Added 3-pass twist relaxation of the width direction per frame to remove sharp 'arrow' creases mid-transition. Verified mid wave state + final line. Uncommitted.
- 2026-10-27 — Final-line glow made subtle: opacity 0.3→0.13, width 3W→2.2W. Uncommitted.
- 2026-10-27 — Ribbon flip glitch (from user's screen recording ~14–16s): width direction was lerp(BALL.wd, UP) + neighbour sign-negate → passed through zero and flipped 180° frame-to-frame (Node sim: 30,004 point-flips over 400 frames). Now per-point quaternion slerp (BALL.q precomputed setFromUnitVectors(wd, UP)) + fallback to the previous frame's direction when edge-on (sim: 1 mild, worst dot -0.15). Also preloader progress is forward-only (trackpad bounce / scroll-up made the ribbon re-tie at ~12s in the recording). Test script: scratchpad/fliptest.mjs. Uncommitted.
- 2026-10-27 — Preloader reverse restored (Option A) with jitter filter in v3/RibbonPreloader.jsx: negatives within 260ms of a downward scroll = bounce (ignored); upward input must accumulate past a -0.035 dead-zone within one gesture (gap >320ms resets) before the ribbon re-ties; ArrowUp/PageUp count as deliberate. Tested: bounce ignored, small jitter ignored, deliberate scroll-up reverses, scrolling down resumes. Uncommitted.
- 2026-10-27 — Preloader sub-line changed from 'It was always one line' to 'Proactive, pragmatic and innovative legal advice' (verbatim from dsklegal.com About Us). One line at 1024px; likely wraps to 2 lines on phones. Uncommitted.
- 2026-10-27 — Awards logos normalised: new transparent PNGs in client/public/img/logos/award1..13.png (white bg removed by border flood-fill so inner whites survive, edge-softened, trimmed, fitted into 500x200 = 2x of 250x100). home.js logos → 'logos/awardN.png'. .x-logo boxes 250x100 (200x80 under 700px) on /v2 strip and /v2/awards grid (also used by /v3). Script: scratchpad/logos.py. Originals award*.png kept. Uncommitted.
- 2026-10-27 — Logos redone: colour-to-alpha vs white (smooth edges; old flood-fill + edge cut broke thin strokes, e.g. BENCHMARK), never upscaled; orientation boxes per user: horizontal (aspect ≥1.3: 4,5,6,10,12,13) → 360x200 file shown 180x100, vertical/square → 500x200 shown 250x100; CSS shows images at height 100px (80px mobile). Script scratchpad/logos2.py. Uncommitted.
- 2026-10-27 — Logo display fix: img height must be explicit px (100px / 80px mobile) — % height didn't resolve in the flex/grid tile so images showed at file size (500x200). Logo imgs now load eagerly (no loading=lazy) so the marquee doesn't reflow as they arrive. Verified all 13: horizontal 180x100, vertical 250x100, crisp. Uncommitted.
- 2026-10-27 — Logo spacing evened: files re-exported trimmed to their own content width (+8px) at 200px tall (scratchpad/logos3.py), so boxes = logo width (horizontal ≤180, vertical ≤250 at 100px tall). Marquee gap 72px (40 mobile) with padding-left = gap so -50% loop is seamless (measured: all gaps 72px, one-set shift = half track = 2530px). Uncommitted.
- 2026-10-27 — 'View all accolades' (Recognition card) now uses the v2 button: shared Recognition got an optional renderCta prop; App2/App3 pass <Magnetic><a class='x-btn x-btn-red'>…<b>→</b></a></Magnetic> (v1 unchanged). Verified hover: coral bg, red shadow, arrow slides, magnetic pull. Uncommitted.
- 2026-10-27 — Practice filter chips (v2 + v3): sliding dark pill (.x-chip-ind) measured from the active chip (useLayoutEffect + ResizeObserver + fonts.ready), glides via transform/width/height .55s; active chip text turns white with .22s delay so it isn't white-on-white before the pill arrives. Verified glide mid-flight and final alignment (dx 0, dw 0). Uncommitted.
- 2026-10-27 — Commit f72a2b9 pushed to main (techinfinitydevelopers token helper): v3 ribbon preloader + all ribbon fixes, logo normalisation, accolades button, practice chip glide. Everything above marked 'Uncommitted' is now in this commit. Vercel auto-redeploys.
- 2026-10-28 — /v2/awards: logo grid replaced by the same infinite marquee as the home Awards section. Extracted LogoMarquee({logos}) in v2/Sections2.jsx (Awards2 + AwardsPage use it). Verified: 26 items (2 sets), marq animation running, all imgs loaded. .x-ap-grid CSS now unused. Pushed (see git log).
- 2026-10-28 — v3 ribbon preloader plays once per browser: App3 sets localStorage 'dsk:ribbon-seen'=1 in onLeave (skip, Esc or auto-leave); later visits go straight to 'site'. /v3?intro replays it; storage errors → plays. Verified first visit / repeat visit / ?intro. Pushed (see git log).
- 2026-10-28 — v2 only: recognition/strengths cards (.recog .card) get a raised 'clay' 3D fill — 145deg light→dark gradient, white top-edge inset highlight, inner bottom shade, 3-layer outer shadow, hover lift 4px. Scoped via new root class .v2-home on App2 (v3 root stays .v2, so v3 unchanged — verified bg/shadow none on v3). Pushed (see git log).
- 2026-10-28 — v2 recognition cards restyled per user's reference (open box seen from the front), replacing the clay style: light rim 10px, ::before with 26px mitred CSS-border walls (top #cfcbc5 shade, left #dcd8d2, right #e9e6e1, floor #f3f1ed), recessed gradient back panel + inset shade, drop shadow down-right; padding = rim+wall+30. Mobile: rim 8 / wall 16. Still .v2-home only (v3 untouched). Verified desktop 1280 and mobile. Pushed (see git log).
- 2026-10-28 — Both recognition-card 3D experiments (clay, then open box) reverted at user's request; v2.css + App2.jsx back to c04f387 (no .v2-home class). Not committed (nothing to commit except this log).
- 2026-10-28 — Tab titles per version (URLs unchanged): main.jsx sets document.title — '/' 'DSK Legal — Classic (v1)', /v2 'DSK Legal — Redesign (v2)', /v3 'DSK Legal — Ribbon Intro (v3)'; AwardsPage 'Awards & Recognition — DSK Legal (v2)'. Versions: v1 /, v2 /v2 (+ /v2/awards), v3 /v3; v4 pending user files. Verified all 4 titles. Pushed (see git log).
- 2026-10-28 — Tab titles renamed per user: v1 'DSK Legal — Classic', v2 'DSK Legal — DSK Liked Version', /v2/awards 'Awards & Recognition — DSK Liked Version', v3 'DSK Legal — Ribbon Intro' (replaces the (v1)/(v2)/(v3) titles above). URLs unchanged. Verified all 4. Pushed (see git log).
- 2026-10-28 — /v3/awards added: main.jsx routes /v2/awards and /v3/awards to the same AwardsPage, which picks home ('/v2' or '/v3') from the path → Header2/Header3, breadcrumb, footer link, tab title (DSK Liked Version / Ribbon Intro). v3 'View all awards' button (Sections3) and v3 footer now link /v3/awards. No server/vercel change needed (SPA fallback). Verified /v3, /v3/awards, /v2/awards. Pushed (see git log).
- 2026-10-28 — v4 'Deloitte Nav design' created at /v4 (+ /v4/awards): exact copy of v2 — src/v4/App4.jsx, Header4.jsx (base /v4), Sections4.jsx (awards CTA → /v4/awards); other v2 modules (fx, Mark, Typewriter, practiceMeta, v2.css) are shared from ../v2, so header-only redesign goes in Header4. main.jsx: isV4 route + title 'DSK Legal — Deloitte Nav design'; awards regex /v[234]/awards. AwardsPage picks Header2/3/4 + name by path. Verified /v4 (10 sections, same as v2), /v4/awards, v2 and v3 unchanged. Pushed (see git log).
- 2026-10-28 — v4 nav rebuilt in Deloitte style (measured from deloitte.com/in, optional cookies rejected): src/v4/Header4.jsx rewritten (classes .dl-*), styles in new src/v4/v4.css (imported statically in main.jsx). Spec: fixed 48px #000 bar; white logo (filter invert); items Who we are / What we do / Our Thinking (click → slide-down) + Careers link; right: Search (panel with live filter over practice areas, sub-areas, sectors), globe 'IN - EN' locale dropdown (India/UAE), contact icon. Slide-down #121212: #292b2c 204px tab column (20px/300, active tab #121212 + accent), 3 link columns (16px/300), featured card with 2px accent left rule (hidden <1100px). Deloitte green → DSK red #ef3a40. <1024px: logo + search + contact + burger → full-screen drill-down (menu → tabs → links). Utility strip/Contact pill/sliding highlight of v2 header dropped in v4. Sections4 testimonials got id="testimonials". All links point to real sections/pages. Verified desktop panel, search, mobile drill-down, /v4/awards, v2 unchanged, no console errors. Pushed (see git log).
- 2026-10-28 — Recognition/Strengths cards (.v2 .recog .card → v2, v3, v4; v1 untouched): yellowish --paper #f7f4ef replaced by neutral grey gradient #f7f7f8→#f1f1f3 + 1px #e6e6e9 border; soft raised 3D (inset white top highlight, faint inner bottom shade, 3-layer outer shadow), hover lift 4px. User picked 'raised card' after earlier clay/open-box reverts. Verified computed styles on /, /v2, /v3, /v4. Pushed (see git log).
- 2026-10-28 — v4 nav recoloured to DSK brand (user ask): v4.css now uses tokens on .dl — bar/panel #fff, tab column #f4f4f5, text ink #292929, hover #000, accent red #e11e25, secondary grey #9a9c9e, lines #e6e6e9; bar has 1px bottom line; logo back to original colours (invert filter removed). Layout unchanged. Verified desktop panel + mobile menu. Pushed (see git log).
- 2026-10-28 — Country selector: names replaced by round flags (new src/v2/Flags.jsx, inline SVG India + UAE, circle clip, title/aria-label keep the name). Used in Header2, Header3 and Header4 (v4 locale dropdown). Dropdown is now a compact row of 34px circles; selected one has a red ring, hover scales 1.08. CSS appended to v2.css (.xh-country) and v4.css (.dl-locale). Verified v2 visually, v3/v4 render 2 flags. Pushed (see git log).
- 2026-10-28 — Country selector changed per user: each option = round flag (22px) + country name in a vertical list (flag-only row dropped). Same in Header2/3/4; CSS in v2.css (.xh-country li a flex) and v4.css (.dl-locale li a flex). Selected = red text (original style). Verified v2. Pushed (see git log).
- 2026-10-28 — v4 country selector matched to v2: locale dropdown restyled as white rounded card (radius 14, rows radius 10, 600 weight, hover #f4f4f5 + red) with flag + name; 'IN - EN' button shows the current country's flag instead of the globe icon (IconGlobe removed); mobile menu footer India/UAE links now have flags. Fix: Flags.jsx clip ids made unique per instance (useId) — shared ids rendered square flags when the first copy was inside display:none. Verified desktop dropdown + mobile footer round flags. Pushed (see git log).
- 2026-10-28 — v2 only: header no longer morphs into the floating pill on scroll — Header2 drops the ' sc' class (stays full-width flat bar with red utility strip; hide-on-scroll-down kept). v3 (Header3) still morphs. Verified after 300px scroll: /v2 + /v2/awards class 'xh', radius 0, full width; /v3 'xh sc', 999px, 1100px. Pushed (see git log).
- 2026-10-28 — v2 header: red utility strip now folds away on scroll (>40px) via new 'nostrip' class in Header2 + '.xh.nostrip .xh-top { height:0; opacity:0 }' in v2.css; full-width bar stays pinned at top 0 (still no pill). Strip returns at page top. v3 unchanged (pill). Verified: v2 strip 40→0→40, bar radius 0 at top 0. Pushed (see git log).
- 2026-10-28 — v2 only: typewriter heading animation removed. Typewriter.jsx checks path /^\/v2(\/|$)/ (STATIC) → chars rendered already '.on', GSAP timeline skipped, no caret. Covers /v2 and /v2/awards; v3, v4 and /v3|/v4/awards still type. Verified: /v2 240/240 chars visible at load, /v2/awards 82/82; v3/v4 start hidden (animated). Pushed (see git log).
- 2026-10-28 — v4 hero empty band removed: App4 root (and AwardsPage when /v4) gets class 'v4'; v4.css sets .v4 .x-hero min-height 0 (was 100vh → content sat at bottom with a big gap on tall screens) and .x-hero-in padding-top 112px (88 mobile), .x-ap-hero 120px (96 mobile) since the v4 bar is only 48px. Verified gap bar→eyebrow = 64px at 2000x1220 and 1280x800 (40px mobile); v2 unchanged. Pushed (see git log).
- 2026-10-28 — v3 hero: each of the 10 slides has its own copy (eyebrow, typed h1 with accent, body, red CTA link) via SLIDE_COPY in v3/Sections3.jsx; slide 1 = data.hero (keeps preloader morph). Copy uses only DSK site facts (values, profile, 300+/74, knowledge, rankings, 14 practices, testimonials, offices, contact). Hero copy remounts per slide (key) and re-types; after the first change fades are quicker (.x-quick in v3.css). v3 testimonials section got id='testimonials'. Verified all 10 slides switch text + CTA href. v2/v4 untouched. Pushed (see git log).
- 2026-11-02 — Analysed bakermckenzie.com/en/people for a v2 'People' directory: keyword search, A–Z letter filter (URL ?letter=A&sort=2), results count 'Showing 24 of N', grid/list toggle, sort (Level/Office/Surname), 'Load More Contacts' (24 per batch), card = photo, name, title, office, phone, email; profile page = title, office, phone, email, vCard, biography, practice focus, representative matters, memberships. Feasible in v2 UI (/v2/people + /v2/people/:slug, client-side filtering). Blocker: repo has NO team data (names/photos/titles); dsklegal.com was unreachable from this machine (browser pane denied, curl returned 000). Nothing built yet.
- 2026-11-02 — /v2/people built (Baker McKenzie-style) with PLACEHOLDER data: v2/peopleData.js (60 invented people, deterministic, unique slugs; real office phones + Contactus@dsklegal.com), v2/PeoplePage.jsx (directory: keyword search, A–Z surname filter with empty letters disabled, Practice/Office/Level selects, Clear all, sort Level/Office/Surname, grid↔list, 'Showing x of y', Load more 12; filters synced to URL query; profile /v2/people/:slug: initials avatar, phone/email/vCard download, bio, matters, education, sticky side card, related people; 'not found' state). 'Sample profiles: placeholder data' note shown on both pages. main.jsx route /^\/v2\/people(\/[^/]+)?$/; Header2 'Our Team' → /v2/people (new link() helper keeps absolute hrefs); Footer teamHref prop (v2 home + people page). CSS appended to v2.css (.x-pp-*, .x-pf-*). Verified desktop 1440 + mobile 375 (no h-overflow): filters, URL sync, load more, sort, list view, profile page. v3/v4 untouched. Replace peopleData.js with real team data before launch. Uncommitted.
- 2026-11-03 — /v2/people now uses REAL data from dsklegal.com/team-member: 90 members (name, designation, office, phone, email, LinkedIn, practices, sectors, education, memberships, languages, experience bio, key assignments, activities, awards) scraped via the Browser pane (curl gets 406 from Mod_Security) into v2/peopleData.js (generated, ~290 KB; script scratchpad/dsk/build.mjs). Photos: 90 local copies public/img/team/<slug>.jpg (300x300, ~1 MB). Filters use the site's own 14 practice values (p.tags = canonical match of free-form profile practice names; 8 profiles have none), 6 offices (Bengaluru, Chennai, Delhi, Dubai, Mumbai, Pune), 8 designations (Managing Partner … Firm Management). PeoplePage: Avatar with initials fallback, real tel/mailto/LinkedIn/vCard, profile sections only render when data exists, placeholder notes removed. Verified: filters, search, 12/12 photos load, profile desktop+mobile (no overflow). Not scraped: Dubai has 0 members listed on the site. Content is DSK's own public site text; re-scrape if the team changes. Uncommitted.

## 2026-11-03 — /v2/people card hover animation
- v2.css (appended): hover = light red panel wipes up from bottom (no black, per user). Replaced earlier shine/zoom/underline version at user's request. Also fixed fadeUp `both` fill-mode blocking hover lift. Hover-only, reduced-motion safe. Uncommitted.

## 2026-11-05 — v4 chosen: drafts folder + v4 people/awards links
- Client picked v4. Draft sources moved to `client/src/draft/` (git mv): `v1/` (App, Header, Hero, Content), `v2/App2.jsx`, `v3/` (all). Shared stuff stays: `components/{About,Footer}.jsx`, `hooks.jsx`, `v2/*` (Header2, Sections2, fx, Mark, Flags, Typewriter, practiceMeta, Rankings, AwardsPage, PeoplePage, peopleData) because v4 + pages import them. URLs unchanged (/, /v2, /v3, /v4).
- /v4/people(/:slug) now exists: PeoplePage is version-aware (`home` = /v2 or /v4: header, wrapper class, links, footer, tab title). main.jsx route `/^\/v[24]\/people…/`.
- Header4: 'Our Team' link + new 'Our People' tab (Meet our team, Partners & leadership → ?level=Partner) in 'Who we are'; Awards link already there. App4 footer teamHref=/v4/people.
- Verified: build OK; /, /v2, /v4, /v2|v4/awards, /v2|v4/people, /v4/people/anand-desai render, links stay in /v4. /v3 loads with no console errors (preloader canvas; animation throttled in pane). Uncommitted.

## 2026-11-05 — v4 is now the main site; drafts unrouted
- Routes: `/` = v4 home, `/awards`, `/people`, `/people/:slug` (main.jsx). Old `/v1..v4` prefixed URLs and any unknown path redirect (history.replaceState) to the matching live page or `/`. Draft apps (v1 classic, v2 home, v3 ribbon) are NOT routed or imported → not bundled (dist has only App4, AwardsPage, PeoplePage chunks). Sources kept in `client/src/draft/` (v1/, v2/{App2,Header2}, v3/).
- Header4/App4/Sections4 links now `/awards`, `/people`; Header4 section anchors use `/#…` on sub-pages. AwardsPage + PeoplePage are v4-only (Header4, `v2 v4` wrapper); person slug = pathname segment [2]. Tab title 'DSK Legal'.
- Limitation: redirect is client-side (SPA); no server-side 301. Shared modules still live in src/v2 (Mark, fx, Flags, Typewriter, practiceMeta, Rankings, Sections2, pages) and src/components (About, Footer).
- To revive a draft: re-add its lazy import + route in main.jsx (v3 also needs `draft/v3/v3.css` imported).
- Verified: build OK; /, /awards, /people, /people/anand-desai render with v4 header; /v2, /v3, /v4, /v4/awards, /v2/people, /random redirect. Uncommitted.

## 2026-11-05 — /about page (v4 design)
- New `client/src/v2/AboutPage.jsx` (route `/about` in main.jsx; sources: dsklegal.com/about-us — page is only a title, 6 paragraphs and one "We believe in" graphic; scraped via Browser pane, curl gets 406). Sections: dark hero (x-ap-hero) → stats card (2001 / 300+ / 74 / 6 offices; CountUp) → story (paras 1–2 + office chips → /#offices) → 3 pillar Spotlight cards (paras 2–4 split) → dark "We believe in" list (graphic re-set as text, 6 items, highlighted words red) → summary (paras 5–6) + Meet our team CTA → CtaBand → Footer.
- CSS appended to v2.css (`.x-ab-*`). Header4: 'About DSK Legal' + 'Firm Profile' → /about. Footer got `aboutHref` prop → inserts 'About Us' after 'Home' (all v4 pages pass it).
- Headings/pillar titles are my wording, body copy is verbatim from the site; stats '6 offices' = 5 India + UAE per source. Verified at 1440 + mobile (no h-scroll). Uncommitted.

## 2026-11-05 — Typewriter only on home
- `v2/Typewriter.jsx`: `isStatic()` = pathname !== '/' → on /about, /awards, /people(/:slug) (incl. CtaBand heading) every char renders with class `on` and no GSAP timeline; home (`/`) keeps the typing animation. Replaces the old '/v2'-only STATIC check. Verified via iframes: home 0/240 chars pre-on, other pages 100% on. Uncommitted.

## 2026-11-05 — Inner pages from dsklegal.com: /practice, /practice/:slug, /sectors, /knowledge, /careers, /contact
- Scraped via Browser pane (curl 406): 14 practice pages (intro, services w/ bullets, key contacts), knowledge-centre (first 8 per tab ×3), careers copy, sectors intro. Receiver: scratchpad/recv.mjs → dsk2.json → scratchpad/build2.mjs generates `v2/practiceData.js` (PRACTICE_PAGES; contacts matched to /people slugs, all 14 pages 0 unmatched) + `v2/knowledgeData.js`. Re-scrape rather than hand-edit.
- New files (v2/): PageShell (loads /api/home, Header4 + Footer; PageHero), PracticePage (index + detail: accordion services w/ #anchor deep links, sticky TOC, key-contacts → /people/:slug, prev/next), SectorsPage (intro verbatim + searchable list from menu.sectors; tiles → /contact?topic=), KnowledgePage (3 tabs + search; cards open the article on dsklegal.com), CareersPage (6 culture values, Internship/Apply → dsklegal.com/Internship/ & /job/, team photo public/img/careers.jpg), ContactPage (form → mailto:Contactus@dsklegal.com, no backend; offices+phones from data.offices), practiceLinks.js (practiceHref/serviceHref/svcId).
- Wiring: main.jsx route regex + PAGES map; Header4 (practice/sector/knowledge/careers/contact links, search hits deep-link to practice pages); Footer defaults (/awards,/people,/about; Home,Careers,Contact map); home practice 'Explore Practice' → /practice/:slug. CSS appended to v2.css (`.x-pg-*`, `.x-sc-*`, `.x-kc-*`, `.x-cr-*`, `.x-ct-*`).
- Not done / limits: sector pages have no per-sector content on the source (list only); knowledge shows 8 latest per tab (+ link to full archive), articles not replicated; careers 'Open Positions' list is loaded dynamically on source → we link to dsklegal.com/job/; Dubai/Abu Dhabi street addresses not on source. Verified: build OK, all routes render, no h-scroll at 375px, nav/footer links. Uncommitted.

## 2026-11-06 — Knowledge article pages + career application forms
- /knowledge/:slug (v2/ArticlePage.jsx): all 24 listed posts scraped (fetch + whitelist sanitizer: strong/em/u/br/a) → `v2/articleData.js` (ARTICLES: slug,title,pdf,blocks[p|h3|h2|ul|ol|quote|hr|byline]). Newsletter "Click here to download" para removed → PDF button (links to the PDF on dsklegal.com). Bold-only paragraphs → h3. Author names linked to /people/:slug when matched (3 unmatched keep LinkedIn: Yashaswini Basu, Shubhra Shastri, Ishan Handa). Prev/next + 3 related. KnowledgePage cards now open /knowledge/:slug (no longer external). Only the 24 posts in knowledgeData (8 per tab) have pages; older archive still on dsklegal.com.
- Forms: /careers/internship (INTERN_FORM, 7 sections) and /careers/apply (JOB_FORM, 10 sections) — v2/ApplyPage.jsx generic renderer + v2/applyData.js (generated by scratchpad build3.mjs from the live dsklegal.com/Internship and /job forms: labels, options, required flags). Conditional fields: course → year of study (5yr/3yr/none for LLM); Applying For → Support Function shows Function; Legal shows practice area; 'Other' qualification shows free text; experience shows once Applying For chosen. Validation: required, email, 10-digit mobile (no +91), CGPA 60–100, CV pdf/doc/docx/rtf ≤5MB, declaration checkbox. Careers cards now link to these internal forms.
- DEVIATIONS from source: free-text answers = textareas; dates = date input; hidden duplicate 'University/Board' boxes dropped; practice-area fields Legal-only; 'Other practice areas' optional.
- SUBMIT IS NOT A REAL SUBMISSION: no mail/storage backend → valid form opens mailto:Contactus@dsklegal.com prefilled with answers; CV file can't be attached via mailto (user told to attach). mailto length limits may truncate long job forms. Needs backend (email service / API + file storage) to go live.
- CSS appended to v2.css (.x-af-*, .x-ar-*). Verified: routes, conditional logic, validation, no h-scroll at 375px. Uncommitted.

## 2026-11-06 — UI polish: Knowledge Centre + Internship/Job forms
- Knowledge (`v2/KnowledgePage.jsx`, `.x-kc-*`): tabs show counts, search with icon + result count, first post of a tab is a full-width featured card, cards equal height with hover top bar (no more curved border-top artefact), lining numerals in titles, separate "By <authors>" line + clean summary, PDF chip, footer row with arrow; mobile tabs scroll horizontally. Card authors/summary/pdf are derived into `knowledgeData.js` by scratchpad `build4.mjs` (run build2 then build4 if re-scraping).
- Forms (`v2/ApplyPage.jsx`, `.x-af-*`): two-column layout — sticky left rail with section steps (active-on-scroll via IntersectionObserver, ✓ when a section's required fields are filled), progress bar + "x of y required fields done"; sections are cards with a header bar (red top rule, number, title, Optional pill); custom select arrow, styled file input, wide fields for long labels/placeholders; error summary under the actions; on <1000px the rail becomes a sticky horizontal pill bar. Fixed mobile overflow (grid minmax(0,1fr)).
- Verified at 1440 and 375: no h-scroll on /knowledge, /careers/internship, /careers/apply, /knowledge/:slug. Uncommitted.

## 2026-11-06 — UI polish: knowledge article pages (/knowledge/:slug)
- `v2/ArticlePage.jsx` + `.x-ar-*`: hero with type pill, date, min-read (210 wpm) and Download-PDF button for newsletters; thin red reading-progress bar under the header; authors box ("Authors" label) at top of body; larger lead paragraph; footnote paras ([n]) in small grey; h3 sections separated by rules; sticky side column: "In this article" TOC (≥3 headings, active-on-scroll), PDF card, Share (LinkedIn/Email/Copy link), back link; related cards show authors; prev/next. Fixed: `.lead` class clashed with a global style (renamed `x-ar-lead`), lining numerals, mobile spacing. Verified at 1440 and 375 (no h-scroll on 5 pages). Uncommitted.

## 2026-11-12 — Admin dashboard (WordPress-style CMS) at /admin
- **What:** Express-backed content dashboard. Edits go live on the site immediately. Sections: Dashboard (at-a-glance, quick draft, recent enquiries, activity), Knowledge (24 posts: block editor, PDF, publish/draft), Team (90 people), Practice Areas (services editor + key contacts), Media (upload JPG/PNG/WebP/GIF/PDF ≤6MB), Inbox (contact, internship/job applications with private CV download, newsletter subscribers + CSV), Users (admin/editor roles), Profile (password).
- **Server** (`server/cms/`): `store.js` (JSON files in `server/content/`, seeded on first run from `client/src/v2/{people,practice,knowledge,article}Data.js`), `auth.js` (scrypt hashes, HMAC cookie `dsk_admin` HttpOnly+SameSite=Strict, 12h, 6 failed logins → 15 min lock, password change invalidates sessions), `routes.js` (`/api/admin/*`; every field rebuilt by a validator; article HTML sanitised to a/b/strong/i/em/u/sup/sub/br; writes need header `X-Requested-With: dsk-admin` = CSRF guard; SVG uploads refused). `server/index.js`: `/api/content` (published overlay), `/api/subscribe` now stored, `/api/forms/{contact,internship,job}` (rate-limited, honeypot `website`, CV ≤5MB stored in `server/content/private/`, never served statically), `/uploads` static.
- **Client** (`client/src/admin/`: Admin.jsx, Editors.jsx, ui.jsx, admin.css; route `/admin`, noindex). Site wiring in `main.jsx`: `applyCms()` fetches `/api/content` (2.5s timeout) and splices into the exported PEOPLE / PRACTICE_PAGES / KNOWLEDGE / ARTICLES arrays in place before any page module loads, so no page code changed; no API → hardcoded data. ContactPage + ApplyPage POST to `/api/forms/*` first, mailto fallback if the API is missing/refuses.
- **First login:** admin account auto-created on first server start. Username `admin`; random password printed in the server console and saved to `server/content/first-run-password.txt` (gitignored). Change it under Profile, then delete the file. `ADMIN_PASSWORD` env var sets it instead.
- **Limits / decisions:** `server/content/` is gitignored (holds credentials, PII, CVs, edits): back it up separately; it is NOT in git so a fresh clone starts from the hardcoded data. CMS is disabled on Vercel (read-only FS, no persistent disk) and will not run on BigRock shared cPanel without Node: needs a Node host with a persistent disk (VPS/Railway/Render), or a PHP port of this API. Home page, awards, menu, sectors text are not editable yet (still `server/data/*.js`). Newsletter/applications are stored only: no email notification yet (ZeptoMail planned). Slug is fixed after creation (renaming a title keeps the URL). Photo upload for people goes to `/uploads/…`.
- **Verified (Browser pane, localhost:5001):** login (bad pw → 401, throttling in code), dashboard, list + editors for people/posts, edit phone in UI → `/api/content` and `/people/anand-desai` show it, reverted; public contact form → inbox → delete; mobile 375px no h-scroll on all 8 admin routes; API tests: CSRF 403, sanitiser strips script/onerror/javascript: links. NOT tested: file upload UI, user add/remove UI, CV upload + download, practice editor save, Vercel behaviour. Uncommitted.

### Build log — 2026-11-12
| Item | Status |
|---|---|
| Admin API (auth, CRUD, media, inbox, users) | done, curl-tested |
| Admin UI (8 screens) | done, browser-checked desktop + 375px |
| Site reads CMS content | done (in-place overlay), verified on /people |
| Forms → inbox (contact, internship, job, subscribe) | done; contact verified, apply forms not exercised in browser |
| Commit/push | not done (needs user's go-ahead) |

## 2026-11-12 — Admin v2: Pages+SEO, Site settings, Microsoft 365 email, Audit log, Backup, Media
- **Pages (`#/pages/<id>`)**: dropdown of 11 fixed pages (home, about, awards, people, practice, sectors, knowledge, careers, internship, apply, contact). Per page: meta title/description (char counters, Google-style preview), social image, noindex, Reset. Pages whose hero is overridable (practice, sectors, knowledge, careers, internship, apply, contact) also get Heading (`*asterisks*` = highlighted words) + intro line. NOT editable: home/about/awards/people body text (SEO only). Detail pages (knowledge/team/practice) get SEO automatically from their content.
- **SEO delivery**: server serves `index.html` with title, description, og:*, canonical, robots filled per URL (`server/cms/head.js`, `express.static` has `index:false` so `/` is not bypassed); `/admin` always noindex; `robots.txt` + `sitemap.xml` generated (need Website address in settings; sitemap 404s without it or when site-wide noindex is on). Client mirrors via `client/src/seo.js` (`seoTitle`, `applyMeta`, `headingParts`, `siteEmail`); `/api/content?path=` returns `seo` + `site`.
- **Site settings** (`settings.json`): site name, website address, default description, default share image, public contact email (overrides header email via `/api/home`, Contact/Apply mailto fallback, Careers/CTA links), phone, site-wide noindex toggle.
- **Email (Microsoft 365)** (`mail.json`, `server/cms/mail.js`, nodemailer): smtp.office365.com:587 STARTTLS; mailbox + password (AES-256-GCM with key derived from `_secret.json`, never returned to the browser), From, notification recipients, optional auto-reply with `{name}`, "Save and send test". On every contact/internship/job submission: email to recipients (CV attached) + optional auto-reply, result saved on the entry (`mail` field, shown in Inbox). Needs Authenticated SMTP enabled on the mailbox in M365 admin; tenants with MFA/security defaults need an app password or SMTP AUTH allowed; basic SMTP auth may be retired by Microsoft → OAuth later. **NOT tested against real Microsoft** (sandbox has no outbound; test returned "Connection timeout" as expected).
- **Audit log** (`audit.jsonl`, rotates at 8 MB): logins (success, failed, blocked), every content/page/settings/media/user/backup/restore action with user + IP; searchable, paged, CSV export, admin-only. Replaces `activity.json` (old file is unused).
- **Backup** (`server/cms/backup.js`, adm-zip): download ZIP (always: pages, posts, team, practice, settings, media; opt-in: submissions, CVs, users) or save on server (`server/content/backups/`, newest 20 kept); restore needs typing RESTORE, only whitelisted names are read (no path extraction), auto-saves a `-pre-restore` full backup first (undo). Mail password + `_secret` never included.
- **Media** (own section, upgraded): drag-and-drop, All/Images/PDFs filter + search, multi-select bulk delete, "used ×N" detection (deleting a used file warns).
- **Infra fix**: all CMS code moved behind `server/cms/mount.js`, dynamically imported only when not on Vercel (previously `store.js` mkdir would have crashed the serverless function). Verified `VERCEL=1` loads. Root + server `package.json` now include nodemailer and adm-zip.
- **Verified**: API (pages, head tags, settings validation, sitemap/robots, mail save + no plaintext password in file, backup → delete post → restore → post back, audit rows); Browser: page SEO + heading + lede edit → /contact shows new title, og:title, h1, intro (then reset); media upload/svg refused/used-count/delete; backup save-on-server; email tab renders; mobile 375px no overflow except Backup (fixed by wrapping table, rebuilt, not re-measured). NOT tested: restore via UI, real SMTP, auto-reply, CV email attachment, user add/remove, Settings→General save in UI.

### Build log — 2026-11-12 (v2)
| Item | Status |
|---|---|
| Pages dropdown + SEO fields | done, verified end-to-end |
| M365 email setup + notifications | built, UI verified; real send untested |
| Audit log | done, verified |
| Media section upgrade | done, verified |
| Site settings section | done; API verified, UI save not clicked |
| Backup export/restore section | done; API round-trip verified |
| Commit/push | not done |

## 2026-11-12 — Admin v3: sidebar dropdown groups + Add Page (custom pages)
- **Sidebar groups** (WordPress-style, `Admin.jsx` `NAV` + `activeSub`): Pages → All Pages / Add Page; Media → All Media / Upload Media Files; Site settings → General / Email (Microsoft 365); Users → All Users / Add User; Profile → Your Profile / Change Password. Active group is always open; other groups toggle with the chevron; on mobile (<960px) submenus show inline for open groups. Routes: `#/pages`, `#/pages/new`, `#/pages/<id>` (fixed-page SEO editor with dropdown), `#/pages/custom/<slug>`, `#/media`, `#/media/upload`, `#/settings/general|email`, `#/users`, `#/users/new`, `#/profile`, `#/profile/password`.
- **Add Page = custom pages**: new collection `custom` (`custom.json`): title, web address (slug, fixed after publish; reserved words rejected), intro, content blocks (paragraph/heading/lists/divider, HTML whitelisted), SEO (title, description, share image, noindex), Published/Draft. Served at `/<slug>` by `v2/CustomPage.jsx` (main.jsx treats any unknown single-segment path as custom; unknown slug shows a "Page not found" view, HTTP still 200). SEO tags injected server-side for them; included in sitemap.xml (unless noindex) and in backups (`data/custom.json`). `/api/content` carries `custom` → `window.__CUSTOM`.
- Not done: custom pages are single-level (no `/legal/privacy`), not in the header/footer menu (add links manually or ask dev), no revisions.
- **Verified**: created a test page in the UI → live at /qa-privacy-policy with `<script>` stripped → deleted; all 10 new routes render correct h1/active sub; mobile 375px no overflow on 7 routes. Not clicked: Add User submit, Change Password submit (logic split from old form, untested), upload-mode drag-drop.
### Build log — 2026-11-12 (v3): sidebar groups done, Add Page done, uncommitted.

## 2026-11-12 — Media details panel (WordPress attachment details)
- Click a media thumbnail (or "Details") → modal: preview, Uploaded on, Uploaded by, **Used in** (links to the Team/Knowledge/Practice/Page/SEO/Settings entries that reference the file), File name/type/size, Dimensions (read from PNG/JPEG/GIF/WebP header), editable Alternative Text, Title, Image Caption, Description, File URL + Copy, Save details, Open file, Delete permanently (warns if used). Skipped the screenshot's Elementor "Status/Connect" rows (WordPress-plugin specific).
- Server: `server/cms/media.js`, `media.json` (alt/title/caption/description/uploadedBy/dim per filename; recorded on upload, dropped on delete, included in backups as `data/media.json`); `GET/PUT /api/admin/media/:file`. Files uploaded before this change show uploader "—" and upload date = file date.
- Limit: alt/caption/description are stored but the public site does not render them yet (photos use the person's name as alt); wiring them in is a follow-up. Verified in browser: details show, used-in detected via settings, alt saved via UI; test file removed, settings restored.
- (2026-11-12) Media UI restructure: tiles min 200px with wrapping action row (Details / Copy URL / Delete no longer spill out); details modal now 2-column — left: preview on checkerboard + key/value card (uploaded on/by, file name/type/size, dimensions); right: cards "Used in" (chips), "Details" (alt, title, caption, description, labels above inputs), "File URL" (+Copy); sticky footer with Save details (disabled until changed), Open file, Delete permanently. Verified at desktop in browser; mobile layout (single column) not re-measured. Uncommitted.

## 2026-11-12 — Careers (jobs) section in admin
**Ask:** "career wala bhi page add karo dashboard me job k lie".
**Done:**
- New `jobs` collection (server/cms): validator `clean.jobs` (title, jobId, department Legal|Support Function, office, type, experience, summary, responsibilities[], requirements[], closingDate, published); in `KEYS`, mount warm-up, backup `DATA`, stats count `jobs`.
- `/api/content` returns `jobs` (published and not past closingDate) → `window.__JOBS` (main.jsx).
- Admin: sidebar "Careers" (All Jobs / Add Job / Applications→Inbox), `JobEditor` in Editors.jsx, Listing for jobs, dashboard "Open job positions" tile.
- Public: `/careers` "Open positions" accordion (hidden when no jobs); "Apply for this role" → `/careers/apply?job=<jobId|title>` prefills the "Job ID" field in ApplyPage.
- CSS `.x-job*` appended to v2.css.
**Verified (local, browser):** created job via admin UI → shown on /careers → apply link prefills Job ID → test job deleted. Server restarted to load new routes.
**Not done:** mobile re-check of openings accordion; not committed.
## Build log
- 2026-11-12 jobs collection + Careers admin + public openings: build OK, uncommitted.

## 2026-11-12 — Job dropdown on apply form
`ApplyPage.jsx` `withJobs()`: when CMS jobs exist, the "Job ID" text field becomes an "Open position" select (N/A + each job, "Title (JobID)"); `?job=` preselects by jobId/title. No jobs → original text field. Verified locally with a temp job (deleted). Build OK, uncommitted.

## 2026-11-13 — Full system check
Throwaway instance (CMS_DIR=scratchpad, port 5099) used so real content was untouched. Passed: build + syntax, 11 public routes + detail pages, CSRF (403), auth (401 unauth, bad login 401, throttle 429 after 5 fails), editor role blocked from settings/audit/backup/users/mail (403), jobs CRUD (validation, expiry + unpublished hidden), reserved slug, HTML sanitising, forms (honeypot, bad CV rejected), SVG upload refused, password length rule, backup create, logout, no path traversal, VERCEL=1 import, 375px overflow none.
Open: sitemap 404 until Site URL set; unknown URLs return 200 (soft 404); admin UI screens not re-checked today (session expired); real M365 SMTP untested; 50 files uncommitted.
## Build log
- 2026-11-13 full check done, no code changes.

## 2026-11-13 — 404 page, sitemap, Menu tab, roles
**Ask:** 404 page; /sitemap.xml; "Menu" tab in dashboard; roles (SEO, Admin, …); list pending items.
**Done:**
- **404:** `v2/NotFoundPage.jsx` (+ `.x-nf-*` css); main.jsx routes unknown paths to it (URL kept, noindex); CustomPage missing slug → same page. Server `exists()` in mount.js answers unknown paths (incl. missing people/practice/knowledge slugs, missing assets) with real **404** status; `/vN/...` draft URLs still 200 (client redirects).
- **Sitemap:** works with no config — absolute URLs use Site URL setting, else request origin (`req.protocol` + host, `trust proxy` on). robots.txt always lists it. Set Site URL = https://dsklegal.com at go-live.
- **Menu tab** (`#/menu`, cap `menu`): `server/cms/menu.js` (menu.json, validated; builtin ids who/what/thinking/careers keep mega-menu content, label/order/hide editable; custom links + dropdowns; country selector). `/api/content.menu` → `window.__MENU`; Header4 overlays it (feature card optional). Backup includes menu.json.
- **Roles** (`auth.js` ROLES/caps): admin (all), editor (content, pages, seo, jobs, media, menu, inbox), seo (seo, media), hr (jobs, inbox, media), support (inbox). `requireAuth(cap)`; collection writes, media, inbox, pages, settings, menu enforced per cap. SEO role: page meta only (heading/lede preserved), custom page meta only, settings SEO fields only (contactEmail/phone protected), no mail. `/api/admin/roles`, `PUT /users/:id/role` (admin; not self; invalidates that user's sessions). Admin UI: nav/sections/dashboard gated by `user.caps`; Users page has role legend + inline role select.
**Verified:** throwaway instance (CMS_DIR scratch, port 5099): role×action matrix, SEO limits, role change, menu validation (javascript: href dropped), sitemap/robots fallback, 404 statuses; browser: 404 page, header overlay, Menu editor, Users page. Real server on :5001 restarted with new code.
**Not verified:** mobile layout of Menu editor/404; real M365 SMTP.
## Build log
- 2026-11-13 404 + sitemap + Menu + roles: build OK, tested on temp instance, uncommitted.

## 2026-11-13 — Mobile check (375px)
Temp instance (port 5099) with a job, custom page, custom menu. **Overflow:** none on `/`, `/careers` (opening expanded), `/careers/apply`, `/contact`, `/knowledge`, `/nope` (404), `/people/zzz`, `/policy`, and all 22 admin routes (dashboard, pages, posts, jobs, people, practice, menu, media, inbox, settings, audit, backup, users, profile…).
**Bugs fixed:** (1) mobile drill-down menu showed a redundant extra level for dashboard-made dropdowns → `single` flag in Header4 shows the links directly, back label "Main menu"; (2) job requirement/responsibility lists had no bullets → `list-style: disc`.
**Note:** on phones the admin sidebar collapses to a wrapped top nav without sub-menus (existing design); Add Job etc. reachable from list pages.
## Build log
- 2026-11-13 mobile check + 2 fixes: build OK, uncommitted.

## 2026-11-13 — Editable mega-menu dropdowns
**Ask:** show/edit inner dropdown items of built-in menu items.
**Done:** `menu.js` `DEFAULT_TABS` (who: About/People/Offices; what: Practice(auto)/Sectors(auto)/Awards; thinking: Knowledge(auto)); built-in items now carry `tabs` (older saved menus get defaults filled in). Manual tabs = label + links; `auto` tabs (practice/sectors/knowledge) keep generated lists, only title/order editable. `cleanTabs` validates (≤8 tabs, ≤30 links, safe hrefs, unknown `auto` dropped, empty tabs dropped). `GET /api/admin/menu/default` powers "Reset to default". Header4 overlays saved tabs (auto lists reused from site data). Admin: "Dropdown content" accordion per mega-menu (rename/reorder/remove tabs, add/edit/remove links).
**Verified (temp instance :5099):** API defaults + validation, header dropdown shows renamed/edited tabs with practice auto-list intact, editor UI. Real server restarted.
**Not covered:** mega-menu feature card (image/title) still built-in; mobile view of the new editor accordion not measured.
## Build log
- 2026-11-13 editable mega-menu dropdowns: build OK, uncommitted.

## 2026-11-13 — Editable mega-menu featured card
Each built-in mega-menu now has `feature` {img, kicker, title, href, hidden?} in menu.json (defaults in `DEFAULT_FEATURES`, thinking uses home ticker). `cleanFeature` validates (safe URLs, falls back to defaults). Header4 uses saved card, hides it when `hidden` (layout fine without card). Admin: "Featured card" block inside each "Dropdown content" (show toggle, small heading, title, link, image via media picker).
Verified on temp instance: API defaults/validation (javascript:/data: dropped), header card render (custom + hidden), editor UI. Real server restarted. Mobile layout of this block not measured (mobile menu has no feature card). Uncommitted.
## Build log
- 2026-11-13 featured card editable: build OK, uncommitted.

## 2026-11-13 — Mobile check of menu editor (tabs + featured card)
375px: Menu editor with all "Dropdown content" accordions open → no overflow (scrollWidth 375), fields stack, featured-card block incl. image picker fits. Public mobile drill-down with edited tabs: Who we are → tabs → links correct, no overflow. No fixes needed. Uncommitted.
## Build log
- 2026-11-13 mobile check (menu editor + mobile menu): pass, no code changes.

## 2026-11-13 — Menu → All Menus / Add New Menu
**Ask:** Menu tab dropdown with "All Menu" and "Add New Menu".
**Done:** Sidebar "Menu" is now a group: All Menus (`#/menu`), Add New Menu (`#/menu/new`). `#/menu` = table (Header menu = built-in, edit only; extra menus: edit/delete). `#/menu/header` = existing header-menu editor (with "← All Menus"). `#/menu/new` and `#/menu/<id>` = `MenuForm` (name, flat links with reorder, display location: Footer | Not shown/draft). Server `menu.js`: `menus.json` (create/update/delete, unique name, safe hrefs, ≤30 links), endpoints `/api/admin/menus[/:id]` (write needs cap `menu`), backup includes `menus`. Public: `/api/content.footerMenus` (footer + ≥1 link) → `window.__FOOTER_MENUS`; Footer.jsx renders a `.foot-menus` column row above the legal line.
**Verified (temp instance):** API validation + roles (support 403), footer render, list/new screens in browser, 375px no overflow on all menu screens and footer. Real server restarted. Uncommitted.
## Build log
- 2026-11-13 All Menus / Add New Menu: build OK, tested, uncommitted.

## 2026-11-13 — Footer tab
**Ask:** "Footer" edit tab in dashboard.
**Done:** `server/cms/footer.js` (footer.json; `DEFAULT_FOOTER`, `saveFooter` validation, `footerForSite`), `/api/admin/footer` GET/PUT (cap `menu`) + `/footer/default`; `/api/home` overlays saved footer (server/index.js); backup includes `footer`. Footer.jsx: column titles, link list (`data.links`, else legacy firm list), office list, contact-person card with photo, social icons (LinkedIn/Instagram shown only when set; hidden "Follow us" if none once saved), copyright/disclaimer. Admin: sidebar "Footer" (`#/footer`) → `FooterAdmin` in Sections.jsx (offices, link column w/ reorder, mailing list text, person card + photo, social URLs, legal line, Save/Reset). Extra footer link columns still via Menu → Add New Menu.
**Bug fixed during test:** missing `Lines` import crashed the screen (caught in browser).
**Verified (temp instance):** API validation (javascript: dropped, empty title→default), public footer render, UI edit→save→API, support role 403, 375px no overflow admin + 3 public pages. Real server restarted, still on built-in footer. Uncommitted.
## Build log
- 2026-11-13 Footer tab: build OK, tested, uncommitted.

## 2026-11-13 — Sidebar regrouped
**Ask:** organise sidebar into headed groups.
**Done (Admin.jsx NAV with `g` group field, grouped render with `.ad-navh` headings):** Dashboard | CONTENT MANAGEMENT: Pages, Knowledge, Media Library | PEOPLE & RECRUITMENT: Careers, Team | FIRM INFORMATION: Practice Areas | WEBSITE CONFIGURATION: Navigation (was Menu), Footer Settings | COMMUNICATION: Inbox | SYSTEM & ADMINISTRATION: Site Settings, Audit Log, Backup, Users & Permissions | MY ACCOUNT: My Profile, View Website (opens site in new tab; old bottom "View site" link removed). Items/groups hide per role cap (empty group heading hidden). Sub-menus unchanged. Page titles renamed to match (Site Settings, Audit Log, Footer Settings). CSS: nav scrolls on desktop (`overflow-y:auto`), headings hidden ≤960px.
**Bug fixed during test:** `flex:none` on mobile nav made it a single clipped row → `flex: 0 1 auto` (wraps again).
**Verified (temp instance):** order matches spec for admin; seo/hr/support see only allowed groups; mobile 375px wraps, no overflow. Real server unchanged (client bundle only). Uncommitted.
## Build log
- 2026-11-13 sidebar groups: build OK, tested, uncommitted.

## 2026-11-13 — Inbox / Applications split
**Ask:** Careers → Applications shouldn't redirect to Inbox; Inbox = Enquiries + Subscribers only; applications on their own page.
**Done:** `Inbox` component has `mode`: "inbox" (tabs Enquiries = type contact, Subscribers) and "apps" (route `#/jobs/applications`, title "Applications", tabs All / Job / Internship, "← All Jobs"). Careers sub-menu "Applications" → `#/jobs/applications` (cap inbox; HR/Editor/Admin). Server stats: `unread` = unread enquiries, `unreadApps`, counts `enquiries`/`applications`; sidebar badges: Inbox = unread enquiries, Careers = unread applications; dashboard glance split into Enquiries + Job & internship applications. Job slug "applications"/"new" auto-suffixed `-job` (route collision).
**Verified (temp instance):** seeded contact/job×2/internship/subscriber → Inbox shows only contact + subscriber tabs, Applications page lists 3 (filter works), badges Careers 3 / Inbox 1, active sub highlight. Real server restarted. Uncommitted.
## Build log
- 2026-11-13 applications split from inbox: build OK, tested, uncommitted.

## 2026-11-13 — Sidebar scrollbar styling
admin.css: `.ad-nav nav` thin scrollbar, transparent track, translucent white rounded thumb (brighter on nav hover, red on thumb hover), `scrollbar-gutter: stable` (auto on mobile). Firefox via `scrollbar-width/color`, WebKit via `::-webkit-scrollbar*`. Verified computed styles on temp instance; client bundle only. Uncommitted.
## Build log
- 2026-11-13 sidebar scrollbar: build OK, uncommitted.

## 2026-11-13 — Sidebar group rename
"System & Administration" → "System Settings" (Admin.jsx NAV group heading; items unchanged: Site Settings, Audit Log, Backup, Users & Permissions). Note: group heading and the "Site Settings" item now sit close in naming. Uncommitted.
## Build log
- 2026-11-13 group rename: build OK, uncommitted.

## 2026-11-13 — Sidebar width: max-content
admin.css: `.ad-nav { width: max-content; min-width: 230px; max-width: 320px }`, grid `.ad { grid-template-columns: auto minmax(0,1fr) }` (a fixed 230px column would have ignored max-content); ≤960px: `width:auto; min-width:0; max-width:none`. Result on desktop: 245px wide (widest item/heading), all group headings single-line (admin). min/max guard keeps width stable across roles and caps long labels. Verified on temp instance (no page overflow). Client bundle only. Uncommitted.
## Build log
- 2026-11-13 sidebar max-content: build OK, uncommitted.
- 2026-11-13 legal pages + cookie banner + sector pages + Page Text admin: build OK, tested desktop+mobile, uncommitted.
- 2026-11-16 awards timeline redesign (neutral ledger): build OK, tested desktop+mobile, uncommitted.

## 2026-11-17 — Railway deploy
- Project "DSK LEGAL" (80ccc8c2-…), service DSK-Legal, auto-deploys from GitHub main.
- Build: `npm run install:all && npm run build`; start: `npm start`. Volume `dsk-cms-data` mounted at /data; env CMS_DIR=/data/content, NODE_ENV=production, ADMIN_PASSWORD (set in Railway Variables, not in repo).
- Live: https://dsk-legal-production.up.railway.app (admin at /admin). Vercel URL has no API → admin login 404 there; use Railway URL.
- TODO: point dsklegal.com DNS to Railway, set Site URL in admin Settings, change admin password in Profile.
- Build log: Railway deploy SUCCESS; / 200, /api/content 200, /api/admin/me 401 (unauth, expected).

## 2026-11-17 — Password show/hide
- `Input` in client/src/admin/ui.jsx: type="password" now renders an eye toggle (`.ad-pw`, `.ad-pw-t` in admin.css). Covers login, Add User, Change Password, SMTP password.
- Build log: client build OK; toggle verified on local /admin login (password↔text). Uncommitted.

## 2026-11-18 — i18n (Arabic ar-AE) pilot reverted
- Pilot for /ar/contact was built (gettext-style t(), /ar prefix, rtl.css, Plex Sans Arabic, server hreflang) and then reverted at the user's request before any commit. Nothing of it is in git. Plan discussed: /ar prefix, t() dictionary, logical-CSS RTL, per-language CMS fields.

## 2026-11-18 — Home page Disclaimer pop-up
- `components/DisclaimerGate.jsx` (rendered in main.jsx on `/` only) mirrors the WP Terms Popup on dsklegal.com: red "Disclaimer" bar, dark overlay, scrollable text, Accept / Decline. Text is `LEGAL['/disclaimer']` from v2/legalData.js (single source, same as /disclaimer page), lazy-loaded.
- Accept → localStorage `dsk_disclaimer` (timestamp), valid 30 days. Decline → stays open with a "must accept" note (live site reloads the homepage). Cookie banner hidden while open (`html[data-disclaimer=open] .ck`), body scroll locked via CSS. Styles `.dg*` in styles.css. Focus on Accept, Tab trapped, role=dialog aria-modal.
- Build log: build OK; verified popup shows, Decline keeps it, Accept persists across reload, /about has no popup, cookie banner appears after Accept. Checked at mobile width only (pane). Uncommitted.
- Redesign (2026-11-18): DisclaimerGate now has logo + "Bar Council of India" kicker + serif title header, red-ruled lead paragraph, numbered list with red circle counters, bold closing line, "Scroll to read all" pill + bottom fade until scrolled to end, footer with ghost Decline + red pill "I accept →"; blurred backdrop, fade/pop-in (off for reduced motion); 720px card on desktop, full-width stacked buttons ≤600px. Verified 1280 and narrow widths: hint disappears at end, Decline note, Accept closes and unlocks scroll. Uncommitted.

## 2026-11-18 — Home profile heading + link
- Home "Institutional profile": accent now "solution oriented" (no hyphen; server/data/home.js `profile.accent`); button "Explore our nationwide presence →" links to `/about` (client/src/v4/Sections4.jsx Profile2 — the live home uses v4/Sections4, not v2/Sections2). If a saved Page Text override exists for home.profile.accent it would win over the default.
- Build log: build OK; verified aria-label heading + href=/about on localhost:5001. Uncommitted (with the disclaimer popup work).
- Home "Recent recognitions" button "View all accolades →" now links to `/awards` (client/src/v4/App4.jsx renderCta; was #awards). Verified href in browser. Uncommitted.
- Home "Our Strengths" card: copy replaced (server/data/home.js `strengths.paras`, 2 paragraphs: quality of lawyers / diverse service lines incl. dispute resolution, environment); CTA renamed "About DSK Legal" and linked to `/about` (client/src/components/About.jsx; was #practice). A saved Page Text override for home.strengths.* would win over these defaults. Verified on localhost:5001 (server restarted). Uncommitted.

## 2026-11-18 — Practice page banner text removed
- Practice detail banner (`/practice/:slug`) no longer shows the intro line (it duplicated the Overview). A short-lived optional "Banner tagline" field (15-word cap) was built and then reverted at the user's request; not in git. Banner = breadcrumb, heading, "N services · N key contacts". Overview section below keeps the full text; /practice list cards unchanged. Build OK, verified on localhost:5001. Uncommitted.

## 2026-11-18 — Practice sub-headings
- Inside a service accordion (`/practice/:slug`), short paragraphs (≤8 words / ≤70 chars, no ending punctuation, followed by more text) render as `<h4 class="x-pg-sub">` (serif 21px, red left rule) via `isSub()` in v2/PracticePage.jsx + CSS in v2.css. Applies at render time, so admin-edited services work too. Hits 22 items: Competition ("Cartels", "Other Agreements") and Technology (20 sub-sector titles). No data changes. Build OK, verified on both pages. Uncommitted.

## 2026-11-18 — Footer social icons
- Footer "Follow us": text placeholders ("in", "◎") replaced by LinkedIn and Instagram SVG icons in 38px round buttons (red on hover) — components/Footer.jsx `Social`, `.follow` styles in styles.css. Links come from admin → Footer (linkedin/instagram). No footer settings saved → both icons shown but not clickable; once saved, only icons with an address show (none if both blank). dsklegal.com's home page has no social links, so no URLs were invented. Build OK, rendered check on localhost:5001/contact. Link mode not exercised. Uncommitted.

## 2026-11-18 — Back to top button
- `components/BackToTop.jsx` (rendered in main.jsx on all public pages, not /admin): round red button bottom-right, fades in after ~80% of a screen of scrolling, smooth-scrolls to top (instant under reduced motion), hidden from tab order while hidden, hidden while the disclaimer pop-up is open. Styles `.btt` in styles.css. Verified on /about: hidden at top, visible after scroll, click returns to 0 and hides; not present on /admin. Uncommitted.

## 2026-11-18 — Practice page nested bullets / repeated text
- Corporate & Securities → "Private Equity, Funds & Investment Management" → "Private Equity Investments and Divestments" bullet had its three sub-points pasted inside its own text AND as separate bullets (scrape artefact). Fix: `nest()` in v2/PracticePage.jsx nests any bullet that starts in lower case under the bullet above it and cuts the repeated tail from the parent (works on live CMS data without a migration); sub-list style `.x-pg-sublist` (v2.css). Default data (practiceData.js) also cleaned. Scan of all 14 pages found no other case (a Technology false alarm was different content). The admin editor still shows the old merged text for this bullet in existing CMS copies (server/content / Railway volume); editing it there is optional. Verified on localhost:5001. Uncommitted.

## 2026-11-18 — Practice bold parity with dsklegal.com
- Compared bold markup (b/strong) on all 14 live practice pages vs ours. Live bold exists only on Technology (90 bullet labels + 21 standalone sub-headings), Corporate (32 labels), International Trade (12 labels), Competition (2 sub-headings). Other 10 pages have no bold in service content.
- Gaps fixed in v2/PracticePage.jsx: (1) sub-heading rule now accepts titles ending in ")" → "Internet of Things (IoT)"; (2) bullet label rule `Label:` now allows no space after the colon (5 Intl Trade bullets read "Label:Text"). Counts now match live: Tech 90/21, Corp 32, Intl 12/…, Competition 2 sub-headings; 0 elsewhere (checked with scripts on practiceData.js; browser-verified Technology + Intl Trade). Bold is still rule-based (no explicit bold markup in content/admin). Uncommitted.

## 2026-11-18 — Footer featured image (replaces contact person card)
- Last footer column now shows `/img/footer-announcement.png` (copied from ~/Downloads/footer image.png; "DSK Legal welcomes its new Partner, Mr. S.V. Giridhar") as a link to the LinkedIn post (opens new tab, rel noopener). Default in server/data/home.js `footer.promo`; editable in admin → Footer → "Featured image" (image, link, alt) via footer.js (`promoImage/promoLink/promoAlt`, `footerForSite().promo`). If no image is set the old contact person card shows. Styles `.foot-promo`. The LinkedIn link was stored without the `utm_*`/`rcm` tracking parameters (they identify the sharer; the post opens the same). Build OK; server restarted; verified render, href, target on localhost:5001. Admin editor UI and mobile not exercised. Uncommitted.

## 2026-11-18 — Footer social links
- Footer LinkedIn/Instagram icons now link to https://www.linkedin.com/company/dsk-legal/ and https://www.instagram.com/dsklegal/ (new tab, noopener). Source: the links in dsklegal.com's own page HTML (web search could not confirm either). Defaults in server/data/home.js `footer.social` → DEFAULT_FOOTER in server/cms/footer.js; admin → Footer → Social links overrides them. If a footer was already saved in the admin (e.g. on Railway) with blank social fields, those blanks override the defaults — fill them in there. Verified hrefs on localhost:5001. Uncommitted.

- Build log 2026-11-18: Removed Our Values, Firm Profile, Our Team from Who we are > About DSK Legal dropdown (server/cms/menu.js DEFAULT_TABS). A menu saved in admin overrides defaults.
- Build log 2026-11-18: Removed "Our Offices" tab from Who we are mega-menu (menu.js DEFAULT_TABS).
- Build log 2026-11-18: Removed "Awards & Rankings" tab from What we do mega-menu (menu.js DEFAULT_TABS).
- Build log 2026-11-18: Header4.jsx BASE fallback menu also trimmed (client uses it when no saved menu; server menu.js alone had no effect locally).
- Build log 2026-11-18: Sectors page: embedded dsklegal.com "Request Practice Area Credentials" Microsoft Form (iframe, after sector grid). Header: removed "All practice areas" / "All sectors & industries" links.
- Build log 2026-11-18: Removed sector search + 37-sector grid from /sectors (intro + credentials form remain). Sector detail pages still exist at /sectors/<slug>.
- Build log 2026-11-18: /sectors credentials form rebuilt as native 2-column form (CredForm in SectorsPage.jsx; replaces MS Forms iframe). Posts to /api/forms/contact with topic "Practice area credentials" -> admin Enquiries (+ email notification if SMTP set). NOT sent to the firm Microsoft Form; to revert, re-embed the iframe (src in git history of SectorsPage.jsx).
- Build log 2026-11-18: Reverted native credentials form; /sectors again embeds the firm Microsoft Form (iframe in styled card). Responses go to Microsoft Forms.
- Build log 2026-11-18: /sectors MS Form iframe height 1680->1440px (desktop) to remove empty gap below form. Cross-origin iframe cannot auto-size.
- Build log 2026-11-19: Practice bullet labels now visibly bold: TheSans has only a Plain cut declared 400-700 so font-weight never showed bold; added 400-only alias @font-face TheSansBold (faux bold) for .x-pg-svc-body li > b in v2.css.
- Build log 2026-11-19: Practice labels: added -webkit-text-stroke .45px (faux bold alias was not visible in user Chrome).
- Build log 2026-11-19: Header dropdown: .dl-links top padding 38->55px (v4.css) so links align with first tab label after menu items were removed.
- Build log 2026-11-19: /about rebuilt to mirror dsklegal.com/about-us word for word: hero (no lede), left "We believe in" panel, right "Profile" + 6 exact paragraphs (bold on "over 300 fee-earners, including 74 partners and associate partners"). Removed invented stats strip, pillar cards/titles, offices chips, summary block. texts.js ABOUT fields replaced (about.p.1-6, about.profile.title, about.believe.title); old saved about.* overrides on Railway are now unused.
- Build log 2026-11-19: Home practice list: clicking a row now opens its /practice/<slug> page (hover still previews). Sections4.jsx.
- Build log 2026-11-20: Home practice preview text now = first paragraph of live practice intro (PRACTICE_PAGES[i].intro[0]); live homepage has no preview blurbs, practiceMeta desc is fallback only. Category chips still from practiceMeta (our own).
- Build log 2026-11-20: Admin "Forms" tab (Website Configuration): edit Contact / Internship / Job form fields end to end. server/cms/forms.js (defaults from applyData.js, cleanForm sanitiser, saved in content/forms.json, readSubmission server-side validation), routes /api/admin/forms[/:id][/default], public /api/content.forms -> window.__FORMS, ApplyPage + ContactPage render from config (built-in fallback), POST /api/forms/:type accepts values by id (legacy fields still accepted), inbox shows field-id/label keys. Editor: add/remove/reorder/duplicate fields+sections, type, required, placeholder, dropdown options, number min/max, tel format, show-if rules, submit text, success message, declaration text, reset to built-in. Sectors MS Form not editable here. Tested on throwaway instance (API + UI).
- Build log 2026-11-23: Header rebuilt with live-site names: About Us, Practice Areas v, Sectors & Industries v, Our Team, Knowledge Centre v (Monthly Newsletters, Practice Area Newsletters, Articles), Careers, Contact Us. Header4.jsx BASE + server/cms/menu.js builtin ids (about, practice, sectors, team, knowledge, careers, contact); dropdowns are single lists (no tab column/feature card); sectors link to /sectors/<slug>. Saved menus using old ids (who/what/thinking) are ignored. Burger breakpoint 1023->1199px, nav nowrap + tighter spacing 1200-1440px. Admin Navigation updated for new built-ins.
- Build log 2026-11-23: Removed the user/contact icon from the header (Contact Us is already a nav item).
- Build log 2026-11-23: Header sector links point back to /sectors (all sectors open the single Sectors page, as on dsklegal.com); per-sector pages are not linked from the header.
- Build log 2026-11-24: Admin "Page Text" tab removed; page wording is now edited inside Pages -> Edit page (PageContent.jsx): fields grouped per section, built-in (live-site) text prefilled, "Edited/Reset" per field, Bold (B) button for About paragraphs. texts.js: about fields reordered/cleaned, new editable text for /sectors (intro + credentials form heading) and /careers (6 culture values + eyebrow); SectorsPage/CareersPage read via tx(). Route #/texts redirects to Pages. Tested on throwaway instance.
- Build log 2026-11-24: FAQs: admin tab "FAQs" (FaqAdmin.jsx: add/edit/reorder/hide/delete, category grouping, search), server/cms/faqs.js -> content/faqs.json, GET/PUT /api/admin/faqs, public /api/content.faqs -> window.__FAQS, public /faq page (FaqPage.jsx, accordion grouped by category, FAQPage JSON-LD), page heading/SEO editable under Pages -> FAQs, footer link FAQs, sitemap, backup includes faqs+forms. Live dsklegal.com has no FAQ page. Tested on throwaway instance.
- Build log 2026-11-25: Railway admin showed blank main area in the user normal Chrome (works in incognito): ad blocker cosmetic filters hide elements whose class starts with "ad-" (.ad-wrap/.ad-content/.ad-login). Renamed every admin CSS class prefix ad- -> cm- (and .ad -> .cm) in client/src/admin/*; CSS variables --ad-* unchanged. Rule: never use "ad-"/"ads"/"banner"-style class names. Verified dashboard, FAQs, Forms, Pages, Menu, Footer, Users render styled.
- Build log 2026-11-25: FAQ category field: removed browser datalist arrow (filtered options by current value so existing categories were not pickable); now plain input + clickable category chips (all categories seen stay pickable).
- Build log 2026-11-25: FAQ category chips restyled: renamed to .cm-cats/.cm-cat (old .cm-chips rule stripped button borders and the span inherited label bold); chips sit outside the label as bordered pills, selected = red.
- Build log 2026-11-25: FAQ category chips only list saved categories (loaded/after save); typing no longer creates a chip per keystroke.
- Build log 2026-11-25: FAQ category field: green tick button inside the input (and Enter) adds a typed new category as a chip; hidden when text is empty or already a chip.
- Build log 2026-11-25: FAQ categories can be removed: x on each chip; confirms, clears that category from every question using it, applied on Save FAQs.
- Build log 2026-11-25: Admin top bar: sidebar show/hide button (remembered in localStorage cm_nav_off) and full-screen toggle (Fullscreen API; not testable in the embedded pane). Admin.jsx, ui.jsx icons menu/expand/compress, admin.css.
- Build log 2026-11-25: Admin sidebar toggle now animates (width/opacity .28s, desktop >=961px; hidden outright on small screens; respects prefers-reduced-motion). Sidebar fixed at 250px.
- Build log 2026-11-25: Audit Log pagination: Pager component (ui.jsx) with Prev/Next, page numbers with gaps, rows per page 25/50/100, "Showing a-b of N"; uses existing server limit/offset; search resets to page 1. Pager is reusable (e.g. Inbox).
- Build log 2026-11-25: Audit Log filters: user, action, date from/to (+ existing search), Clear filters, filtered CSV export. Server readAudit(action/from/to), GET /api/admin/audit/filters (facets), audit.csv honours filters. Asked about a datagrid lib: not added (see answer: TanStack Table is the fit if sorting/columns needed).
- Build log 2026-11-25: Media alt text now used on the site: /api/content.mediaAlt -> window.__MEDIA_ALT, mediaAlt(src, fallback) in seo.js; people photos (alt = media alt else "Name, Level"), practice contact avatars (aria-hidden, alt = name), footer promo (field alt wins, else media alt), og:image:alt + twitter:image:alt in head.js for /uploads OG images. Media detail hint updated. Static /img/* (hero, offices) still have alt in code.
- Build log 2026-11-26: CHATBOT (local RAG, no external AI/API): server/cms/chat/{kb,engine,chat}.js. KB = ~380 passages from practice areas+services, team, offices/contact, About/Careers/Sectors/Awards/Home wording, FAQs, knowledge posts, open jobs + hand-written entries (content/chatkb.json). Engine = BM25 + synonyms + typo tolerance + phrase bonus + intents (greeting, contact/offices/phones, sectors, named person, legal-advice refusal); answers are extractive with source links; fallback offers Contact + leave-a-message (posts to /api/forms/contact, topic "Chat assistant"). Public: GET /api/chat/config, POST /api/chat (40 msgs/10 min/IP). Widget: client/src/components/ChatWidget.jsx (.cbw-*, bottom-right, back-to-top shifts up, full-screen on mobile). Admin: Chatbot tab (Settings, Knowledge base, Test the bot, Unanswered questions); question log chatlog.json (text only, no IP). Settings chatbot.json. Not done/ideas: embeddings or local LLM (Ollama) for generative answers, Hindi, conversation transcripts, live handoff. Rule: widget classes use cbw- prefix (avoid ad-/chat- blocklist names).
- Build log 2026-11-26: Home profile section image replaced with client photo (DSK WEB IMAGES_SOLUTION ORIENTED.jpg, 2204px square) -> client/public/img/profile-team.jpg (1200px, 240 KB); Sections4.jsx Profile2. Other client images in ~/Downloads/DSK Legal (HERO BANNER 01-03, PRACTICE AREAS 01-03) not used yet.
- Build log 2026-11-26: Home practice list panel: first 3 practice areas (Banking & Finance, Competition & Antitrust, Corporate & Securities) now use client photos PRACTICE AREAS 01-03 (client/public/img/practice-1..3.jpg, 1200px) via PRACTICE_IMG in Sections4.jsx; others still use slider photos.
- Build log 2026-11-26: Home hero slider: first 3 slides = client HERO BANNER 03, 02, 01 (client/public/img/hero-1..3.jpg, 2560px wide, 320-510 KB); slides 4-10 unchanged (banner4-10). Sections4.jsx SLIDES. v2/Sections2 (not live) untouched.
- Build log 2026-11-27: Home offices section: 7 client LOGO CENTRIC photos mapped in order to Mumbai, New Delhi, Bengaluru, Pune, Chennai, Dubai, Abu Dhabi (client/public/img/office-1..7.jpg, 1200px, ~200 KB); server/data/home.js offices.cities[].img. Old city photos no longer referenced.
- Build log 2026-11-27: Offices closed strips show a narrow crop with the DSK lettering aligned/same size in every city (client/public/img/office-N-s.jpg, 240x1093, made with PIL from the logo coordinates; image 5 bottom mirrored). Sections4.jsx renders full + strip imgs, v4.css crossfades them (>=701px); mobile keeps the full photo.

## Build log — 2026-11-27: Knowledge Centre card images
- Added client/public/img/knowledge-1.jpg, knowledge-2.jpg (from DSK_KNOWLEDGE CENTER 01/02, resized 1800w).
- Sections4.jsx KNOW_IMG now points to these (card 01 Monthly, card 02 Practice Area; shown as hover background).
- Client rebuilt; images serve 200 on localhost:5001. Not committed.

## Build log
- 2026-11-27: Repo cloned to /Users/apple/Downloads/dsk-legal/DSK-Legal (HEAD b876a99). Deps not installed yet.
- 2026-11-27: Installed Node v22.23.5 (~/.local/node, sha256 verified); `npm run install:all` OK (npm audit: 1–2 high/moderate vulns, not fixed). Dev running: client :5173, API :5001; home page + /api/home verified.
- 2026-11-27: Home is v4 (styles for hero/practice live in client/src/v2/v2.css). Brightened images per user: hero `.x-slide.on` opacity .6→.92, saturate 1, `.x-hero-shade` gradients lightened; Practice panel `.x-pabg` + `pbg` keyframe .55→.92, `.x-pashade` gradient now starts at 30%. Verified at 1440px.
- 2026-11-27: Committed + pushed brightness change to main (b5649d9).
- 2026-11-27: Practice panel (v4/Sections4.jsx): removed category tag (.x-patag) and description <p> from image overlay; kept heading + Explore button. Verified. Not committed.
- 2026-11-27: Centering of practice panel tried then reverted per user (v2.css back to b5649d9).
- 2026-11-27: Pushed practice panel tag/paragraph removal to main.
- 2026-11-27: Practice detail page hero banners: PageHero got optional `bg` prop (v2/PageShell.jsx, CSS .x-ap-hero-img); BANNER array in v2/PracticePage.jsx maps index 0–2 (Banking, Competition, Corporate) → public/img/practice-banner-1..3.jpg (2000×729 office photos from user). Others keep plain hero. Pushed to main.
- 2026-11-27: Office photos + strip crops and Knowledge Centre images committed & pushed to main as b876a99.
- Build log 2026-12-01: Office location page /offices/mumbai (reference elplaw.in/cities/law-firms-in-mumbai). Data in client/src/v2/officeData.js (only Mumbai: 1701 One World Centre, Floor 17, Tower 2B, 841 Senapati Bapat Marg, Mumbai 400013; +91-22-6658-8000; contactus@dsklegal.com). OfficePage.jsx: address card, phone/email/website, Get directions (Google Maps link), Write to us (/contact?topic=), click-to-load Google map (consent-friendly), Mumbai team count -> /people?office=Mumbai, LegalService JSON-LD. Footer "Mumbai Office" links to it; server: exists()/sitemap/SEO title+description; chatbot office chunk answers address questions. Add more offices by appending to OFFICES (footer label in `labels`). Other offices (Delhi, Bengaluru, Pune, Chennai, Dubai, Abu Dhabi, Mumbai Litigation) need their address/phone first.
- Build log 2026-12-01: /offices/mumbai map now loads directly (Google embed with a pin on One World Centre, Tower 2B, Senapati Bapat Marg); the click-to-load placeholder was removed at the user request (map loads Google on page view; iframe is lazy).
- Build log 2026-12-01: /offices/mumbai now has a "Write to us" form (section #write; the Write to us button scrolls to it). Form = shared ContactForm.jsx extracted from ContactPage (fields from Admin -> Forms -> Contact form, so edits apply to both); submission topic "Mumbai Office" lands in the Inbox. Tested on a throwaway instance (validation + save).
- Build log 2026-12-01: Office page form layout: ContactForm columns={2} -> white card, two columns (Name|Phone, lone Email / textarea / button full width), stacks on mobile; Contact page form unchanged (1 column).
- Build log 2026-12-01: Office page form now spans the full page container width (1180px at 1280), still two columns inside the card.

## 2026-12-03 — UAE site (repo: techinfinitydevelopers/dsklegal-uae, remote `uae`)
- Cloned DSK-Legal, added `uae` remote, pushed main (a9994a3). Local dev: `npm run dev` → :5173 (client), :5001 (API).
- Offices now Dubai (Office No. 2103, Burj Al Salam, Trade Centre First – Plot 37-0) and Abu Dhabi (29073, 3112, 31 Tamouh Tower, ADGM); phone +971 50 450 4026, contactus@dsklegal.com (from dsklegal.com/contact). Edited officeData.js, server/data/home.js, Sections2.jsx.
- TODO (user to supply): UAE disclaimer (replace Bar Council of India), practice areas/sectors, team (people.json is India), awards, testimonials, country selector link to dsklegal.com, Mumbai-specific pages/careers data.
## Build log
- 2026-12-03 — UAE offices swapped in; hero/footer/offices copy no longer lists Indian cities. Uncommitted.
- 2026-12-03 — Chatbot: KB builds from site data so offices/contact auto-follow UAE data. engine.js: India/Indian-city office questions now point to dsklegal.com; "uae"/"india" no longer trigger the office intent (UAE legal questions were wrongly answered with contact info). settings default description → UAE. Chat KB still contains India content (people.json, practice.json, sectors, FAQs, posts) until UAE content is supplied. Uncommitted.
- 2026-12-03 — Header language switcher (client/src/v4/Header4.jsx): "EN / EN-AE" dropdown (English, English (UAE)), saved in localStorage `dsk_site_lang`, sets <html lang> (default en-AE). Country selector now defaults to UAE and shows 'AE'. Label/lang tag only — no translated or re-spelled copy. Uncommitted.
- 2026-12-03 — Language switch now changes text: client/src/lang.js `applyLang()` (called from Header4) swaps visible text via GLOSSARY for 'en-AE' (₹/INR/Rs → AED, rupees → dirhams, "India and the UAE" → "the UAE"); originals kept so 'English' restores; MutationObserver covers route/lazy content. Verified in browser. Extend GLOSSARY in lang.js. Not real translation / not Arabic. Uncommitted.
- 2026-12-03 — Chatbot UAE-based (server/cms/chat/kb.js): only Dubai/Abu Dhabi team shared (India team excluded; currently 1 Dubai person), knowledge posts excluded (`UAE_POSTS=false`, India-law content), 3 built-in UAE entries (offices+contact, India→dsklegal.com, enquiries). Welcome text now UAE (chat.js). Practice-area/sector/FAQ text still India-derived until UAE content supplied. Uncommitted.
- 2026-12-03 — Railway: project "DSK LEGAL UAE" (workspace techinfinitydevelopers), service DSK-Legal-UAE, volume dsk-legal-uae-volume at /data, vars CMS_DIR=/data NODE_ENV=production, domain https://dsk-legal-uae-production.up.railway.app. Deployed with `railway up` from local (GitHub repo link refused "Unauthorized" → connect repo in dashboard for auto-deploy). Root `build` script now installs client devDeps itself (Railpack default skipped vite). railway.json added. Admin first-run password in /data/first-run-password.txt (change under Profile). India project: "DSK LEGAL" (same setup).
- 2026-12-07 — UAE-only pass: PrivacyNotice rename (ad blockers blocked CookieBanner.jsx → blank page). Home drops Recognition/Testimonials/Awards/Knowledge sections; nav drops Knowledge Centre; footer drops Awards link; team filtered to Dubai/Abu Dhabi (peopleData.js ALL_PEOPLE → PEOPLE); apply-form offices = Dubai/Abu Dhabi; disclaimer text no longer cites Bar Council of India (generic wording, counsel to review). Chatbot: server/data/chatQA.js (159 Q&As from user's 'Chatbot Q&A - DSK Legal' CSV; India-only rows removed, UAE offices/contact rows added) loaded in chat/kb.js as boosted 'kb' entries, follow-up 'Contact us now'/Careers. Local server/content/people.json moved to people.json.india.bak to reseed. Still India-derived: practice/sector page text, FAQs, About text ("set up in 2001 in India"), /awards & /knowledge routes still exist (just unlinked). Uncommitted→committed locally, not pushed/redeployed. India repo checkout `dsk-legal-india` may exist from interrupted clone — not used.
- 2026-12-07 — Reversed section removal per user: home sections (rankings/testimonials/awards/knowledge), Knowledge nav, Awards footer link and full team restored. Dummy-content approach: the word "India/Indian" replaced by "UAE" across content data (about, people, practice, knowledge, awards, testimonials, home, texts, pages). Kept: country selector India/UAE, chatbot India→dsklegal.com redirect, UAE offices, neutral disclaimer text, UAE chatbot Q&A. Content to be replaced later with real UAE copy. Pushed to dsklegal-uae.
- 2026-12-07 — All offices as on India site added: home "Our Offices" (7 cities, UAE first), footer list (8 incl. Mumbai Litigation), hero city line, contact page + /offices/:slug (officeData.js: Dubai, Abu Dhabi, Mumbai, Mumbai Litigation, New Delhi, Bengaluru, Chennai, Pune with addresses/phones from dsklegal.com/contact). Chatbot no longer redirects India office questions; answers from officeData. Committed locally, not pushed/redeployed.
- 2026-12-07 — Rebuilt to mirror https://dsklegal.ae (pages kept: Home, About Us, Practice Areas ×8, Sectors & Industries (13-item list, no sub-pages), Knowledge Centre (6 articles, summaries + link to full text on dsklegal.ae), Leadership (/people: Global = Anand Desai, Sajit Suvarna; Local = Abhishek Mitra, Bapsy Dastur, Vinodh Kumar, Rathin Somnath, Moitreyee Banerjee; photos for last 3 downloaded from dsklegal.ae), Careers, Contact, Privacy Policy, Terms of Use). Removed routes: awards, faq, offices/*, sectors/:slug, disclaimer pages. Home: hero "Your Trusted Legal Partner in UAE", Values, About (profile text), Practice Areas in UAE order, new Our Leadership cards, Our Offices; Testimonials/Awards/Knowledge/Recognition dropped. About: Profile + Our Strengths headline. Disclaimer popup = UAE text + Terms/Privacy checkboxes + Allow/Decline. Language dropdown removed from header (lang.js now unused). Header nav = About Us, Practice Areas, Sectors & Industries, Knowledge Centre, Leadership, Careers. Contact: form + map side by side, offices grid below (no blank space); form validation unchanged. Practice pages have no sub-services (practiceData services/contacts empty; PracticePage hides those blocks).
- 2026-12-07 — CMS reseed: server/cms/store.js CONTENT_VERSION 'uae-2026-12-07' moves people/practice/posts/menu/footer/texts/pages .json aside (*.bak-uae-2026-12-07) once per content dir so the dashboard collections reseed from the new data — also applies on Railway's /data volume at next deploy. Privacy/Terms text still the earlier neutral wording (not copied from dsklegal.ae). Chat KB still built from old people/practice/FAQ data where not overridden; check chatbot answers. Not committed/pushed/redeployed.
- 2026-12-08 — Contact Us in nav, India-style contact layout and name (letters only) / phone (digits only) input restrictions (client ContactForm.jsx + server cms/forms.js) shipped; commit 5c8d165, deployed.
- 2026-12-08 — Arabic site: default language is Arabic (RTL), header dropdown العربية / English (client/src/v4/Header4.jsx; choice stored in localStorage `dsk_site_lang`, page reloads on switch; /admin always English). Mechanism: client/src/i18n/index.js `tr()` + DOM walker swaps every visible string (text, placeholder, aria-label, alt, title, document.title) using client/src/i18n/ar.json (English text → Arabic, ~1045 entries); runtime patterns (form errors) in PATTERNS. Typewriter/SplitWords translate whole phrases and render Arabic unsplit. client/src/i18n/rtl.css = Arabic fonts (Cairo/Amiri via Google Fonts link in index.html), no letter-spacing, LTR phone/email, flipped arrows. To add/change text: edit English in source, then add its Arabic to ar.json; find untranslated strings in the browser console via `window.__i18nMiss`. Removed unused client/src/lang.js. NOT translated: chatbot answers (server/data/chatQA.js, English only), admin dashboard, Google-Fonts-free offline use. Build log: vite build OK; Arabic + English verified on home. Not committed/pushed/deployed.

## Build log — 2026-12-09
- Default site language switched from Arabic to **English** (`client/src/i18n/index.js`: `stored() || 'en'`); Arabic remains selectable via the dropdown.
- Disclaimer popup (DisclaimerGate) fully translated: 3 paragraphs, checkbox labels, Allow/Decline, hint, decline message (ar.json). Verified in browser, no English left.
- Home heading/profile paragraphs aligned with dsklegal.ae (no trailing period; new "Founded in 2001…" paragraphs) — deployed (5ebb0ab).
- Leaders checked vs dsklegal.com: names/titles/offices match for Anand Desai, Sajit Suvarna, Abhishek Mitra, Vinodh Kumar; added emails abhishek.mitra@ and vinodh.kumar@dsklegal.com. Bapsy Dastur, Rathin Somnath, Moitreyee Banerjee are not on .com (404); emails blank.

## Build log — chatbot Q&A (UAE sheet)
- `server/data/chatQA.js` replaced with the 184 Q&As from "Chatbot Q&A UAE - Sheet1.csv" (q/a; follow-up = Contact us link).
- `server/cms/chat/engine.js`: exact sheet question → returns the sheet's answer verbatim (verified 184/184); office/contact intent no longer hijacks "who handles/help/assist/advise" questions.
- Gap: chatbot answers not yet in Arabic (ar.json has no entries for them). Not pushed/deployed.

## Build log — practice area images (from dsklegal.ae)
- Downloaded to `client/public/img/practice/`: `banner-<area>.jpg` (8, one per practice page) and `card-<area>.jpg` (7, home practice list). Banking has no card image on dsklegal.ae → keeps `/img/practice-1.jpg`.
- Wired by index (same order as PRACTICE_PAGES) in `client/src/v2/PracticePage.jsx` (BANNER) and `client/src/v4/Sections4.jsx` (PRACTICE_IMG). Not pushed/deployed.

## Build log — practice banners/cards
- Banking home card uses client-supplied coin-map image (`practice/card-banking.jpg`). Banner images cropped to top 74% to remove baked-in title text/red band (CSS position change did not work).

## Build log — 2026-12-10: Home practice panel flash fix
- Cause: panel remounted bg div per area, fading from opacity 0 over #111 while image loaded (black flash).
- Fix: Sections4.jsx renders all 8 card images stacked, crossfade by opacity; images preloaded. PracticePage.jsx banners preloaded.

## Build log — 2026-12-10: Hero button rename
- Home hero "Find Us Here" button renamed "Office" (client/src/v4/Sections4.jsx). Arabic key "Office" already existed.

## Build log — 2026-12-11: Chatbot follow-up suggestion
- engine.js: answer() wraps answerCore(); adds `next` = best-overlap CHAT_QA question (not for greet/thanks/bye/advice/not-found). chat.js passes `next`. ChatWidget.jsx renders .cbw-next button above links; styles.css added.

## Build log — 2026-12-11: At-a-glance removal + open positions table
- Removed hero "DSK Legal at a glance" stat card (client/src/v4/Sections4.jsx).
- Careers: Open positions now a table like dsklegal.com/our-careers (S.No, Designation, Practice Area, PQE, Location, Job ID, Apply). 8 live jobs seeded from client/src/v2/jobsData.js via store.js defaults('jobs'); new `practice` field in routes.js, mount.js, admin Editors.jsx. Table CSS at end of v2.css.
- Seeded rows are the India listings (Mumbai/Bengaluru/Chennai/Delhi) copied as-is; editable in admin.

## Build log — 2026-12-11: Home practice card images (Option 1)
- Replaced client/public/img/practice/card-*.jpg (8) with Option 1 realistic set from "11.12.2026 - DSK Practice Areas UAE.zip", resized to 1400px. Disputes = scales/lawyers image (gavel from Option 2 is the alternative). Banners unchanged.

## Build log — 2026-12-14: Practice page banners
- Replaced client/public/img/practice/banner-*.jpg (8) with client-supplied 2000x729 images (no baked-in text, no crop). Banking now has a banner too.

## Build log — 2026-12-14: Hero slider + profile image
- Home hero SLIDES now 10 client banners public/img/slide-1..10.jpg (2000x729); SLIDES built in Sections4.jsx.
- "Solution oriented" profile section image public/img/profile-team.jpg replaced with client square image (1200x1200).

## Build log - Practice cards re-synced by filename
- Re-generated client/public/img/practice/card-*.jpg from Option 1 folder, mapped by file name (Banking, Corporate, Dispute, Infrastructure, Private Wealth, Real Estate, Regulatory, Technology). Built locally; not pushed/deployed.

## Build log - Practice cards: client images 32-35
- Technology (laptop, cropped square from wide), Regulatory (papers), Private Wealth (shelf), Real Estate (construction) replaced in client/public/img/practice/card-*.jpg. Local only.

## Build log - Fix home practice panel image/title mismatch
- Cause: panel chose image by list position (cur.i) but the CMS list order differs from PRACTICE_PAGES/PRACTICE_IMG order (Technology is 8th in list, 5th in images). Fix: Sections4.jsx now indexes images by cur.pi (PRACTICE_PAGES index). Verified locally: all 8 titles show matching images. Not pushed.

## Build log - Partner photos replaced (17.12.2026 UAE New folder)
- 7 portraits (1080x1350 PNG) converted to 900x1125 JPG in client/public/img/team/<slug>.jpg. Old Bapsy/Rathin .png deleted; photo paths updated in client/src/v2/peopleData.js and server/content/people.json. Verified on /people locally (all 7 load). Not pushed.

## Build log - Team photo sizes
- v2.css: /people archive grid cards show 280x280 square photo on top (list view keeps small avatar); profile page photo is 150x220 portrait (rounded 12px). Verified locally. Not pushed.

## Build log - People photo path migration
- Live CMS persists people.json with old .png paths (Bapsy, Rathin). Added startup migration in server/cms/store.js rewriting those two paths to .jpg, so deploy does not break images and admin edits are kept. Committed locally, not pushed.

## Build log - Profile photo frame
- v2.css: .x-pf-av gets 6px light-grey (#d7d8db) frame + shadow so dark-bg portraits stand out on the dark profile hero. Applies to all /people/<slug> pages. Local only.

## Build log - Profile hero background (supersedes photo frame)
- Removed grey photo border; .x-pf-hero is now a light-grey gradient (#e9e9eb to #d4d5d9) with dark text, so dark-bg portraits are visible. Applies to all /people/<slug>. Local only.

## Build log - Profile photo frame (final)
- Reverted grey hero bg; .x-pf-av frame is now 3px light-grey border. Local only.

## Build log - Office images (home Offices section)
- 6 client reception photos -> client/public/img/office-N.jpg (1200x1083) + office-N-s.jpg (220x1002 DSK strips). Mapping: Mumbai=2nd, New Delhi=3rd, Bengaluru=4th, Pune=5th, Chennai=6th image; Dubai & Abu Dhabi (office-6/7) = same 1st image. Verified locally. Not pushed.

## Build log - Office images remapped by filename (INDIA folder)
- Mumbai=TV reception, New Delhi=Ganesha, Bengaluru=wood-slat ceiling, Pune=pothos, Chennai=curved wall, Dubai & Abu Dhabi=chandelier (Dubai file). Replaces the order-based mapping. Local only.

## Build log - Offices in colour
- v2.css .x-off img: removed grayscale; closed strips now full colour (brightness .85 for label legibility). Local only.

## Build log - Footer office links
- Office pages /offices/<slug> already existed for all 8 offices (addresses match dsklegal.com/contact). Footer (components/Footer.jsx) linked every office to /contact; now links each to its /offices/<slug> via officeFor(). Verified all 8 locally. Not pushed.

## Build log - Fix /offices/<slug> 404
- Cause: router (client/src/main.jsx) had no /offices route (dropped in the dsklegal.ae mirror); OfficePage fell through to NotFound. Added offices\/[^/]+ to KNOWN, lazy AppOffice, and route. Verified /offices/dubai renders locally; all 8 slugs. Not pushed.

## Build log - Office strips full colour (no dim)
- v2.css: .x-off img filter none; bottom gradient lightened (55%/.6). Closed strips now undimmed full colour. Local only.

## Build log - Team archive headroom
- v2.css: grid card photo img height:280px (was rendering 350 and clipped at bottom) with object-position center 70%; less space above heads. Verified locally. Not pushed.

## Build log - Client changes (hero button, values, footer CTA)
- Hero button "Office" -> "Offices". Home Our Values: numbers and descriptions removed; titles Excellence, Fairness & Integrity, People (server/data/home.js; restart server). CTA band above footer: only "Let’s Talk". Arabic strings added. Verified locally. Not pushed.

## Build log - Client change list (23-12-2026)
- Stats 350 lawyers / 83 partners (home.js, About, texts.js, chatQA, ar.json); Abu Dhabi added to firm text; values Excellence/Fairness/Integrity, compact cards; section label "Firm Overview"; Est. 2001 badge removed; Let's Talk + Contact Us link to /contact; chatbot practice-area button (server/cms/chat/engine.js PRACTICE).
- Pending: approved replacement image not received. Not found on UAE site: "at a glance" box, "independent legal counsel", "nationwide presence".
- Verified locally. Not pushed.

## Build log - UI tweaks (localhost)
- Offices button red; hero eyebrow "Full Service Law Firm · India & UAE"; Our Values heading left aligned; "Read More" -> "Explore Our Presence". Not pushed.

## Build log - SEO meta from client worksheet (24-12-2026)
- server/data/seoMeta.js: 31 titles/descriptions; old URLs mapped to current paths (/jobs/ -> /careers/apply). server/cms/pages.js applies them; admin-saved values win for fixed pages. No redirects (user choice). Verified 31/31 locally. Not pushed.

- 2026-12-24 Build log: /contact office names now link to /offices/<slug>; fixed tel: links (regex [^d+] -> [^\d+]). Built, verified local. Not pushed.

- 2026-12-24 Deployed 8d83b47 (contact office links + tel fix); 16 links verified live.

- 2026-12-24 Build log: /people sorted by designation then name (PeoplePage byRank). Order already matched. Built locally, not pushed. Open: Moitreyee is "Consultant" (client says "Counsel"); no Firm Management person.

- 2026-12-24 Deployed 70635d0 (/people order); verified live. Moitreyee stays "Consultant" (user decision).

- 2026-12-28 Build log: site font -> Tahoma (--serif/--sans in styles.css); main p/li 10pt (English only). Admin and Arabic unchanged. Built, checked local home. Not pushed.

- 2026-12-28 Build log: headline, values (Excellence / Fairness & Integrity / People with old-site text), Firm Overview paras, "Meet our team"; chatbot rules (no names in first reply, A-Z on follow-up via `prev`, practice links not Contact, white collar -> Dispute Resolution). Tested local, not pushed. Confirm: "Experience" read as "Excellence"; white-collar mapping.
- Chatbot rule (firm): never name partners in a first reply; names alphabetical; link practice pages.

- 2026-12-28 Values: first title is "Experience" (user screenshot), cards full container width.

- 2026-12-28 Deployed 98ead27 (Tahoma, headline, values, overview, chatbot rules); verified live.

- 2026-12-28 Build log: home headers removed (Foundational Tenets, Strategic Locations; other two not on UAE home); Explore Our Presence -> /contact. India repo not touched. Built, not pushed.

- 2026-12-28 Deployed 45b3e54 (home headers removed, presence link -> contact); verified live.

- 2026-12-28 Build log: footer location names drop "Office" except "Mumbai - Litigation Office". Heading "Office Locations" kept. Built, not pushed.

- 2026-12-28 Deployed 4a3c4b1 (footer location names); verified live.

- 2026-12-28 Build log: added Firm Management (Geetanjali Uday Shinde CPO, Anthony Julies Manager-Admin, Komal Sutrave Exec-HR, Sandeep Maurya Manager-IT) to /people; no photos/office/contacts yet; one-time migration in store.js. Built, not pushed.

- 2026-12-28 Firm Management addition reverted on user request (not pushed). Do not add people who are not already on the site.

- 2026-12-28 Build log: UAE team emails (firstname.lastname@dsklegal.com, from dsklegal.ae), name search in header (digits blocked), vCard removed. Footer already has one contact link. Items 7 (names not on UAE site) and 9 (Geetanjali; user said not to add new people) not done. Built, not pushed.

- 2026-12-28 Deployed b5c5702 (team emails, name search, vCard removed); verified live emails.

- 2026-12-30 Build log: careers culture cards: numbers removed, red heading hover, left-aligned like dsklegal.com (India). Built, not pushed.

- 2026-12-30 Pushed 14a9d1f (careers). Railway deploy FAILED: "Unauthorized, run railway login" (whoami: dsklegal001@gmail.com). Deploy pending.

- 2026-12-30 Header logo enlarged 26->36px (small screens 24->32px), client feedback. Built, not pushed.

- 2026-12-30 Pushed 5e8b161 (larger logo). Railway deploy still Unauthorized; careers + logo not live.

## Build log 2026-12-30: client list (5 points)
- Navbar bigger: bar 72px, logo 56px (mobile bar 60px, logo 40px); hero padding adjusted. Built locally, checked on /people desktop + mobile; not pushed/deployed.
- Points 1-3 (SV Giridhar under S, Firm Management "designation" word, missing Mumbai numbers): no such profiles on UAE site (both UAE-listed Mumbai partners already show +91-22-6658-8000). Likely India site; awaiting user confirmation.
- Point 4: two new profiles await content + approved image.
- Home office strips now link to /offices/<slug> (Sections4.jsx Offices2). Local only.
