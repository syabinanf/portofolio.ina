# Na's Portofolio — Syabina Nur Pajriyanti

A personal portfolio as a pink Y2K desktop: clickable icons, glossy windows, a spinning CD, a working taskbar with a live clock and start menu, bubbles and sparkles. All artwork (icons, phone, CD, hearts and sparkles) is drawn from scratch in SVG/CSS — no third-party or copyrighted assets.

**On the desktop**

1. **About Na** — profile, education (Informatics Engineering, Universitas Cendekia Abditama, GPA 3.79/4.00), and skills.
2. **Experience & Journey** — work experience and organisations; the 11 training & curriculum windows (Komdigi, ASEAN MSMEs, NTUC LearningHub, Kemendagri, Adira, Anteraja, and more) live inside the MAXY Academy detail page, each keeping its original program label.
3. **Projects** — all 17 projects in one folder, filterable by Machine Learning, Automation, Web Apps, and UI/UX: Chili Plant Disease Classification (TensorFlow/Keras, validation ≈83–84%, UNKNOWN for non-leaf images), SkinG CNN thesis, DINA OCR capstone (41.86%, published in JUTIF, presented at SENIKO), face-recognition attendance, n8n workflows and chatbots, web apps, and UI/UX case studies. Numbers are stated honestly, including the unflattering ones.
4. **Achievements & Certificates** — the trophy shelf and 16 certificates.

The landing page stays compact: every project, role, training program, organisation, and certificate opens its own detail page (`#/projects/<slug>`, `#/experience/<slug>`, `#/training/<slug>`, `#/organisations/<slug>`, `#/certificates/<slug>`). Hash routes need no server rewrites, so detail links also work when opened directly or refreshed on Vercel.

## Tech

- Vite + vanilla JavaScript — no UI framework stack. Production JS is about 46 kB.
- Animations are CSS transforms: floating bubbles and sparkles, a spinning CD with an equalizer, wobbling stickers, springy window reveals and hovers, a marquee, and a subtle sparkle cursor trail on desktop.
- `prefers-reduced-motion` is respected, and the layout is responsive down to small phones.

## Run it

```bash
npm install
npm run dev      # local development
npm run build    # production build into dist/
npm run preview  # preview the production build
```

Content lives in `src/data.js`, rendering and animation in `src/main.js`, styling in `src/style.css`, images in `public/img/`.

## Contact

- Email: syabinanurpajriyanti@gmail.com
- LinkedIn: https://www.linkedin.com/in/syabina-nur-pajriyanti-b082aa199/
- GitHub: https://github.com/syabinanf · https://github.com/sybninanf

## v4 — bold Y2K + sliders (awaiting Syabina's approval, not deployed)

Hot magenta + black halftone + silver chrome, with Racing Sans One chrome display type (open-source, via Fontsource), Archivo for spaced uppercase labels, and Nunito body text. All motifs — outline stars, dashed circuits, the Projects film strip, player card, mini TV — are drawn from scratch in SVG/CSS; no third-party assets, logos, or layouts. Projects, Experience, Training, Organisations, achievement highlights, and Certificates are horizontal sliders on the landing page (jelly arrows, drag, swipe, keyboard, snap, progress + counter, no autoplay); tapping a card opens its detail page and Back restores the page and slider position.

## v6 — Experience first + liquid-chrome bubble type

The landing now runs Home → About → **Experience & Journey** → **Projects** → Achievements & Certificates → Contact, and every navigation surface follows: desktop icons, start menu, taskbar (Journey joined it), the mobile three-dot menu, and the hero buttons. Display type switched from racing chrome to liquid-chrome bubble lettering: Cherry Bomb One (open-source, via Fontsource) with an original CSS treatment — thick noir outline, iridescent magenta-to-ice fill, glossy white rim light, 3D drop shadow, and the hero shine sweep. Body text, card titles, and OS title bars stay clean and readable; all v5 scroll motion, sliders, filters, and detail pages are unchanged.
 Also in v6: phones drop the desktop icon row (the three-dot menu carries everything, CV included), the TV spins "love options — bestie" as a visual track label, the Projects filter now swaps cards in the same frame (the v4 slider `display:flex` had been out-ranking `[hidden]`), sub-heads no longer slide back after their entrance, and Training & Curriculum moved inside the MAXY detail page.
