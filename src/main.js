import '@fontsource/cherry-bomb-one/400.css'
import '@fontsource/archivo/500.css'
import '@fontsource/archivo/700.css'
import '@fontsource/archivo/800.css'
import '@fontsource/fredoka/500.css'
import '@fontsource/fredoka/600.css'
import '@fontsource/fredoka/700.css'
import '@fontsource/space-mono/400.css'
import '@fontsource/space-mono/700.css'
import '@fontsource/nunito/400.css'
import '@fontsource/nunito/700.css'
import '@fontsource/nunito/800.css'
import '@fontsource/nunito/900.css'
import './style.css'
import { profile, mlProjects, projects, experience, trainingQuests, organisations, certificates } from './data.js'

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))
/* v6 liquid-chrome bubble display type: the span itself is the thick noir
   outline, ::before paints the iridescent pink-to-ice fill, ::after the
   glossy rim light (plus the shine sweep on .liq-shine). Original CSS
   treatment around Cherry Bomb One (open-source, Fontsource). */
const liq = (t, cls = '') => `<span class="liq ${cls}" data-text="${esc(t)}">${esc(t)}</span>`
const sparkle = (cls = '') => `<svg class="sparkle ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0c1 7 2.4 9.4 12 12-9.6 2.6-11 5-12 12C11 17 9.6 14.6 0 12 9.6 9.4 11 7 12 0z"/></svg>`
const heart = (cls = '') => `<svg class="heart ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-8.5-5.6-10.3-10C.2 7.2 2.6 3.5 6.4 3.5c2.2 0 4 1.2 5.6 3.2 1.6-2 3.4-3.2 5.6-3.2 3.8 0 6.2 3.7 4.7 7.5C20.5 15.4 12 21 12 21z"/></svg>`
const bow = (cls = '') => `<svg class="bow ${cls}" viewBox="0 0 48 28" aria-hidden="true"><path d="M22 14C12 3 2 2 2 10c0 7 9 8 20 4zm4 0c10-11 20-12 20-4 0 7-9 8-20 4z"/><circle cx="24" cy="14" r="5.5"/><path d="M20 18l-4 8 6-2 3 4-1-9zm8 0l4 8-6-2-3 4 1-9z"/></svg>`

/* Original Y2K motifs, drawn from scratch for Na: outline stars, dashed circuit runs */
const outlineStar = (cls = '') => `<svg class="outline-star ${cls}" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 4l11 30 32 2-25 20 8 31-26-18-26 18 8-31L7 36l32-2z"/></svg>`
const circuit = (cls = '') => `<svg class="circuit ${cls}" viewBox="0 0 340 150" aria-hidden="true" fill="none">
  <path d="M6 20h92v54h76V34h88v66h72" /><path d="M22 132h70V96h96v34h120" /><path d="M300 8v40h-58" />
  <circle cx="6" cy="20" r="5"/><circle cx="174" cy="74" r="5"/><circle cx="334" cy="100" r="5"/>
  <circle cx="92" cy="96" r="5"/><circle cx="308" cy="130" r="5"/><circle cx="242" cy="48" r="5"/></svg>`

/* Original desktop icons, drawn from scratch */
const icon = (kind) => ({
  folder: `<svg viewBox="0 0 48 40"><path d="M3 9a4 4 0 014-4h10l5 6h19a4 4 0 014 4v18a4 4 0 01-4 4H7a4 4 0 01-4-4z" fill="#ffd1e8" stroke="#8e245d" stroke-width="2.5"/><path d="M3 15h42v18a4 4 0 01-4 4H7a4 4 0 01-4-4z" fill="#ff8fc0" stroke="#8e245d" stroke-width="2.5"/><path d="M24 31s-6-4-7.2-7c-1-2.7.7-5.3 3.3-5.3 1.6 0 2.8.9 3.9 2.3 1.1-1.4 2.3-2.3 3.9-2.3 2.6 0 4.3 2.6 3.3 5.3C30 27 24 31 24 31z" fill="#fff"/></svg>`,
  brain: `<svg viewBox="0 0 48 40"><rect x="5" y="5" width="38" height="30" rx="7" fill="#d9c8ff" stroke="#5b3a9e" stroke-width="2.5"/><circle cx="17" cy="16" r="4" fill="#ff5fa2"/><circle cx="32" cy="13" r="3.4" fill="#57c7ff"/><circle cx="25" cy="27" r="4.4" fill="#ffd83d"/><path d="M17 16l15-3M17 16l8 11M32 13l-7 14" stroke="#5b3a9e" stroke-width="2.4" stroke-linecap="round"/></svg>`,
  cd: `<svg viewBox="0 0 48 40"><circle cx="24" cy="20" r="17" fill="#e8ecf7" stroke="#7d6ba8" stroke-width="2.5"/><path d="M24 3a17 17 0 0115 9l-15 8z" fill="#ffb3d9"/><path d="M39 28a17 17 0 01-15 9V20z" fill="#a8dcff"/><circle cx="24" cy="20" r="6" fill="#fff" stroke="#7d6ba8" stroke-width="2.5"/><circle cx="24" cy="20" r="2.4" fill="#ff5fa2"/></svg>`,
  photo: `<svg viewBox="0 0 48 40"><rect x="4" y="5" width="40" height="30" rx="5" fill="#fff" stroke="#8e245d" stroke-width="2.5"/><rect x="8" y="9" width="32" height="19" rx="3" fill="#a8dcff"/><circle cx="35" cy="14" r="3.5" fill="#ffd83d"/><path d="M8 28l10-9 7 6 6-4 9 7z" fill="#ff8fc0"/></svg>`,
  mail: `<svg viewBox="0 0 48 40"><rect x="4" y="8" width="40" height="26" rx="6" fill="#fff" stroke="#8e245d" stroke-width="2.5"/><path d="M6 11l18 13L42 11" fill="none" stroke="#ff5fa2" stroke-width="3" stroke-linecap="round"/><circle cx="40" cy="8" r="6" fill="#ff2e7e" stroke="#fff" stroke-width="2.5"/></svg>`,
  doc: `<svg viewBox="0 0 48 40"><path d="M13 3h15l8 8v26H13z" fill="#fff" stroke="#8e245d" stroke-width="2.5"/><path d="M28 3v8h8" fill="#ffd1e8" stroke="#8e245d" stroke-width="2.5"/><path d="M18 18h13M18 24h13M18 30h8" stroke="#ff8fc0" stroke-width="3" stroke-linecap="round"/></svg>`,
  star: `<svg viewBox="0 0 48 40"><path d="M24 3l4.5 10.5L40 15l-8.5 7.5L34 34l-10-6-10 6 2.5-11.5L8 15l11.5-1.5z" fill="#ffd83d" stroke="#a86e00" stroke-width="2.5" stroke-linejoin="round"/></svg>`,
  trophy: `<svg viewBox="0 0 48 40"><path d="M14 5h20v7a10 10 0 01-20 0z" fill="#ffd83d" stroke="#a86e00" stroke-width="2.5"/><path d="M14 8H8a6 6 0 006 8M34 8h6a6 6 0 01-6 8" fill="none" stroke="#a86e00" stroke-width="2.5"/><path d="M24 22v6M16 35h16M19 28h10l2 7H17z" fill="#ff8fc0" stroke="#8e245d" stroke-width="2.5" stroke-linejoin="round"/><path d="M24 17s-4.5-3-5.4-5.2C17.8 9.6 19 7.6 21 7.6c1.2 0 2.1.7 3 1.8.9-1.1 1.8-1.8 3-1.8 2 0 3.2 2 2.4 4.2C28.5 14 24 17 24 17z" fill="#ff2e7e"/></svg>`,
}[kind])

