import '@fontsource/space-grotesk/500.css'
import '@fontsource/space-grotesk/600.css'
import '@fontsource/space-grotesk/700.css'
import '@fontsource/instrument-serif/400-italic.css'
import '@fontsource/plus-jakarta-sans/400.css'
import '@fontsource/plus-jakarta-sans/500.css'
import '@fontsource/plus-jakarta-sans/600.css'
import '@fontsource/plus-jakarta-sans/700.css'
import '@fontsource/plus-jakarta-sans/800.css'
import '@fontsource/space-mono/400.css'
import '@fontsource/space-mono/700.css'
import './style.css'
import { profile, mlProjects, projects, experience, trainingQuests, organisations, certificates } from './data.js'

/* Na's Portofolio v7 — calm, creative, HR-readable.
   Type: Space Grotesk for bold clean display, Instrument Serif italic for
   the soft emphasis words, Plus Jakarta Sans for body text, Space Mono for
   tiny file labels. One card language per section: a tidy little desktop
   in the hero, documents + timeline for experience, original pastel
   folders (drawn in pure CSS, no brand assets) for projects, a trophy
   shelf + framed certificates, and a name card + phone for contact. */

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))
const sparkle = (cls = '') => `<svg class="sparkle ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0c1 7 2.4 9.4 12 12-9.6 2.6-11 5-12 12C11 17 9.6 14.6 0 12 9.6 9.4 11 7 12 0z"/></svg>`
const heart = (cls = '') => `<svg class="heart ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-8.5-5.6-10.3-10C.2 7.2 2.6 3.5 6.4 3.5c2.2 0 4 1.2 5.6 3.2 1.6-2 3.4-3.2 5.6-3.2 3.8 0 6.2 3.7 4.7 7.5C20.5 15.4 12 21 12 21z"/></svg>`
const bow = (cls = '') => `<svg class="bow ${cls}" viewBox="0 0 48 28" aria-hidden="true"><path d="M22 14C12 3 2 2 2 10c0 7 9 8 20 4zm4 0c10-11 20-12 20-4 0 7-9 8-20 4z"/><circle cx="24" cy="14" r="5.5"/><path d="M20 18l-4 8 6-2 3 4-1-9zm8 0l4 8-6-2-3 4 1-9z"/></svg>`

/* Small original icons, drawn from scratch — soft, flat, no brand artwork */
const icon = (kind) => ({
  folder: `<svg viewBox="0 0 48 40"><path d="M4 10a4 4 0 014-4h9l5 6h18a4 4 0 014 4v16a4 4 0 01-4 4H8a4 4 0 01-4-4z" fill="#f6c9da"/><path d="M4 17h40v15a4 4 0 01-4 4H8a4 4 0 01-4-4z" fill="#ef8fb4"/><path d="M24 31s-5.4-3.6-6.5-6.3c-.9-2.4.6-4.8 3-4.8 1.4 0 2.5.8 3.5 2 1-1.2 2.1-2 3.5-2 2.4 0 3.9 2.4 3 4.8C29.4 27.4 24 31 24 31z" fill="#fff"/></svg>`,
  star: `<svg viewBox="0 0 48 40"><path d="M24 4l4.4 10.2L39.5 15.5l-8.2 7.3 2.4 11L24 28.3l-9.7 5.5 2.4-11-8.2-7.3 11.1-1.3z" fill="#f6c860"/></svg>`,
  cd: `<svg viewBox="0 0 48 40"><circle cx="24" cy="20" r="16" fill="#e6e2f4"/><path d="M24 4a16 16 0 0114 8.5L24 20z" fill="#f3b8d2"/><path d="M38 27.5A16 16 0 0124 36V20z" fill="#b9d4f2"/><circle cx="24" cy="20" r="5.5" fill="#fff"/><circle cx="24" cy="20" r="2.2" fill="#e95d90"/></svg>`,
  photo: `<svg viewBox="0 0 48 40"><rect x="5" y="6" width="38" height="28" rx="5" fill="#fff" stroke="#e3d5dc"/><rect x="9" y="10" width="30" height="17" rx="3" fill="#c4dcf4"/><circle cx="33" cy="15" r="3.2" fill="#f6c860"/><path d="M9 27l9.5-8 6.5 5.5L30.5 20 39 27z" fill="#ef8fb4"/></svg>`,
  mail: `<svg viewBox="0 0 48 40"><rect x="5" y="9" width="38" height="24" rx="6" fill="#fff" stroke="#e3d5dc"/><path d="M8 12.5l16 11.5L40 12.5" fill="none" stroke="#e95d90" stroke-width="2.8" stroke-linecap="round"/><circle cx="40" cy="9" r="5.5" fill="#e8437f" stroke="#fff" stroke-width="2.2"/></svg>`,
  doc: `<svg viewBox="0 0 48 40"><path d="M14 4h14l7 7v25H14z" fill="#fff" stroke="#e3d5dc"/><path d="M28 4v7h7" fill="#f6c9da"/><path d="M19 18h12M19 23.5h12M19 29h7" stroke="#ef8fb4" stroke-width="2.8" stroke-linecap="round"/></svg>`,
  trophy: `<svg viewBox="0 0 48 40"><path d="M15 5h18v7a9 9 0 01-18 0z" fill="#f6c860"/><path d="M15 8H9.5a5.5 5.5 0 005.5 7.5M33 8h5.5a5.5 5.5 0 01-5.5 7.5" fill="none" stroke="#d9a63a" stroke-width="2.4"/><path d="M24 21v5M17 35h14M20 26h8l1.8 9H18.2z" fill="#ef8fb4"/><path d="M24 16.5s-4-2.7-4.8-4.7C18.4 9.7 19.5 8 21.3 8c1 0 1.9.6 2.7 1.6.8-1 1.7-1.6 2.7-1.6 1.8 0 2.9 1.7 2.1 3.8-.8 2-4.8 4.7-4.8 4.7z" fill="#e8437f"/></svg>`,
}[kind])

