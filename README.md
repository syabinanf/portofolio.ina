# Na's Portofolio — Syabina Nur Pajriyanti

A personal portfolio as a pink Y2K desktop: clickable icons, glossy windows, a spinning CD, a working taskbar with a live clock and start menu, bubbles and sparkles. All artwork (icons, phone, CD, hearts and sparkles) is drawn from scratch in SVG/CSS — no third-party or copyrighted assets.

**On the desktop**

1. **About Na** — profile, education (Informatics Engineering, Universitas Cendekia Abditama, GPA 3.79/4.00), and skills.
2. **Projects** — all 17 projects in one folder, filterable by Machine Learning, Automation, Web Apps, and UI/UX: Chili Plant Disease Classification (TensorFlow/Keras, validation ≈83–84%, UNKNOWN for non-leaf images), SkinG CNN thesis, DINA OCR capstone (41.86%, published in JUTIF, presented at SENIKO), face-recognition attendance, n8n workflows and chatbots, web apps, and UI/UX case studies. Numbers are stated honestly, including the unflattering ones.
3. **Experience & Journey** — work experience, training & curriculum work (Komdigi, ASEAN MSMEs, NTUC LearningHub, Kemendagri, Adira, Anteraja, and more), and organisations.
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