const dots = `<span class="win-dots" aria-hidden="true"><i></i><i></i><i></i></span>`
const titleBar = (name, cls = '') => `<div class="titlebar ${cls}"><span class="tb-name">${heart()}${esc(name)}</span>${dots}</div>`
const tags = (t = []) => `<ul class="tags">${t.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`
const linkBtn = (p, label = 'Open project') =>
  p.link ? `<a class="btn btn-small" href="${esc(p.link)}" target="_blank" rel="noopener">${label} <span aria-hidden="true">↗</span></a>` : ''

const bubbles = (n, seed = 0) => Array.from({ length: n }, (_, i) => {
  const left = (i * 37 + seed * 19) % 96
  const size = 14 + ((i * 23 + seed) % 46)
  const dur = 11 + ((i * 7 + seed) % 12)
  const delay = -((i * 3.7 + seed) % 14)
  return `<span class="bubble" style="left:${left}%;width:${size}px;height:${size}px;animation-duration:${dur}s;animation-delay:${delay}s"></span>`
}).join('')
const sparkles = (n, seed = 0) => Array.from({ length: n }, (_, i) => {
  const left = (i * 29 + seed * 11) % 97, top = (i * 41 + seed * 7) % 88
  const size = 13 + ((i * 13) % 22)
  return `<span class="float-sparkle" style="left:${left}%;top:${top}%;width:${size}px;animation-delay:${-((i * 1.3) % 5)}s">${sparkle()}</span>`
}).join('')
const floatHearts = (n, seed = 0) => Array.from({ length: n }, (_, i) => {
  const left = (i * 43 + seed * 17) % 95, size = 15 + ((i * 11 + seed) % 20)
  return `<span class="float-heart" style="left:${left}%;width:${size}px;animation-duration:${13 + ((i * 5 + seed) % 10)}s;animation-delay:${-((i * 4.3 + seed) % 16)}s">${heart()}</span>`
}).join('')
const deco = (seed) => `<div class="deco" aria-hidden="true">
  ${outlineStar('deco-star ds-a')}${outlineStar('deco-star ds-b')}${outlineStar('deco-star ds-c')}
  ${circuit('circuit-a')}${circuit('circuit-b')}
  ${bubbles(7, seed)}${sparkles(9, seed)}${floatHearts(4, seed)}</div>`

const sectionHead = (file, name, sub) => `
  <header class="section-head reveal">
    <span class="file-chip">${sparkle()} ${esc(file)}</span>
    <div class="head-title"><h2>${liq(name)}</h2>${outlineStar('head-star')}</div><p>${esc(sub)}</p>
  </header>`

/* ---- one Projects collection, plus detail-page collections ---- */
const slugify = (t) => t.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const projectCategory = (i) => (i < 4 || i === 5 ? 'Automation' : i < 8 ? 'Web Apps' : 'UI/UX')
const allProjects = [
  ...mlProjects.map((x) => ({ ...x, category: 'Machine Learning' })),
  ...projects.map((x, i) => ({ ...x, category: projectCategory(i) })),
]
const projectFilters = ['All', 'Machine Learning', 'Automation', 'Web Apps', 'UI/UX']
const withSlug = (items) => items.map((x) => ({ ...x, slug: slugify(x.title) }))
const collections = {
  projects: { label: 'Projects', section: 'projects', file: '03_projects', items: withSlug(allProjects) },
  experience: { label: 'Experience', section: 'journey', file: '02_journey', items: withSlug(experience) },
  training: { label: 'Training & Curriculum', section: 'journey', file: '02_journey', items: withSlug(trainingQuests) },
  organisations: { label: 'Organisations', section: 'journey', file: '02_journey', items: withSlug(organisations) },
  certificates: {
    label: 'Achievements & Certificates', section: 'achievements', file: '04_achievements',
    items: withSlug(certificates.map(([title, img]) => ({ title, img }))),
  },
}
const routeFor = (type, item) => `#/${type}/${item.slug}`
const findItem = (type, text) => collections[type].items.find((x) => x.title.includes(text))
const viewDetails = `<span class="view-details">View details ${heart()}</span>`

const projectCard = (x, i) => `
<a class="window quest click-card project-card reveal" style="--d:${(i % 3) * 70}ms" href="${routeFor('projects', x)}" data-category="${esc(x.category)}" aria-label="${esc(x.title)} — view details">
  ${titleBar(`project_${String(i + 1).padStart(2, '0')}.jpg`, i < 5 ? '' : 'tb-soft')}
  <div class="quest-media"><img src="${x.img}" alt="${esc(x.title)}" loading="lazy">
    <span class="sticker sticker-cat">${esc(x.category)} ♡</span></div>
  <div class="card-body">
    <h3>${esc(x.title)}</h3>
    <p class="desc clamp">${esc(x.desc)}</p>${tags((x.tags || []).slice(0, 3))}${viewDetails}
  </div>
</a>`

const journeyCard = (type) => (x, i) => `
<a class="window quest click-card reveal" style="--d:${(i % 3) * 70}ms" href="${routeFor(type, x)}" aria-label="${esc(x.title)} — view details">
  ${titleBar(`${type}_${String(i + 1).padStart(2, '0')}.jpg`, 'tb-soft')}
  <div class="quest-media"><img src="${x.img}" alt="${esc(x.title)}" loading="lazy">${type === 'experience' && /MAXY/.test(x.employer || '') ? `<span class="sticker sticker-cat">${collections.training.items.length} trainings inside ♡</span>` : ''}</div>
  <div class="card-body">
    ${x.period ? `<p class="period">${esc(x.period)}</p>` : ''}
    <h3>${esc(x.title)}</h3>
    ${x.employer ? `<p class="role">${esc(x.employer)}</p>` : ''}
    ${x.role ? `<p class="role">${esc(x.role)}</p>` : ''}
    <p class="desc clamp">${esc(x.desc)}</p>${viewDetails}
  </div>
</a>`