const dots = `<span class="win-dots" aria-hidden="true"><i></i><i></i><i></i></span>`
const tags = (t = []) => `<ul class="tags">${t.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`

/* Section heading: mono kicker, big masked lines (one word in pink serif
   italic), one calm sentence. Lines rise out of their masks on entry. */
const sectionHead = (no, kicker, lines, sub) => `
  <header class="section-head choreo">
    <p class="kicker"><span class="kicker-no">${no}</span> ${esc(kicker)} ${sparkle()}</p>
    <h2>${lines.map((l) => `<span class="mask"><span>${l}</span></span>`).join('')}</h2>
    <div class="head-row"><span class="head-rule" aria-hidden="true"></span><p class="head-sub">${esc(sub)}</p></div>
  </header>`

/* ---- collections (content untouched from data.js) ---- */
const slugify = (t) => t.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const projectCategory = (i) => (i < 4 || i === 5 ? 'Automation' : i < 8 ? 'Web Apps' : 'UI/UX')
const allProjects = [
  ...mlProjects.map((x) => ({ ...x, category: 'Machine Learning' })),
  ...projects.map((x, i) => ({ ...x, category: projectCategory(i) })),
]
const projectFilters = ['All', 'Machine Learning', 'Automation', 'Web Apps', 'UI/UX']
const withSlug = (items) => items.map((x) => ({ ...x, slug: slugify(x.title) }))
const collections = {
  projects: { label: 'Projects', section: 'projects', items: withSlug(allProjects) },
  experience: { label: 'Experience', section: 'journey', items: withSlug(experience) },
  training: { label: 'Training & Curriculum', section: 'journey', items: withSlug(trainingQuests) },
  organisations: { label: 'Organisations', section: 'journey', items: withSlug(organisations) },
  certificates: {
    label: 'Achievements & Certificates', section: 'achievements',
    items: withSlug(certificates.map(([title, img]) => ({ title, img }))),
  },
}
const routeFor = (type, item) => `#/${type}/${item.slug}`
const findItem = (type, text) => collections[type].items.find((x) => x.title.includes(text))
const maxyItem = () => collections.experience.items.find((x) => /MAXY/.test(x.employer || ''))

const achievements = [
  { big: '32,000+', label: 'MSMEs in one ASEAN applied-AI program', href: routeFor('training', findItem('training', 'ASEAN')) },
  { big: 'JUTIF + SENIKO', label: 'DINA capstone published, then presented', href: routeFor('projects', findItem('projects', 'DINA')) },
  // Syabina's YBM PLN scholarship, 2023–2024: no certificate exists,
  // so no certificate entry and no detail page — just the trophy.
  { big: 'YBM PLN', label: 'scholarship recipient · 2023–2024' },
  { big: '20 people · +40%', label: 'team led and engagement grown at BEM FT UCA', href: routeFor('organisations', findItem('organisations', 'Communication')) },
  { big: '85%', label: 'improvement in student understanding, Coding Studio', href: routeFor('training', findItem('training', 'Programming & Game')) },
]