const achievements = [
  { big: '32,000+', label: 'MSMEs in one ASEAN applied-AI program', href: routeFor('training', findItem('training', 'ASEAN')) },
  { big: 'JUTIF + SENIKO', label: 'DINA capstone published, then presented', href: routeFor('projects', findItem('projects', 'DINA')) },
  // Syabina's YBM PLN scholarship, 2023–2024: no certificate exists,
  // so no certificate entry and no detail page — just the trophy.
  { big: 'YBM PLN', label: 'scholarship recipient · 2023–2024' },
  { big: '20 people · +40%', label: 'team led and engagement grown at BEM FT UCA', href: routeFor('organisations', findItem('organisations', 'Communication')) },
  { big: '85%', label: 'improvement in student understanding, Coding Studio', href: routeFor('training', findItem('training', 'Programming & Game')) },
]

/* ---- horizontal Y2K slider: arrows, drag, swipe, keyboard, snap ---- */
const chevron = (dir) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${dir < 0 ? 'M15 4l-8 8 8 8' : 'M9 4l8 8-8 8'}" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`
const slider = (id, label, cards, cls = '') => `
<div class="slider ${cls}" data-slider="${id}" aria-roledescription="carousel" aria-label="${esc(label)}">
  <div class="slider-bar">
    <span class="slider-hint">${sparkle()} drag · swipe · tap a card</span>
    <div class="slider-nav">
      <span class="slider-count" aria-live="polite"></span>
      <button class="slider-btn" type="button" data-dir="-1" aria-label="Previous ${esc(label)}">${chevron(-1)}</button>
      <button class="slider-btn" type="button" data-dir="1" aria-label="Next ${esc(label)}">${chevron(1)}</button>
    </div>
  </div>
  <div class="slider-viewport" tabindex="0" role="region" aria-label="${esc(label)} slider — scroll, drag, or use the left and right arrow keys">
    <div class="slider-track">${cards}</div>
  </div>
  <div class="slider-progress" aria-hidden="true"><i></i></div>
</div>`

const desktopIcons = [
  ['folder', 'About Na', '#about'], ['star', 'Journey', '#journey'], ['cd', 'Projects', '#projects'],
  ['trophy', 'Achievements', '#achievements'], ['mail', 'Contact', '#contact'], ['doc', 'CV.pdf', '/CV-Syabina.pdf'],
]

/* ---- detail pages ---- */
const certIssuer = (t) =>
  t.startsWith('Dicoding') ? 'Dicoding' : t.startsWith('SENIKO') ? 'SENIKO' :
  t.startsWith('GOVOKASI') ? 'GOVOKASI' : t.startsWith('NOVOCLUB') ? 'Novoclub' :
  t.includes('Kemendikdas') ? 'Kemendikdas' : ''

const detailMeta = (type, x) => {
  const rows = []
  if (type === 'projects') {
    rows.push(['Category', x.category])
    if (x.tags?.length) rows.push(['Tools & tech', x.tags.join(' · ')])
    if (x.badges?.length) rows.push(['Highlights', x.badges.join(' · ')])
  } else if (type === 'experience') {
    rows.push(['Where', x.employer], ['When', x.period])
  } else if (type === 'training') {
    if (x.role) rows.push(['Role', x.role])
  } else if (type === 'organisations') {
    rows.push(['Organisation', x.employer])
  } else if (type === 'certificates') {
    if (certIssuer(x.title)) rows.push(['Issuer', certIssuer(x.title)])
    rows.push(['Issue date', 'Not listed in the original portfolio'])
  }
  return rows.length ? `<dl class="detail-meta">${rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>` : ''
}

/* v6.3: Training & Curriculum lives inside the MAXY window now — no
   separate Journey slider. Every item keeps its own detail page and
   its original program / role label exactly as the data states it. */
const maxyItem = () => collections.experience.items.find((x) => /MAXY/.test(x.employer || ''))
const trainingInsideHTML = () => `
    <section class="training-inside" id="trainingInside" aria-label="Training and curriculum inside MAXY Academy">
      <h2 class="sub-head training-head">${sparkle()} ${liq('Training & Curriculum')}</h2>
      <p class="training-intro">Eleven training and curriculum windows from this chapter — applied AI, automation, and data programs for ministries, MSMEs, schools, and business teams. Tap any window for its full story; each one keeps its original program label.</p>
      <div class="training-grid">
        ${collections.training.items.map((t, j) => `
        <a class="window quest click-card training-card" style="--d:${(j % 3) * 80}ms" href="${routeFor('training', t)}" aria-label="${esc(t.title)} — view details">
          ${titleBar(`training_${String(j + 1).padStart(2, '0')}.jpg`, 'tb-soft')}
          <div class="quest-media"><img src="${t.img}" alt="${esc(t.title)}" loading="lazy"></div>
          <div class="card-body">
            <h3>${esc(t.title)}</h3>
            ${t.role ? `<p class="role">${esc(t.role)}</p>` : ''}
            <p class="desc clamp">${esc(t.desc)}</p>${viewDetails}
          </div>
        </a>`).join('')}
      </div>
    </section>`