/* ---- Projects: original pastel folders, image peeking out of the top ---- */
const folderTone = { 'Machine Learning': 'pink', Automation: 'blue', 'Web Apps': 'lilac', 'UI/UX': 'peach' }
const projectCard = (x, i) => `
<a class="folder-card reveal" data-m="folder" style="--d:${(i % 3) * 110}ms;--r:${[-3, 0, 3][i % 3]}deg" href="${routeFor('projects', x)}" data-category="${esc(x.category)}" aria-label="${esc(x.title)} — view details">
  <span class="folder f-${folderTone[x.category]}" aria-hidden="true">
    <span class="folder-back"></span>
    <span class="folder-paper"><img src="${x.img}" alt="" loading="lazy"></span>
    <span class="folder-front">
      <span class="folder-file">${esc(x.slug.split('-').slice(0, 3).join('_'))}</span>
      <span class="folder-heart">${heart()}</span>
    </span>
  </span>
  <span class="folder-info">
    <span class="fi-top"><span class="cat-chip c-${folderTone[x.category]}">${esc(x.category)}</span><span class="fi-no">${String(i + 1).padStart(2, '0')} / 17</span></span>
    <h3>${esc(x.title)}</h3>
    <p class="desc clamp">${esc(x.desc)}</p>
    ${tags((x.tags || []).slice(0, 3))}
    <span class="view-details">Open folder <i aria-hidden="true">→</i></span>
  </span>
</a>`

/* ---- Experience: one elegant timeline of document cards ---- */
const experienceRow = (x, i) => `
<a class="exp-row reveal" data-m="row" style="--d:${i * 60}ms" href="${routeFor('experience', x)}" aria-label="${esc(x.title)} at ${esc(x.employer)} — view details">
  <span class="exp-when"><b>${esc(x.period)}</b><i class="exp-dot" aria-hidden="true"></i></span>
  <span class="exp-doc">
    <span class="exp-text">
      <span class="exp-emp">${esc(x.employer)}</span>
      <h3>${esc(x.title)}</h3>
      <p class="desc clamp">${esc(x.desc)}</p>
      ${/MAXY/.test(x.employer || '') ? `<span class="inside-chip">${sparkle()} ${collections.training.items.length} training &amp; curriculum programs inside</span>` : ''}
      <span class="view-details">Read the story <i aria-hidden="true">→</i></span>
    </span>
    <span class="exp-photo"><img src="${x.img}" alt="" loading="lazy"></span>
  </span>
</a>`

const orgCard = (x, i) => `
<a class="id-card reveal" data-m="${i ? 'right' : 'left'}" href="${routeFor('organisations', x)}" aria-label="${esc(x.title)} — view details">
  <span class="id-strip" aria-hidden="true">${heart()}<i>organisation</i>${sparkle()}</span>
  <span class="id-body">
    <span class="id-photo"><img src="${x.img}" alt="" loading="lazy"></span>
    <span class="id-text">
      <span class="exp-emp">${esc(x.employer)}</span>
      <h3>${esc(x.title)}</h3>
      <p class="desc clamp">${esc(x.desc)}</p>
      <span class="view-details">Read the story <i aria-hidden="true">→</i></span>
    </span>
  </span>
</a>`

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
  } else if (type === 'experience') rows.push(['Where', x.employer], ['When', x.period])
  else if (type === 'training') { if (x.role) rows.push(['Role', x.role]) }
  else if (type === 'organisations') rows.push(['Organisation', x.employer])
  else if (type === 'certificates') {
    if (certIssuer(x.title)) rows.push(['Issuer', certIssuer(x.title)])
    rows.push(['Issue date', 'Not listed in the original portfolio'])
  }
  return rows.length ? `<dl class="detail-meta">${rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>` : ''
}

/* Training & Curriculum lives inside the MAXY page. Every item keeps its
   own detail page and its original program / role label exactly. */
const trainingInsideHTML = () => `
    <section class="training-inside" id="trainingInside" aria-label="Training and curriculum inside MAXY Academy">
      <header class="section-head choreo small-head">
        <p class="kicker"><span class="kicker-no">11</span> inside this chapter ${sparkle()}</p>
        <h2><span class="mask"><span>Training &amp;</span></span><span class="mask"><span><em>Curriculum</em></span></span></h2>
        <div class="head-row"><span class="head-rule" aria-hidden="true"></span><p class="head-sub">Eleven training and curriculum programs from this chapter — applied AI, automation, and data for ministries, MSMEs, schools, and business teams. Each one keeps its original program label.</p></div>
      </header>
      <div class="training-grid">
        ${collections.training.items.map((t, j) => `
        <a class="doc-card reveal" style="--d:${(j % 3) * 80}ms" href="${routeFor('training', t)}" aria-label="${esc(t.title)} — view details">
          <span class="doc-photo"><img src="${t.img}" alt="" loading="lazy"></span>
          <span class="doc-text">
            <span class="fi-no">${String(j + 1).padStart(2, '0')} / 11</span>
            <h3>${esc(t.title)}</h3>
            ${t.role ? `<span class="exp-emp">${esc(t.role)}</span>` : ''}
            <p class="desc clamp">${esc(t.desc)}</p>
            <span class="view-details">Read the story <i aria-hidden="true">→</i></span>
          </span>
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
  <div class="wrap detail-wrap">
    ${type === 'training'
      ? `<a class="btn btn-ghost detail-back" href="${routeFor('experience', maxyItem())}" data-to-training><span aria-hidden="true">←</span> Back to MAXY Academy</a>`
      : `<button class="btn btn-ghost detail-back" type="button" data-section="${col.section}"><span aria-hidden="true">←</span> Back to ${esc(col.label)}</button>`}
    <article class="detail">
      <header class="detail-head choreo">
        <p class="kicker"><span class="kicker-no">${String(i + 1).padStart(2, '0')}</span> ${esc(x.category || col.label)} · ${i + 1} of ${col.items.length} ${sparkle()}</p>
        <h1 class="detail-title">${esc(x.title)}</h1>
        <div class="detail-sub">
          ${x.period ? `<span class="period">${esc(x.period)}</span>` : ''}
          ${x.employer ? `<span class="detail-where">${esc(x.employer)}</span>` : ''}
          ${x.role ? `<span class="detail-where">${esc(x.role)}</span>` : ''}
        </div>
        ${x.badges ? `<div class="badges">${x.badges.map((b) => `<span>${sparkle()}${esc(b)}</span>`).join('')}</div>` : ''}
      </header>
      <div class="detail-grid">
        <div class="detail-media reveal${type === 'certificates' ? ' cert-media' : ''}" data-m="photo">
          <span class="detail-frame">${dots}<i>${esc(x.slug)}.jpg</i>${bow('frame-bow')}</span>
          <img src="${x.img}" alt="${esc(x.title)}">
          ${x.photos ? `<div class="thumbs">${x.photos.map((ph, j) => `<button class="thumb${j === 0 ? ' on' : ''}" data-src="${ph.src}" aria-label="${esc(ph.alt)}"><img src="${ph.src}" alt="" loading="lazy"></button>`).join('')}</div>` : ''}
        </div>
        <div class="detail-body reveal" style="--d:120ms">
          <p class="desc big">${esc(x.desc || 'A certificate from the original portfolio shelf — the image is the record, kept exactly as it was.')}</p>
          ${points ? `<ul class="points">${points.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
          ${x.honest ? `<p class="honest"><b>Honest numbers ♡</b> ${esc(x.honest)}</p>` : ''}
          ${detailMeta(type, x)}
          ${x.tags ? tags(x.tags) : ''}
          ${x.link ? `<a class="btn btn-solid detail-ext" href="${esc(x.link)}" target="_blank" rel="noopener">${extLabel} <span aria-hidden="true">↗</span></a>` : ''}
        </div>
      </div>
    </article>
    ${type === 'experience' && x === maxyItem() ? trainingInsideHTML() : ''}
    <nav class="detail-nav" aria-label="More ${esc(col.label)}">
      ${prev ? `<a class="detail-step" href="${routeFor(type, prev)}"><span>← Previous</span><b>${esc(prev.title)}</b></a>` : '<span></span>'}
      ${next ? `<a class="detail-step next" href="${routeFor(type, next)}"><span>Next →</span><b>${esc(next.title)}</b></a>` : '<span></span>'}
    </nav>
  </div>
  <footer>© 2026 Syabina Nur Pajriyanti · Na's Portofolio · Original artwork, drawn for this portfolio ♡</footer>
</main>`
}

const notFoundHTML = () => `
<main class="detail-page">
  <div class="wrap detail-wrap">
    <p class="kicker"><span class="kicker-no">404</span> file not found ${sparkle()}</p>
    <h1 class="detail-title">That folder <em>floated away</em> ♡</h1>
    <p class="desc big">The page you asked for is not on this little desktop.</p>
    <a class="btn btn-solid detail-ext" href="#home">Back to the desktop</a>
  </div>
</main>`