const detailHTML = (type, x) => {
  const col = collections[type]
  const i = col.items.indexOf(x)
  const prev = col.items[i - 1], next = col.items[i + 1]
  const points = x.points || x.highlights
  const extLabel = type === 'projects' ? (x.link?.includes('figma.com') ? 'Open the Figma prototype' : 'View on GitHub') : 'Open the program page'
  return `
<main class="detail-page">
  ${deco(9)}
  <div class="wrap detail-wrap">
    ${type === 'training'
      ? `<a class="btn btn-chrome detail-back" href="${routeFor('experience', maxyItem())}" data-to-training><span aria-hidden="true">←</span> Back to MAXY Academy</a>`
      : `<button class="btn btn-chrome detail-back" type="button" data-section="${col.section}"><span aria-hidden="true">←</span> Back to ${esc(col.label)}</button>`}
    <article class="window detail-window">
      ${titleBar(`${col.file}/${x.slug}.exe`)}
      <div class="detail-inner">
        <div class="detail-media${type === 'certificates' ? ' cert-media' : ''}">
          <img src="${x.img}" alt="${esc(x.title)}">
          ${x.photos ? `<div class="thumbs">${x.photos.map((ph, j) => `<button class="thumb${j === 0 ? ' on' : ''}" data-src="${ph.src}" aria-label="${esc(ph.alt)}"><img src="${ph.src}" alt="" loading="lazy"></button>`).join('')}</div>` : ''}
          <span class="sticker sticker-new">${esc(x.category || col.label)} ♡</span>
          ${bow('detail-bow')}
        </div>
        <div class="card-body detail-body">
          <span class="file-chip">${sparkle()} ${esc(col.label)} · ${i + 1} of ${col.items.length}</span>
          ${x.badges ? `<div class="badges detail-badges">${x.badges.map((b) => `<span>${sparkle()}${esc(b)}</span>`).join('')}</div>` : ''}
          <h1 class="detail-title">${liq(x.title)}</h1>
          ${x.period ? `<p class="period">${esc(x.period)}</p>` : ''}
          ${x.employer ? `<p class="role detail-role">${esc(x.employer)}</p>` : ''}
          ${x.role ? `<p class="role detail-role">${esc(x.role)}</p>` : ''}
          <p class="desc big">${esc(x.desc || 'A certificate from the original portfolio shelf — the image is the record, kept exactly as it was.')}</p>
          ${points ? `<ul class="points">${points.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
          ${x.honest ? `<p class="honest"><b>Honest numbers ♡</b> ${esc(x.honest)}</p>` : ''}
          ${detailMeta(type, x)}
          ${x.tags ? tags(x.tags) : ''}
          ${x.link ? `<a class="btn btn-jelly detail-ext" href="${esc(x.link)}" target="_blank" rel="noopener">${extLabel} <span aria-hidden="true">↗</span></a>` : ''}
        </div>
      </div>
    </article>
    ${type === 'experience' && x === maxyItem() ? trainingInsideHTML() : ''}
    <nav class="detail-nav" aria-label="More ${esc(col.label)}">
      ${prev ? `<a class="window detail-step" href="${routeFor(type, prev)}"><span>← Previous</span><b>${esc(prev.title)}</b></a>` : '<span></span>'}
      ${next ? `<a class="window detail-step next" href="${routeFor(type, next)}"><span>Next →</span><b>${esc(next.title)}</b></a>` : '<span></span>'}
    </nav>
  </div>
  <footer>© 2026 Syabina Nur Pajriyanti · Na's Portofolio · Original Y2K artwork, drawn for this portfolio ♡</footer>
</main>`
}

const notFoundHTML = () => `
<main class="detail-page">${deco(9)}
  <div class="wrap detail-wrap">
    <div class="window detail-window">${titleBar('oops.exe')}
      <div class="card-body big-pad">
        <span class="file-chip">${sparkle()} file not found</span>
        <h1 class="detail-title">${liq('That window floated away ♡')}</h1>
        <p class="desc big">The page you asked for is not on this little desktop.</p>
        <a class="btn btn-jelly detail-ext" href="#home">Back to the desktop</a>
      </div>
    </div>
  </div>
</main>`

document.querySelector('#app').innerHTML = `
<header class="hud" id="hud">
  <a class="hud-name" href="#home" aria-label="Na's Portofolio — back to home"><span class="hud-badge" aria-hidden="true">${heart()}</span><span class="hud-brand">Na's <em>Portofolio</em></span>${bow('hud-bow')}<span class="hud-sparkles" aria-hidden="true">${sparkle()}${sparkle()}</span></a>
  <button class="hud-dots" id="hudDots" type="button" aria-label="Open menu" aria-haspopup="true" aria-expanded="false" aria-controls="hudMenu"><i></i><i></i><i></i></button>
  <nav class="hud-menu" id="hudMenu" aria-label="Sections" hidden>
    ${desktopIcons.map(([k, label, href]) => `<a href="${href}" ${href.endsWith('.pdf') ? 'target="_blank" rel="noopener"' : ''}><span class="start-ico">${icon(k)}</span>${label === 'CV.pdf' ? 'CV' : label}</a>`).join('')}
  </nav>
</header>
<div id="view"></div>
`

const landingHTML = () => `
<main>
<section class="desktop" id="home">
  ${deco(1)}
  <div class="desktop-screen">
    <nav class="desktop-icons" aria-label="Desktop shortcuts">
      ${desktopIcons.map(([k, label, href]) => `
        <a class="desk-icon" href="${href}" ${href.endsWith('.pdf') ? 'target="_blank" rel="noopener"' : ''}>
          <span class="desk-icon-art">${icon(k)}</span><span>${label}</span>
        </a>`).join('')}
    </nav>

    <div class="desktop-main">
      <div class="window welcome reveal" style="--d:80ms">
        ${titleBar('welcome_to_na_world.exe')}
        <div class="welcome-body">
          <p class="hero-kicker">${sparkle()} HELLO, I AM · TANGERANG, INDONESIA ${sparkle()}</p>
          <h1><span class="name-line">${liq('Syabina', 'liq-shine')}${outlineStar('name-star')}</span><br><span class="name-sub">${liq('Nur Pajriyanti', 'liq-shine liq-shine-late')}</span></h1>
          <p class="hero-roles">${profile.roles.map(esc).join(' <i>♡</i> ')}</p>
          <p class="hero-sub">I build machine-learning apps, automations, and AI training people can actually use. Double-click around my little desktop — the journey first, then all seventeen projects in one shiny folder.</p>
          <div class="hero-cta">
            <a class="btn btn-jelly" href="#journey">Open experience ${heart()}</a>
            <a class="btn btn-chrome" href="#projects">Projects</a>
            <a class="btn btn-chrome" href="/CV-Syabina.pdf" target="_blank" rel="noopener">Download CV</a>
          </div>
          <ul class="hero-stats">
            <li><b>3.79</b><span>GPA / 4.00</span></li>
            <li><b>17</b><span>projects</span></li>
            <li><b>32,000+</b><span>MSMEs in one program</span></li>
            <li><b>20</b><span>people led at BEM FT</span></li>
          </ul>
        </div>
      </div>

      <figure class="window photo-window reveal" style="--d:280ms">
        ${titleBar('na_photo.jpg')}
        <span class="sticker sticker-cute">that's me! ♡</span>
        ${bow('photo-bow')}
        <div class="player-photo"><img src="/img/ina.png" alt="Syabina Nur Pajriyanti" fetchpriority="high"></div>
        <figcaption class="player-card">
          <span class="pc-name"><b>${liq('Syabina')}</b>${outlineStar('pc-star')}</span>
          <span class="pc-rows">
            <i><em>CLASS</em>AI Developer</i>
            <i><em>GPA</em>3.79 / 4.00</i>
            <i><em>BASE</em>Tangerang, ID</i>
          </span>
        </figcaption>
        <span class="photo-hearts" aria-hidden="true">${heart()}${heart()}${sparkle()}</span>
      </figure>

      <div class="window music-window na-tv reveal" style="--d:480ms" id="musicWindow">
        <span class="tv-antennas" aria-hidden="true"><i></i><i></i></span>
        ${titleBar('love_options.mp3', 'tb-soft')}
        <div class="music-body">
          <span class="cd" aria-hidden="true"><i></i></span>
          <div class="music-meta"><b>now spinning ♡</b><span class="track">love options <i>— bestie</i></span>
            <span class="eq" aria-hidden="true">${'<i></i>'.repeat(9)}</span>
          </div>
          <button class="music-btn" id="musicBtn" type="button" aria-label="Pause the spinning CD">❚❚</button>
        </div>
      </div>
    </div>

    <div class="start-menu" id="startMenu" hidden>
      <div class="start-head"><span class="start-badge" aria-hidden="true">${heart()}</span><div><b>Na's Portofolio</b><span>Syabina Nur Pajriyanti</span></div></div>
      ${desktopIcons.map(([k, label, href]) => `<a href="${href}" ${href.endsWith('.pdf') ? 'target="_blank" rel="noopener"' : ''}><span class="start-ico">${icon(k)}</span>${label}</a>`).join('')}
    </div>

    <div class="taskbar">
      <button class="start-btn" id="startBtn" type="button" aria-haspopup="true" aria-expanded="false"><span class="start-btn-heart" aria-hidden="true">${heart()}</span>Na</button>
      <nav class="task-apps" aria-label="Taskbar">
        <a class="on" href="#home">${icon('photo')}<span>Home</span></a>
        <a href="#journey">${icon('star')}<span>Journey</span></a>
        <a href="#projects">${icon('cd')}<span>Projects</span></a>
        <a href="#achievements">${icon('trophy')}<span>Achievements</span></a>
        <a href="#contact">${icon('mail')}<span>Contact</span></a>
      </nav>
      <span class="task-tray">${heart()}<time id="taskClock">--:--</time></span>
    </div>
  </div>
</section>

<div class="marquee" aria-hidden="true"><div class="marquee-track">${('<span>machine learning ♡ automation ♡ applied AI training ♡ curriculum design ♡ n8n ♡ computer vision ♡ </span>').repeat(4)}</div></div>

<section class="section s-about" id="about">
  ${deco(2)}
  <div class="wrap">
    ${sectionHead('01_about-me.txt', 'About Na', 'One developer, three classes: software, applied AI training, and curriculum design.')}
    <div class="about">
      <div class="window reveal">
        ${titleBar('the_story_so_far.doc')}
        <div class="card-body big-pad">
          <p class="desc big">${esc(profile.summary)}</p>
          <div class="edu"><span class="edu-icon">${icon('star')}</span><div><b>${esc(profile.education.degree)}</b><p>${esc(profile.education.institution)} · ${esc(profile.education.dates)} · GPA ${esc(profile.education.gpa)}</p></div></div>
        </div>
      </div>
      <div class="skills">
        ${profile.skills.map(([k, v], i) => `
          <div class="window skill reveal" style="--d:${i * 60}ms">
            ${titleBar(k.toLowerCase().replace(/[^a-z]+/g, '_') + '/', 'tb-soft')}
            <div class="card-body"><ul>${v.split(', ').map((s) => `<li>${esc(s)}</li>`).join('')}</ul></div>
          </div>`).join('')}
      </div>
    </div>
  </div>
</section>

<section class="section s-journey" id="journey">
  ${deco(5)}
  <div class="wrap">
    ${sectionHead('02_journey.log', 'Experience & Journey', 'Work across Indonesia and ASEAN, and the organisations along the way — the training and curriculum windows live inside the MAXY card. Every window opens its own page.')}
    <h3 class="sub-head reveal">${sparkle()} ${liq('Work Experience')}</h3>
    ${slider('experience', 'Experience', collections.experience.items.map(journeyCard('experience')).join(''), 'slider-wide')}


    <h3 class="sub-head reveal">${sparkle()} ${liq('Organisations')}</h3>
    ${slider('organisations', 'Organisations', collections.organisations.items.map(journeyCard('organisations')).join(''), 'slider-wide')}
  </div>
</section>

<section class="section s-projects" id="projects">
  ${deco(3)}
  <div class="wrap">
    ${sectionHead('03_projects/', 'Projects', 'Seventeen projects in one shiny folder — machine learning, automation, web apps, and UI/UX. Tap a window for the full story, real numbers included.')}
    <div class="filter-bar reveal" role="group" aria-label="Filter projects">
      ${projectFilters.map((f) => `<button class="filter-btn${f === 'All' ? ' on' : ''}" type="button" data-filter="${esc(f)}" aria-pressed="${f === 'All'}">${f === 'All' ? 'All ♡' : esc(f)}<i>${f === 'All' ? collections.projects.items.length : collections.projects.items.filter((x) => x.category === f).length}</i></button>`).join('')}
    </div>
    ${slider('projects', 'Projects', collections.projects.items.map(projectCard).join(''), 'filmstrip')}
    <p class="filter-empty" id="filterEmpty" hidden>No windows in this folder yet ♡</p>
  </div>
</section>

<section class="section s-achievements" id="achievements">
  ${deco(7)}
  <div class="wrap">
    ${sectionHead('04_achievements/', 'Achievements & Certificates', 'The trophy shelf: numbers that came from real programs, and sixteen certificates, each with its own window.')}
    ${slider('trophies', 'Achievement highlights', achievements.map((a, i) => {
      const inner = `<span class="trophy-ico">${icon('trophy')}</span><b>${liq(a.big)}</b><span>${esc(a.label)}</span><span class="view-details">${a.href ? `Open the story ${heart()}` : `trophy only, no certificate ${heart()}`}</span>`
      return a.href
        ? `<a class="window trophy-card click-card reveal" style="--d:${i * 70}ms" href="${a.href}">${inner}</a>`
        : `<div class="window trophy-card reveal" style="--d:${i * 70}ms">${inner}</div>`
    }).join(''), 'slider-trophy')}
    <h3 class="sub-head reveal">${sparkle()} ${liq(`Certificate Shelf — ${collections.certificates.items.length} Certificates`)}</h3>
    ${slider('certificates', 'Certificates', collections.certificates.items.map((c, i) => `<a class="cert click-card reveal" style="--d:${(i % 4) * 50}ms" href="${routeFor('certificates', c)}" aria-label="${esc(c.title)} — view details"><img src="${c.img}" alt="${esc(c.title)} certificate" loading="lazy"><span class="cert-cap">${heart()}${esc(c.title)}</span><span class="view-details cert-view">View details</span></a>`).join(''), 'slider-certs')}
  </div>
</section>

<section class="section s-contact" id="contact">
  ${deco(6)}
  <div class="wrap contact-inner">
    <div class="phone reveal" aria-hidden="true">
      <span class="phone-antenna"></span>
      <div class="phone-screen">
        <span class="phone-charm" aria-hidden="true">${heart()}<i>${sparkle()}</i><i>${sparkle()}</i></span>
        <p class="chat-bubble">hi hi! ♡</p>
        <p class="chat-bubble me">let's build something cute + useful</p>
        <p class="chat-bubble typing"><i></i><i></i><i></i></p>
      </div>
      <div class="phone-keys">${'<i></i>'.repeat(12)}</div>
    </div>
    <div class="window contact-card reveal">
      ${titleBar('send_na_a_message.exe')}
      <div class="card-body big-pad">
        <span class="file-chip">${sparkle()} you have 1 new message</span>
        <h2>${liq("Let's build the next thing together")}</h2>
        <p class="desc big">Open to AI Developer, Software Engineer, and Generative AI roles — and to training teams who want AI that survives contact with real work.</p>
        <div class="contact-links">
          <a class="btn btn-jelly" href="mailto:${profile.email}">✉ ${profile.email}</a>
          <a class="btn btn-chrome" href="tel:${profile.phone.replace(/\s/g, '')}">☎ ${profile.phone}</a>
          <a class="btn btn-chrome" href="${profile.linkedin}" target="_blank" rel="noopener">LinkedIn</a>
          ${profile.githubs.map((g) => `<a class="btn btn-chrome" href="${g.url}" target="_blank" rel="noopener">${g.label}</a>`).join('')}
          <a class="btn btn-chrome" href="/CV-Syabina.pdf" target="_blank" rel="noopener">Download CV</a>
        </div>
        <p class="where">${heart()} ${esc(profile.location)} · Hybrid / remote friendly</p>
      </div>
    </div>
  </div>
  <footer>© 2026 Syabina Nur Pajriyanti · Na's Portofolio · Original Y2K artwork, drawn for this portfolio ♡</footer>
</section>
</main>
`

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
const view = document.querySelector('#view')
const landingSections = ['home', 'about', 'journey', 'projects', 'achievements', 'contact']
let currentView = ''
let currentFilter = 'All'
let savedScroll = null
let savedSliders = {}
let sliderCtl = {}
let clockTimer = null
let pendingTraining = false
history.scrollRestoration = 'manual'

const io = new IntersectionObserver(
  (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }),
  { threshold: 0.08, rootMargin: '0px 0px -5% 0px' },
)
/* Slider cards are revealed by sliderIO below, all together with a stagger,
   so the plain reveal observer leaves them alone. */
const observeReveals = () => {
  document.querySelectorAll('#view .reveal:not(.in)').forEach((el) => { if (!el.closest('.slider-track')) io.observe(el) })
  if (!reduced) document.querySelectorAll('#view .section-head').forEach((el) => headIO.observe(el))
}

/* ---- v5 scroll motion -------------------------------------------------
   Reveals live in CSS; this file only decides when they fire and feeds the
   continuous bits: one requestAnimationFrame loop writes a handful of CSS
   variables per decoration layer (transform/opacity only, layout is read
   once per frame before anything is written), and scroll velocity is
   smoothed and clamped hard so nothing ever lurches. The whole loop and
   every observer below simply never start under prefers-reduced-motion. */
const clamp = (v, a, b) => Math.min(b, Math.max(a, v))

/* A slider's cards bounce in one after another the first time it is seen */
const sliderIO = new IntersectionObserver((es) => es.forEach((e) => {
  if (!e.isIntersecting) return
  sliderIO.unobserve(e.target)
  ;[...e.target.querySelectorAll('.slider-track > .reveal')].forEach((c, i) => {
    c.style.setProperty('--d', Math.min(i, 8) * 95 + 'ms')
    c.classList.add('in')
  })
}), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' })

/* A little sparkle burst where the chrome title's star lands */
const headIO = new IntersectionObserver((es) => es.forEach((e) => {
  if (!e.isIntersecting) return
  headIO.unobserve(e.target)
  setTimeout(() => {
    const star = e.target.querySelector('.head-star')
    if (!star || !document.body.contains(star)) return
    const r = star.getBoundingClientRect()
    if (r.bottom > 0 && r.top < innerHeight) burst(r.left + r.width / 2, r.top + r.height / 2, 12)
  }, 420)
}), { threshold: 0.3 })

if (!reduced) {
  const progress = document.createElement('div')
  progress.className = 'scroll-progress'
  progress.setAttribute('aria-hidden', 'true')
  progress.innerHTML = `<i></i><span class="sp-star">${sparkle()}</span>`
  document.body.append(progress)
  const progressBar = progress.querySelector('i'), progressStar = progress.querySelector('.sp-star')

  let els = null, marqueeX = 0, marqueeHalf = 0
  const collect = () => {
    const q = (s) => view.querySelector(s)
    els = {
      root: view.firstElementChild,
      layers: [...view.querySelectorAll('.deco')].map((d) => ({ d, host: d.parentElement })),
      marquee: q('.marquee-track'), film: q('.filmstrip .slider-viewport'),
      sliders: [...view.querySelectorAll('.slider')].map((r) => ({
        r, cards: [...r.querySelectorAll('.slider-track > *')], seen: false })),
      icons: q('.desktop-icons'), welcome: q('.welcome'), tv: q('.na-tv'),
      photo: q('.player-photo img'), cd: q('.cd'), cdAnim: null,
    }
    marqueeHalf = 0
    if (els.marquee) els.marquee.classList.add('js-marquee')
  }

  const parallax = (y) => {
    const vh = innerHeight, pageH = document.documentElement.scrollHeight
    const rects = els.layers.map((l) => l.host.getBoundingClientRect()) // read everything first
    els.sliders.forEach((sl) => { const r = sl.r.getBoundingClientRect(); sl.seen = r.bottom > 0 && r.top < vh })
    els.layers.forEach(({ d }, i) => {
      const r = rects[i]
      if (r.bottom < -100 || r.top > vh + 100) return
      /* c runs -0.5..0.5 while the section crosses the screen; positive
         layers lag behind the content, negative ones float past it */
      const c = clamp((vh - r.top) / (vh + r.height), 0, 1) - 0.5
      const set = (k, v, u = 'px') => d.style.setProperty(k, v.toFixed(1) + u)
      set('--p-star', c * 150); set('--p-rot', c * 46, 'deg'); set('--p-circuit', c * 92)
      set('--p-bubble', c * -220); set('--p-heart', c * -300); set('--p-sparkle', c * -165)
      set('--p-x', c * 48)
      set('--p-dots', c * 86)
    })
    /* the little desktop keeps its depth while it scrolls away */
    if (els.welcome) {
      const k = Math.min(y, 620) * (innerWidth < 700 ? 0.45 : 1)
      els.icons.style.translate = `0 ${(-k * 0.06).toFixed(1)}px`
      els.welcome.style.translate = `0 ${(k * 0.04).toFixed(1)}px`
      if (els.tv) els.tv.style.translate = `0 ${(k * 0.075).toFixed(1)}px`
      if (els.photo) els.photo.style.transform = `translateY(${Math.min(k * 0.02, 12).toFixed(1)}px) scale(1.09)`
    }
    const max = pageH - vh
    const done = max > 0 ? clamp(y / max, 0, 1) : 0
    progressBar.style.transform = `scaleX(${done.toFixed(4)})`
    progressStar.style.transform = `translateX(${(done * innerWidth).toFixed(1)}px) rotate(${(done * 720).toFixed(1)}deg)`
  }

  let lastY = scrollY, lastDone = -1, vel = 0, wasMoving = true, lastT = performance.now()
  addEventListener('resize', () => { lastDone = -1; marqueeHalf = 0 }, { passive: true })
  const frame = (now) => {
    requestAnimationFrame(frame)
    const dt = clamp(now - lastT, 4, 60); lastT = now
    if (!els || !document.body.contains(els.root)) { collect(); lastDone = -1 }
    const y = scrollY
    /* smoothed, clamped velocity in px per 60fps frame */
    vel += (clamp((y - lastY) * 16.7 / dt, -55, 55) - vel) * 0.11
    lastY = y
    if (Math.abs(vel) < 0.02) vel = 0
    if (y !== lastDone) { lastDone = y; parallax(y) }

    if (vel !== 0 || wasMoving) { // velocity toys, settled back to rest at 0
      wasMoving = vel !== 0
      if (els.film) els.film.style.transform =
        `rotate(${clamp(vel * 0.038, -0.75, 0.75).toFixed(3)}deg) translateY(${clamp(vel * 0.4, -8, 8).toFixed(1)}px)`
      const sway = clamp(vel * 0.075, -1.5, 1.5).toFixed(3) + 'deg'
      els.sliders.forEach((sl) => { if (sl.seen) sl.cards.forEach((c) => { c.style.rotate = sway }) })
      if (els.cd) { // the CD spins up while you scroll, then coasts back
        els.cdAnim = els.cdAnim || els.cd.getAnimations().find((a) => a.animationName === 'cdSpin')
        if (els.cdAnim) els.cdAnim.playbackRate = 1 + Math.min(Math.abs(vel) / 6.5, 3.5)
      }
    }

    if (els.marquee) { // same cruise speed as the CSS marquee, plus your scroll
      if (!marqueeHalf) marqueeHalf = els.marquee.scrollWidth / 2
      if (marqueeHalf) {
        marqueeX -= marqueeHalf / 24000 * dt + vel * 0.5 * dt / 16.7
        marqueeX = -(((-marqueeX) % marqueeHalf + marqueeHalf) % marqueeHalf)
        els.marquee.style.transform =
          `translateX(${marqueeX.toFixed(1)}px) skewX(${clamp(-vel * 0.24, -7, 7).toFixed(2)}deg)`
      }
    }
  }
  requestAnimationFrame(frame)
}

/* Sliders: native horizontal scroll (real touch swipe + snap), jelly arrows,
   mouse drag with click suppression, arrow keys, progress + counter.
   No autoplay — the visitor drives. */
function bindSliders() {
  sliderCtl = {}
  document.querySelectorAll('.slider').forEach((root) => {
    const vp = root.querySelector('.slider-viewport'), track = root.querySelector('.slider-track')
    const [prev, next] = root.querySelectorAll('.slider-btn')
    const count = root.querySelector('.slider-count'), bar = root.querySelector('.slider-progress i')
    if (reduced) track.querySelectorAll('.reveal').forEach((c) => c.classList.add('in'))
    else sliderIO.observe(root) // cards bounce in staggered when first seen
    track.querySelectorAll('img').forEach((i) => { i.draggable = false })
    const cards = () => [...track.children].filter((c) => !c.hidden)
    const pad = () => parseFloat(getComputedStyle(track).paddingLeft) || 0
    const pos = (c) => Math.max(0, c.offsetLeft - pad())
    const nearest = () => {
      const cs = cards(); let best = 0
      cs.forEach((c, i) => { if (Math.abs(pos(c) - vp.scrollLeft) < Math.abs(pos(cs[best]) - vp.scrollLeft)) best = i })
      return best
    }
    const update = () => {
      const cs = cards(), max = vp.scrollWidth - vp.clientWidth
      count.textContent = cs.length ? `${String(nearest() + 1).padStart(2, '0')} / ${String(cs.length).padStart(2, '0')}` : ''
      bar.style.width = (vp.scrollWidth ? Math.min(100, (vp.scrollLeft + vp.clientWidth) / vp.scrollWidth * 100) : 100) + '%'
      prev.disabled = vp.scrollLeft <= 4
      next.disabled = max <= 4 || vp.scrollLeft >= max - 4
      root.classList.toggle('slider-static', max <= 4)
    }
    const go = (dir) => {
      const cs = cards(); if (!cs.length) return
      const i = Math.min(cs.length - 1, Math.max(0, nearest() + dir))
      vp.scrollTo({ left: pos(cs[i]), behavior: reduced ? 'instant' : 'smooth' })
    }
    prev.addEventListener('click', () => go(-1))
    next.addEventListener('click', () => go(1))
    vp.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); go(e.key === 'ArrowRight' ? 1 : -1) }
    })
    let ticking = false
    vp.addEventListener('scroll', () => {
      if (ticking) return; ticking = true
      requestAnimationFrame(() => { ticking = false; update() })
    }, { passive: true })

    /* mouse drag (touch keeps native swipe + snap) */
    let drag = null, suppressClick = false
    vp.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return
      drag = { x: e.clientX, left: vp.scrollLeft, moved: false }
    })
    addEventListener('pointermove', (e) => {
      if (!drag || !document.body.contains(vp)) return
      const dx = e.clientX - drag.x
      if (!drag.moved && Math.abs(dx) < 7) return
      if (!drag.moved) { drag.moved = true; vp.classList.add('dragging') }
      vp.scrollLeft = drag.left - dx
    }, { passive: true })
    addEventListener('pointerup', () => {
      if (!drag) return
      const wasDrag = drag.moved; drag = null
      vp.classList.remove('dragging')
      if (wasDrag && document.body.contains(vp)) {
        suppressClick = true
        const cs = cards()
        if (cs.length) vp.scrollTo({ left: pos(cs[nearest()]), behavior: reduced ? 'instant' : 'smooth' })
      }
    })
    vp.addEventListener('click', (e) => {
      if (suppressClick) { suppressClick = false; e.preventDefault(); e.stopPropagation() }
    }, true)
    vp.addEventListener('dragstart', (e) => e.preventDefault())

    sliderCtl[root.dataset.slider] = { vp, update }
    update()
  })
}
addEventListener('resize', () => Object.values(sliderCtl).forEach((c) => c.update()))

function bindLanding() {
  bindSliders()
  const clock = document.querySelector('#taskClock')
  const tickClock = () => { if (clock) clock.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }) }
  tickClock(); clearInterval(clockTimer); clockTimer = setInterval(tickClock, 10000)

  const startBtn = document.querySelector('#startBtn'), startMenu = document.querySelector('#startMenu')
  const setMenu = (open) => { startMenu.hidden = !open; startBtn.setAttribute('aria-expanded', open); startBtn.classList.toggle('on', open) }
  startBtn.addEventListener('click', (e) => { e.stopPropagation(); setMenu(startMenu.hidden) })
  startMenu.addEventListener('click', () => setMenu(false))
  document.addEventListener('click', (e) => { if (document.body.contains(startMenu) && !startMenu.hidden && !startMenu.contains(e.target)) setMenu(false) })
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.body.contains(startMenu)) setMenu(false) })

  const music = document.querySelector('#musicWindow'), musicBtn = document.querySelector('#musicBtn')
  musicBtn.addEventListener('click', () => {
    const paused = music.classList.toggle('paused')
    musicBtn.textContent = paused ? '▶' : '❚❚'
    musicBtn.setAttribute('aria-label', paused ? 'Spin the CD again' : 'Pause the spinning CD')
  })

  const buttons = [...document.querySelectorAll('.filter-btn')]
  const cards = [...document.querySelectorAll('.project-card')]
  const applyFilter = (f, animate = true) => {
    currentFilter = f
    buttons.forEach((b) => { const on = b.dataset.filter === f; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on) })
    let shown = 0
    cards.forEach((c) => {
      const show = f === 'All' || c.dataset.category === f
      c.hidden = !show
      if (show) {
        shown++
        c.classList.add('in')
        if (animate && !reduced) { c.classList.remove('filter-pop'); void c.offsetWidth; c.classList.add('filter-pop') }
      }
    })
    document.querySelector('#filterEmpty').hidden = shown > 0
    const ctl = sliderCtl.projects
    // land on the first card of the new category in the same frame:
    // instant reset (no smooth glide, no snap fight), counter + progress now
    if (ctl) { ctl.vp.scrollTo({ left: 0, behavior: 'instant' }); ctl.update() }
  }
  buttons.forEach((b) => b.addEventListener('click', () => applyFilter(b.dataset.filter)))
  if (currentFilter !== 'All') applyFilter(currentFilter, false)
}

function bindDetail() {
  document.querySelectorAll('.detail-media').forEach((m) => {
    const main = m.querySelector(':scope > img')
    m.querySelectorAll('.thumb').forEach((t) => t.addEventListener('click', () => {
      m.querySelectorAll('.thumb').forEach((x) => x.classList.remove('on'))
      t.classList.add('on'); main.classList.add('swap')
      setTimeout(() => { main.src = t.dataset.src; main.classList.remove('swap') }, reduced ? 0 : 160)
    }))
  })
  document.querySelector('[data-to-training]')?.addEventListener('click', () => { pendingTraining = true })
  document.querySelector('button.detail-back')?.addEventListener('click', (e) => {
    const section = e.currentTarget.dataset.section
    location.hash = '#' + section // router restores the saved landing scroll
  })
}

/* Mobile three-dot menu (navbar stays put across pages) */
const hudDots = document.querySelector('#hudDots'), hudMenu = document.querySelector('#hudMenu')
const setHudMenu = (open) => {
  hudMenu.hidden = !open
  hudDots.setAttribute('aria-expanded', open)
  hudDots.setAttribute('aria-label', open ? 'Close menu' : 'Open menu')
  hudDots.classList.toggle('on', open)
}
hudDots.addEventListener('click', (e) => { e.stopPropagation(); setHudMenu(hudMenu.hidden) })
document.addEventListener('click', (e) => { if (!hudMenu.hidden && !hudMenu.contains(e.target)) setHudMenu(false) })
hudMenu.addEventListener('click', () => setHudMenu(false))
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setHudMenu(false) })

/* Sparkle cursor trail, desktop only and kept subtle */
if (!reduced && matchMedia('(pointer: fine)').matches) {
  let last = 0
  addEventListener('pointermove', (e) => {
    const now = performance.now(); if (now - last < 90) return; last = now
    const s = document.createElement('span')
    s.className = 'trail-sparkle'; s.innerHTML = sparkle()
    s.style.left = e.clientX + (Math.random() * 18 - 9) + 'px'
    s.style.top = e.clientY + (Math.random() * 14 - 4) + 'px'
    document.body.append(s); setTimeout(() => s.remove(), 850)
  }, { passive: true })
}

/* Sparkle bursts, delegated so they work on every page */
const burst = (x, y, n = 9) => {
  if (reduced) return
  for (let i = 0; i < n; i++) {
    const s = document.createElement('span')
    s.className = 'burst-sparkle'; s.innerHTML = i % 3 === 2 ? heart() : sparkle()
    const a = (i / n) * Math.PI * 2 + Math.random() * .5, d = 34 + Math.random() * 46
    s.style.left = x + 'px'; s.style.top = y + 'px'
    s.style.setProperty('--dx', Math.cos(a) * d + 'px')
    s.style.setProperty('--dy', Math.sin(a) * d - 18 + 'px')
    s.style.setProperty('--rot', (Math.random() * 220 - 110) + 'deg')
    document.body.append(s); setTimeout(() => s.remove(), 780)
  }
}
document.addEventListener('pointerdown', (e) => {
  if (e.target.closest('.desk-icon,.start-btn,.hud-dots,.btn,.task-apps a,.music-btn,.filter-btn,.click-card,.detail-step')) burst(e.clientX, e.clientY, 10)
  else if (matchMedia('(pointer: coarse)').matches && !e.target.closest('a,button')) burst(e.clientX, e.clientY, 5)
}, { passive: true })

/* Remember where the landing page was before opening a detail page */
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]')
  if (!a) return
  const href = a.getAttribute('href')
  if (href.startsWith('#/') && currentView === 'landing') {
    savedScroll = scrollY
    savedSliders = Object.fromEntries(Object.entries(sliderCtl).map(([k, c]) => [k, c.vp.scrollLeft]))
  }
  else if (!href.startsWith('#/') && currentView !== 'landing') { savedScroll = null; savedSliders = {} }
})

/* Hash routing: #about etc. are landing sections, #/projects/<slug> are detail
   pages. Hash routes need no server rewrites, so every detail link also works
   when opened directly or refreshed on Vercel. */
function render() {
  const hash = decodeURIComponent(location.hash || '')
  const m = hash.match(/^#\/([a-z]+)\/([a-z0-9-]+)$/)
  if (m) {
    const [, type, slug] = m
    const item = collections[type]?.items.find((x) => x.slug === slug)
    currentView = 'detail'
    view.innerHTML = item ? detailHTML(type, item) : notFoundHTML()
    document.title = item ? `${item.title} — Na's Portofolio` : "Na's Portofolio — Syabina Nur Pajriyanti"
    scrollTo({ top: 0, behavior: 'instant' })
    bindDetail()
    if (pendingTraining) { pendingTraining = false; document.getElementById('trainingInside')?.scrollIntoView({ behavior: 'instant' }) }
    return
  }
  const section = landingSections.includes(hash.slice(1)) ? hash.slice(1) : 'home'
  if (currentView === 'landing') return // native smooth anchor scroll
  const returning = currentView === 'detail'
  currentView = 'landing'
  document.title = "Na's Portofolio — Syabina Nur Pajriyanti"
  view.innerHTML = landingHTML()
  bindLanding(); observeReveals()
  requestAnimationFrame(() => {
    if (returning && savedScroll !== null) {
      Object.entries(savedSliders).forEach(([k, left]) => {
        const c = sliderCtl[k]; if (c) { c.vp.scrollLeft = left; c.update() }
      })
      scrollTo({ top: savedScroll, behavior: 'instant' }); savedScroll = null; savedSliders = {}
    }
    else if (section !== 'home') document.getElementById(section)?.scrollIntoView({ behavior: 'instant' })
    else scrollTo({ top: 0, behavior: 'instant' })
    observeReveals()
  })
}
addEventListener('hashchange', render)
render()