document.querySelector('#app').innerHTML = `
<header class="hud" id="hud">
  <a class="hud-name" href="#home" aria-label="Na's Portofolio — back to home"><span class="hud-badge" aria-hidden="true">${heart()}</span><span class="hud-brand">Na's <em>Portofolio</em></span></a>
  <button class="hud-dots" id="hudDots" type="button" aria-label="Open menu" aria-haspopup="true" aria-expanded="false" aria-controls="hudMenu"><i></i><i></i><i></i></button>
  <nav class="hud-menu" id="hudMenu" aria-label="Sections" hidden>
    ${desktopIcons.map(([k, label, href]) => `<a href="${href}" ${href.endsWith('.pdf') ? 'target="_blank" rel="noopener"' : ''}><span class="start-ico">${icon(k)}</span>${label === 'CV.pdf' ? 'CV' : label}</a>`).join('')}
  </nav>
</header>
<div id="view"></div>
`

const landingHTML = () => `
<main>
<section class="hero" id="home" data-bg="#fff8f4">
  <div class="wrap hero-grid">
    <div class="hero-copy">
      <p class="kicker choreo"><span class="kicker-no">♡</span> hello, I am · Tangerang, Indonesia ${sparkle()}</p>
      <h1 class="hero-name choreo">
        <span class="mask"><span>Syabina</span></span>
        <span class="mask"><span>Nur <em>Pajriyanti</em></span></span>
      </h1>
      <p class="hero-roles reveal" style="--d:250ms">${profile.roles.map(esc).join(' <i>♡</i> ')}</p>
      <p class="hero-sub reveal" style="--d:340ms">I build machine-learning apps, automations, and AI training people can actually use — then write the curriculum so whole teams can learn it too.</p>
      <div class="hero-cta reveal" style="--d:430ms">
        <a class="btn btn-solid" href="#projects">See my projects <span aria-hidden="true">→</span></a>
        <a class="btn btn-ghost" href="#journey">Experience</a>
        <a class="btn btn-ghost" href="/CV-Syabina.pdf" target="_blank" rel="noopener">Download CV</a>
      </div>
      <ul class="hero-stats reveal" style="--d:520ms">
        <li><b data-count="3.79" data-dec="2">3.79</b><span>GPA / 4.00</span></li>
        <li><b data-count="17">17</b><span>projects</span></li>
        <li><b data-count="32000" data-suffix="+">32,000+</b><span>MSMEs in one program</span></li>
        <li><b data-count="20">20</b><span>people led at BEM FT</span></li>
      </ul>
    </div>

    <div class="desktop-panel reveal" data-m="panel" style="--d:200ms">
      <div class="panel-bar">${dots}<span>na_desktop</span><time id="panelClock">--:--</time></div>
      <nav class="desktop-icons" aria-label="Desktop shortcuts">
        ${desktopIcons.map(([k, label, href]) => `
          <a class="desk-icon" href="${href}" ${href.endsWith('.pdf') ? 'target="_blank" rel="noopener"' : ''}>
            <span class="desk-icon-art">${icon(k)}</span><span>${label}</span>
          </a>`).join('')}
      </nav>
      <figure class="photo-window" data-px="0.035">
        <span class="detail-frame">${dots}<i>na_photo.jpg</i>${bow('frame-bow')}</span>
        <div class="photo-img"><img src="/img/ina.png" alt="Syabina Nur Pajriyanti" fetchpriority="high"></div>
        <figcaption>
          <b>Syabina <em>“Na”</em></b>
          <span>AI Developer · GPA 3.79 / 4.00 · Tangerang, ID</span>
        </figcaption>
        <span class="photo-sticker" aria-hidden="true">that's me! ♡</span>
      </figure>
      <div class="music-pill" id="musicWindow" data-px="-0.05">
        <span class="cd" aria-hidden="true"><i></i></span>
        <span class="music-meta"><b>now spinning ♡</b><span class="track">love options <i>— bestie</i></span></span>
        <span class="eq" aria-hidden="true">${'<i></i>'.repeat(5)}</span>
        <button class="music-btn" id="musicBtn" type="button" aria-label="Pause the spinning CD">❚❚</button>
      </div>
      <span class="panel-spark ps-a" aria-hidden="true">${sparkle()}</span>
      <span class="panel-spark ps-b" aria-hidden="true">${sparkle()}</span>
    </div>
  </div>
  <p class="scroll-hint" aria-hidden="true">scroll <i></i></p>
</section>

<div class="marquee" aria-hidden="true"><div class="marquee-track">${('<span>machine learning <i>♡</i> automation <i>♡</i> applied AI training <i>♡</i> curriculum design <i>♡</i> n8n <i>♡</i> computer vision <i>♡</i> </span>').repeat(4)}</div></div>

<section class="section s-about" id="about" data-bg="#fff3f6">
  <div class="wrap">
    ${sectionHead('01', 'about-me.txt', ['About <em>Na</em>'], 'One developer, three crafts: software, applied AI training, and curriculum design.')}
    <div class="about">
      <div class="about-story reveal" data-m="left">
        <p class="desc big">${esc(profile.summary)}</p>
        <div class="edu">
          <span class="edu-icon">${icon('star')}</span>
          <div><b>${esc(profile.education.degree)}</b>
          <p>${esc(profile.education.institution)} · ${esc(profile.education.dates)}</p></div>
          <span class="edu-gpa"><b>${esc(profile.education.gpa.split('/')[0])}</b><i>GPA / 4.00</i></span>
        </div>
        <p class="about-note">${heart()} Based in ${esc(profile.location)} — hybrid / remote friendly.</p>
      </div>
      <div class="skills">
        ${profile.skills.map(([k, v], i) => `
          <div class="skill-row reveal" data-m="row" style="--d:${i * 90}ms">
            <h3><span>${String(i + 1).padStart(2, '0')}</span>${esc(k)}</h3>
            <ul>${v.split(', ').map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
          </div>`).join('')}
      </div>
    </div>
  </div>
</section>

<section class="section s-journey" id="journey" data-bg="#fdf6f1">
  <div class="wrap">
    ${sectionHead('02', 'journey.log', ['Experience', '&amp; <em>Journey</em>'], 'Work across Indonesia and ASEAN, and the organisations along the way. The eleven training and curriculum programs live inside the MAXY Academy card — every card opens its own page.')}
    <div class="timeline choreo">
      ${collections.experience.items.map(experienceRow).join('')}
    </div>
    <h3 class="sub-head reveal">Organisations <em>along the way</em> ${sparkle()}</h3>
    <div class="org-grid">${collections.organisations.items.map(orgCard).join('')}</div>
  </div>
</section>

<section class="section s-projects" id="projects" data-bg="#f4f6fd">
  <div class="wrap">
    ${sectionHead('03', 'projects/ — 17 folders', ['Selected', '<em>Projects</em>'], 'Seventeen projects in tidy folders — machine learning, automation, web apps, and UI/UX. Open any folder for the full story, real numbers included.')}
    <div class="filter-bar reveal" role="group" aria-label="Filter projects">
      ${projectFilters.map((f) => `<button class="filter-btn${f === 'All' ? ' on' : ''}" type="button" data-filter="${esc(f)}" aria-pressed="${f === 'All'}">${f === 'All' ? 'All folders' : esc(f)}<i>${f === 'All' ? collections.projects.items.length : collections.projects.items.filter((x) => x.category === f).length}</i></button>`).join('')}
    </div>
    <div class="folder-grid" id="folderGrid">${collections.projects.items.map(projectCard).join('')}</div>
    <p class="filter-empty" id="filterEmpty" hidden>No folders here yet ♡</p>
  </div>
</section>

<section class="section s-achievements" id="achievements" data-bg="#fff8ec">
  <div class="wrap">
    ${sectionHead('04', 'achievements/', ['Achievements', '&amp; <em>Certificates</em>'], 'The trophy shelf: numbers that came from real programs, and sixteen certificates, each framed on its own page.')}
    <div class="shelf choreo">
      <div class="trophy-grid">
      ${achievements.map((a, i) => {
        const inner = `<span class="trophy-ico">${icon('trophy')}</span><b>${esc(a.big)}</b><span class="trophy-label">${esc(a.label)}</span><span class="view-details">${a.href ? 'Open the story <i aria-hidden="true">→</i>' : 'trophy only, no certificate ♡'}</span>`
        return a.href
          ? `<a class="trophy-card reveal" data-m="trophy" style="--d:${i * 100}ms" href="${a.href}">${inner}</a>`
          : `<div class="trophy-card reveal" data-m="trophy" style="--d:${i * 100}ms">${inner}</div>`
      }).join('')}
      </div>
      <span class="shelf-board" aria-hidden="true"></span>
    </div>
    <h3 class="sub-head reveal">Certificate shelf <em>— ${collections.certificates.items.length} framed</em> ${sparkle()}</h3>
    <div class="cert-grid">
      ${collections.certificates.items.map((c, i) => `
      <a class="cert reveal" data-m="cert" style="--d:${(i % 4) * 80}ms;--r:${[-1.4, 1, -0.6, 1.4][i % 4]}deg" href="${routeFor('certificates', c)}" aria-label="${esc(c.title)} — view details">
        <span class="cert-mat"><img src="${c.img}" alt="${esc(c.title)} certificate" loading="lazy"></span>
        <span class="cert-cap">${heart()}${esc(c.title)}</span>
      </a>`).join('')}
    </div>
  </div>
</section>

<section class="section s-contact" id="contact" data-bg="#fff0f4">
  <div class="wrap contact-grid">
    <div class="contact-copy">
      ${sectionHead('05', 'you have 1 new message', ["Let's build", 'the <em>next thing</em>', 'together'], 'Open to AI Developer, Software Engineer, and Generative AI roles — and to training teams who want AI that survives contact with real work.')}
      <div class="name-card reveal" data-m="left">
        <span class="nc-top">${heart()}<i>na's portofolio</i>${bow('nc-bow')}</span>
        <b class="nc-name">Syabina Nur <em>Pajriyanti</em></b>
        <span class="nc-role">Software &amp; AI Developer · Applied AI Trainer</span>
        <div class="contact-links">
          <a class="btn btn-solid" href="mailto:${profile.email}">✉ ${profile.email}</a>
          <a class="btn btn-ghost" href="tel:${profile.phone.replace(/\s/g, '')}">☎ ${profile.phone}</a>
          <a class="btn btn-ghost" href="${profile.linkedin}" target="_blank" rel="noopener">LinkedIn</a>
          ${profile.githubs.map((g) => `<a class="btn btn-ghost" href="${g.url}" target="_blank" rel="noopener">${g.label}</a>`).join('')}
          <a class="btn btn-ghost" href="/CV-Syabina.pdf" target="_blank" rel="noopener">Download CV</a>
        </div>
        <p class="where">${heart()} ${esc(profile.location)} · Hybrid / remote friendly</p>
      </div>
    </div>
    <div class="phone reveal" data-m="phone" aria-hidden="true">
      <span class="phone-notch"></span>
      <div class="phone-screen">
        <p class="phone-head"><span class="phone-ava">${heart()}</span><b>Na ♡</b><i>online</i></p>
        <p class="chat-bubble">hi hi! ♡</p>
        <p class="chat-bubble me">let's build something cute + useful</p>
        <p class="chat-bubble">machine learning? automation? training?</p>
        <p class="chat-bubble me">yes. all of it, with honest numbers.</p>
        <p class="chat-bubble typing"><i></i><i></i><i></i></p>
        <p class="phone-input">message Na… <span>♡</span></p>
      </div>
      <span class="phone-charm">${bow()}</span>
    </div>
  </div>
  <footer>© 2026 Syabina Nur Pajriyanti · Na's Portofolio · Original artwork, drawn for this portfolio ♡</footer>
</section>
</main>
`

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
const view = document.querySelector('#view')
const landingSections = ['home', 'about', 'journey', 'projects', 'achievements', 'contact']
let currentView = ''
let currentFilter = 'All'
let savedScroll = null
let clockTimer = null
let pendingTraining = false
history.scrollRestoration = 'manual'

/* ---- v7 scroll choreography -------------------------------------------
   Each section enters with its own designed move (CSS owns the moves;
   this file only says when): masked headline lines rise, the timeline
   line draws itself, folders spread in with a slight fan, certificates
   settle onto the wall, the phone slides up while its chat bubbles pop
   one by one. The page background tint cross-fades between sections,
   a few hero pieces drift with gentle parallax, and the hero numbers
   count up once. Transform/opacity/clip-path only. Under
   prefers-reduced-motion nothing is hidden and nothing moves. */
const io = new IntersectionObserver(
  (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }),
  { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
)
const observeReveals = () => {
  document.querySelectorAll('#view .reveal:not(.in), #view .choreo:not(.in)').forEach((el) => io.observe(el))
  document.querySelectorAll('#view [data-bg]').forEach((el) => bgIO.observe(el))
}
/* background tint follows whichever section owns the middle of the screen */
const bgIO = new IntersectionObserver(
  (es) => es.forEach((e) => { if (e.isIntersecting) document.body.style.backgroundColor = e.target.dataset.bg }),
  { rootMargin: '-45% 0px -45% 0px' },
)

const countUp = (el) => {
  const end = parseFloat(el.dataset.count), dec = +(el.dataset.dec || 0), suf = el.dataset.suffix || ''
  if (reduced) return
  const t0 = performance.now(), dur = 1300
  const step = (now) => {
    const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3)
    const v = end * e
    el.textContent = (dec ? v.toFixed(dec) : Math.round(v).toLocaleString('en-US')) + suf
    if (k < 1) requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
}

if (!reduced) {
  const progress = document.createElement('div')
  progress.className = 'scroll-progress'
  progress.setAttribute('aria-hidden', 'true')
  document.body.append(progress)
  let pxEls = [], root = null, lastY = -1
  const frame = () => {
    requestAnimationFrame(frame)
    if (!root || !document.body.contains(root)) {
      root = view.firstElementChild
      pxEls = [...view.querySelectorAll('[data-px]')].map((el) => ({ el, k: parseFloat(el.dataset.px) }))
      lastY = -1
    }
    const y = scrollY
    if (y === lastY) return
    lastY = y
    const max = document.documentElement.scrollHeight - innerHeight
    progress.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max).toFixed(4) : 0})`
    /* gentle hero parallax, only while the hero is on screen */
    if (y < innerHeight * 1.2) pxEls.forEach(({ el, k }) => { el.style.translate = `0 ${(y * k).toFixed(1)}px` })
  }
  requestAnimationFrame(frame)
}

function bindLanding() {
  const clock = document.querySelector('#panelClock')
  const tick = () => { if (clock) clock.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }) }
  tick(); clearInterval(clockTimer); clockTimer = setInterval(tick, 10000)
  document.querySelectorAll('[data-count]').forEach(countUp)

  const music = document.querySelector('#musicWindow'), musicBtn = document.querySelector('#musicBtn')
  musicBtn.addEventListener('click', () => {
    const paused = music.classList.toggle('paused')
    musicBtn.textContent = paused ? '▶' : '❚❚'
    musicBtn.setAttribute('aria-label', paused ? 'Spin the CD again' : 'Pause the spinning CD')
  })

  /* Folder filter: a plain grid, so a click shows that category in the
     same frame — no arrows, no scrolling, nothing to get stuck. */
  const buttons = [...document.querySelectorAll('.filter-btn')]
  const cards = [...document.querySelectorAll('.folder-card')]
  const applyFilter = (f, animate = true) => {
    currentFilter = f
    buttons.forEach((b) => { const on = b.dataset.filter === f; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on) })
    let shown = 0
    cards.forEach((c) => {
      const show = f === 'All' || c.dataset.category === f
      c.hidden = !show
      if (show) {
        c.style.setProperty('--d', (shown % 3) * 70 + Math.floor(shown / 3) * 40 + 'ms')
        shown++
        c.classList.add('in')
        if (animate && !reduced) { c.classList.remove('filter-pop'); void c.offsetWidth; c.classList.add('filter-pop') }
      }
    })
    document.querySelector('#filterEmpty').hidden = shown > 0
  }
  buttons.forEach((b) => b.addEventListener('click', () => applyFilter(b.dataset.filter)))
  if (currentFilter !== 'All') applyFilter(currentFilter, false)
}

function bindDetail() {
  document.body.style.backgroundColor = '#fff8f4'
  observeReveals()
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
    location.hash = '#' + e.currentTarget.dataset.section // router restores saved scroll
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

/* Remember where the landing page was before opening a detail page */
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]')
  if (!a) return
  const href = a.getAttribute('href')
  if (href.startsWith('#/') && currentView === 'landing') savedScroll = scrollY
  else if (!href.startsWith('#/') && currentView !== 'landing') savedScroll = null
})

/* Hash routing: #about etc. are landing sections, #/projects/<slug> are
   detail pages — no server rewrites needed on Vercel. */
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
    if (returning && savedScroll !== null) { scrollTo({ top: savedScroll, behavior: 'instant' }); savedScroll = null }
    else if (section !== 'home') document.getElementById(section)?.scrollIntoView({ behavior: 'instant' })
    else scrollTo({ top: 0, behavior: 'instant' })
    observeReveals()
  })
}
addEventListener('hashchange', render)
render()
