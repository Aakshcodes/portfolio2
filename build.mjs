import {buildSync} from "esbuild"
import { mkdirSync, writeFileSync, cpSync } from 'node:fs'
import { profile as me, projects, services, questions } from './content.mjs'
const work = projects.filter(p => !p.lab),
  lab = projects.filter(p => p.lab)
const git = 'https://github.com/' + me.github
const icons = {
  arrow: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
  diagonal: '<path d="M5 19 19 5M6 5h13v13"/>',
  down: '<path d="m5 9 7 7 7-7"/>',
  carousel: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M1 4v16M23 4v16"/>',
  list: '<path d="M7 5h14M7 12h14M7 19h14M2 5h.5M2 12h.5M2 19h.5"/>',
  github:
    '<path fill="currentColor" stroke="none" d="M12 .8a11.5 11.5 0 0 0-3.64 22.41c.57.1.78-.25.78-.55v-2.14c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.95.1-.75.4-1.25.73-1.54-2.55-.29-5.23-1.27-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.24 2.76.12 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.16c0 .31.21.66.79.55A11.5 11.5 0 0 0 12 .8Z"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m3 6 9 7 9-7"/>',
  plane: '<path d="m2 10 20-8-8 20-3-9-9-3Zm9 3 11-11"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 12V6m0 6 6 2"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
  moon: '<path d="M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z"/>',
  pause: '<path stroke-width="2" d="M8 6v12M16 6v12"/>',
  play: '<path fill="currentColor" d="m7 5 11 7-11 7z"/>',
}
const svg = (k) =>
  '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round">' +
  icons[k] +
  '</svg>'
const arrow = svg('arrow'),
  diag = svg('diagonal')
const ext = 'target="_blank" rel="noopener noreferrer"'
const num = (i) => ('0' + i).slice(-2)
const source = (p) => git + '/' + p.repo + (p.folder ? '/tree/main/' + p.folder : '')
const pathFor = (p) => 'work/' + p.id + '/index.html'
const asset = (p, n = 1) => 'assets/projects/' + p.id + '/' + n + '.jpg'
const image = (p, n = 1, alt = p.alt, load = 'lazy') =>
  `<img loading="${load}" draggable="false" src="${asset(p, n)}" alt="${alt}" decoding="async">`
const social = `<div class="social">
  <a href="${git}" ${ext} aria-label="GitHub @${me.github}" title="GitHub @${me.github}">${svg('github')}</a>
  <a href="mailto:${me.email}" title="${me.email}" aria-label="Email ${me.name}">${svg('mail')}</a></div>`
const status = `<div class="status mono"><div><i></i>${me.availability}</div><div>${svg('clock')}${me.location} <time data-clock></time> ${me.timezone}</div></div>`
const links = [
  ['About', 'index.html#about'],
  ['What I do', 'index.html#services'],
  ['Work', 'index.html#work'],
  ['Lab', 'index.html#lab'],
  ['Get in touch', 'contact/index.html'],
]
const navLink = ([t, h]) => `<a href="${h}">${t}</a>`
function header(page) {
  return `<a href="#main" class="skip">Skip to content</a>
 <header><div class="bar wrap">
  <a class="brand" href="index.html" ${page === 'home' ? 'aria-current="page"' : ''}>${me.name}</a>
  <nav aria-label="Main navigation">${links
    .filter(([t]) => t !== 'Lab')
    .map(navLink)
    .join('')}</nav>
  <button type="button" aria-controls="mobile-nav" aria-expanded="false" class="menu-switch"><span>Menu</span><i></i></button>
 </div>
 <div id="mobile-nav" hidden><nav aria-label="Mobile navigation">${links.map(navLink).join('')}</nav><div>${status}${social}</div></div>
 </header>`
}
const cta = `<section class="cta wrap"><div><h2 class="big reveal">Let’s talk<span>.</span></h2>
 <p>What are you building? Send a brief, a link or just the idea you keep coming back to.</p>
 <a class="primary" href="contact/index.html">Start a project ${arrow}</a></div></section>`
const footer = `<footer><div class="foot-main wrap">${status}
 <nav aria-label="Footer navigation">${[
   ['Work', 'index.html#work'],
   ['Services', 'index.html#services'],
   ['Lab', 'index.html#lab'],
   ['About', 'index.html#about'],
   ['Contact', 'contact/index.html'],
 ]
   .map(navLink)
   .join('')}</nav>
 <div class="networks"><div class="mono">Find me on</div>${social}</div></div>
 <div class="credits wrap mono"><span>© 2026 ${me.name}</span><a href="privacy/index.html">Privacy</a><span>Designed and built by ${me.name}</span></div>
 <div class="seaside"><canvas width="320" height="144" aria-label="Pixel art of a coastal road with a corner shop, overhead wires and the sea beyond" role="img"></canvas>
 <div class="drive"><button data-drive="-1" aria-label="Reverse blue car">←</button>Blue car<button data-drive="1" aria-label="Drive blue car">→</button><button id="rain" aria-pressed="false">Rain</button></div>
 <button class="sky-switch" aria-label="Switch to night">${svg('moon')}${svg('sun')}</button>
 <button class="pause" aria-label="Pause animation">${svg('pause')}${svg('play')}</button></div></footer>`
function faq(items) {
  return `<div class="questions">${items.map(([q, a]) => `<details><summary><span>${q}</span><small></small><i></i></summary><div class="answer"><p>${a}</p></div></details>`).join('')}</div>`
}
function grid() {
  return `<div class="cross-grid" aria-hidden="true"><b></b><b></b><b></b>
 ${[35.9, 78.7].map((y) => `<div style="top:${y}%"><i></i><i></i><i></i><i></i></div>`).join('')}</div>`
}
function hero() {
  return `<section class="hero" aria-label="Introduction">${grid()}
  <h1>${me.title.replace(' & ', '<br>&amp; ')}.</h1>
  <div class="prints">${['arcos', 'converza', 'royal', 'altavia', 'vaity']
    .map(id => work.find(p => p.id === id))
    .map(
      (p) =>
        `<a href="${pathFor(p)}" aria-label="View ${p.name}" data-title="${p.name}">${image(p, 1, '', 'eager')}</a>`,
    )
    .join('')}</div>
  <div class="dot-field"></div><canvas class="cloth" aria-hidden="true"></canvas>
  <div class="clock">${me.location}. <time data-clock></time></div>
 </section>`
}
function sectionTitle(name, copy) {
  return `<div class="section-heading"><h2 class="big reveal">${name}</h2><p>${copy}</p></div>`
}
function gallery() {
  return `<section id="work" class="wrap">
 ${sectionTitle('Work', me.work)}
 <div class="work-bar">
   <div class="modes" role="group" aria-label="Work layout">
    <button aria-label="Carousel" aria-pressed="true" data-view="carousel">${svg('carousel')}<span>Carousel</span></button>
    <button aria-label="List" aria-pressed="false" data-view="list">${svg('list')}<span>List</span></button>
   </div>
   <div class="paging"><span class="counter"><span>01</span><i><b></b></i>${num(work.length)}</span>
    <button class="rotation" aria-label="Pause carousel">${svg('pause')}${svg('play')}</button>
    <button aria-label="Previous project" data-step="-1">${arrow}</button><button aria-label="Next project" data-step="1">${arrow}</button>
   </div>
 </div>
 <div id="carousel" role="region" aria-roledescription="carousel" aria-label="Featured work">
  <div class="stage">
   <h3><a class="current-title" href="${pathFor(work[0])}">${work[0].name}</a></h3>
   <div class="ribbon" aria-hidden="true">${work.map((p, i) => `<img src="${asset(p)}" alt="" draggable="false" data-orientation="${p.portrait ? 'portrait' : 'landscape'}" data-film="${p.video ? 'assets/projects/'+p.id+'/video.mp4' : ''}" data-name="${p.name}" data-href="${pathFor(p)}" data-type="${p.type}" data-year="${p.year}" data-desc="${p.desc}" data-role="${p.role}" style="--offset:${i > work.length / 2 ? i - work.length : i}">`).join('')}</div>
   <canvas class="arc" aria-hidden="true"></canvas>
   <a class="current-cover" tabindex="-1" aria-label="View ${work[0].name}" href="${pathFor(work[0])}"></a>
   <button aria-label="Previous slide" tabindex="-1" class="side left" data-step="-1"></button><button aria-label="Next slide" tabindex="-1" class="side right" data-step="1"></button>
  </div>
  <div class="caption" aria-live="polite" aria-atomic="true">
    <div><span class="sr active-name">${work[0].name}</span><span class="kind">${work[0].type}</span><p>${work[0].desc}</p></div>
    <div class="work-credit"><span>${work[0].year}</span><small>${work[0].role}</small></div>
  </div>
 </div>
 <div id="list" hidden>${work
   .map(
     (p) => `<a class="project-row" href="${pathFor(p)}">
 <h3>${p.name}</h3><div class="postcard">${image(p)}${image(p, 2, '')}${image(p, 3, '')}${diag}</div>
 <div class="row-meta"><small>${p.type}, ${p.year}</small><p>${p.desc}</p></div></a>`,
   )
   .join('')}</div>
 </section>`
}
function serviceRows() {
  return `<section id="services" aria-label="What I do" class="wrap">
 ${services
   .map(
     (
       s,
       i,
     ) => `<details><summary><small>(${num(i + 1)})</small><span>${s.title}</span><small></small></summary>
  <div class="service-body">
   <div><p>${s.details}</p><a class="text-link mono" href="contact/index.html?service=${i}">Get more details ${diag}</a></div>
   <ul class="mono">${s.tags.map((t) => `<li>${t}</li>`).join('')}</ul>
   ${image(projects.find((p) => p.id === s.cover))}
  </div></details>`,
   )
   .join('')}</section>`
}
function card(p, label = '') {
  return `<a class="lab-card" href="${pathFor(p)}"><div>${image(p, 1, p.alt, label ? 'lazy' : 'eager')}</div><small class="mono">${label ? label + ' · ' : ''}${p.type}</small><h3>${p.name}</h3><p>${p.desc}</p></a>`
}
const skills = [...new Set(work.flatMap(p=>p.tools?.split(', ') ?? []))].join(' · ')
const resume = `<section class="wrap resume">
<h1 class="big">${me.name}</h1><p>${me.title} · ${me.location}</p>
<a href="mailto:${me.email}">${me.email}</a> · <a href="${git}">GitHub</a>
<h2>Skills</h2><p>${skills}</p><h2>Selected projects</h2>
${work.map(p=>`<article><h3><a href="${pathFor(p)}">${p.name} ↗</a> · ${p.year}</h3><p>${p.contribution}</p></article>`).join('')}
<button class="primary" id="print">Print or save PDF</button></section>`
const home = `${hero()}<section class="wrap reel"><h2 class="big">Showreel</h2><p class="mono">00:20 / Dame in Motion · PrismFlow</p><video controls playsinline muted preload="none" poster="assets/projects/prismflow/1.jpg" aria-label="Silent motion montage of Dame in Motion and PrismFlow" src="assets/reel.mp4"></video></section>${gallery()}${serviceRows()}
 <section id="lab" class="wrap">${sectionTitle('Lab', me.lab)}<div class="labs">${lab.map((p) => card(p)).join('')}</div></section>
 <section id="about" class="wrap"><h2 class="big">About</h2>
 <div><p class="lead">${me.introduction}</p><h3>Skills</h3><p>${skills}</p><a class="text-link" href="resume/index.html">View résumé ↗</a>${me.bio.map((p) => `<p>${p}</p>`).join('')}</div></section>
 <section class="wrap faq"><h2 class="big">Before we start</h2>${faq(questions)}</section>${cta}`
function select(id, label, options) {
  return `<span class="pick"><button type="button" aria-label="${label}" aria-expanded="false" aria-controls="${id}-menu"><span>${options[0]}</span>${svg('down')}</button>
 <span class="options" id="${id}-menu" hidden>${options.map((t) => `<button type="button">${t}</button>`).join('')}</span></span>`
}
const contact = `<section class="contact wrap">
 <div class="contact-heading"><h1 class="display">Let’s talk.</h1><p>Fill in the underlined words. Add a link or a rough timeline if you have one.</p></div>
 <form data-email="${me.email}">
 <div class="sentence">Hi, I’m <input type="text" autocomplete="name" name="sender" placeholder="your name" aria-label="Your name" required pattern=".*\\S.*" maxlength="90">. I’d like to talk about ${select('type', 'Type of inquiry', ['a project', 'a full-time role', 'a contract role', 'a freelance project', 'a collaboration', 'something else'])} involving ${select('service', 'Service', ['a new website', 'motion editing', 'interactive 3D', 'a redesign', 'a product film', 'something I’ll explain'])}. You can reach me at <input type="email" autocomplete="email" name="email" placeholder="your email" aria-label="Your email" required maxlength="180">.</div>
 <label class="mono" for="details">Project details <span>Optional</span></label><textarea name="message" id="details" placeholder="A brief, a deadline, a budget or a link." rows="2" maxlength="1200"></textarea>
 <div class="send-row"><button type="submit" class="primary">Send it ${svg('plane')}</button><span>Sent via Resend.</span><button type="button" class="copy">Copy message</button></div>
 <div class="result" role="status"></div></form>
 <div class="direct"><span class="mono">Or write directly</span><a href="mailto:${me.email}">${me.email}</a><p>Based in ${me.location}, ${me.timezone} (UTC+5:30). Open to full-time, contract and freelance roles.</p></div>
 </section>`
const privacy = `<section class="privacy wrap"><h1 class="display">Privacy.</h1><div><h2>Browsing</h2><p>This portfolio uses no advertising cookies or analytics. Fonts, project images and videos are served with the site. Your browser may cache these files. The hosting provider may keep standard request logs.</p>
 <h2>Contact</h2><p>Submitting sends your name, email and message through Resend to my inbox. The copy button puts the message on your clipboard.</p>
 <h2>External links</h2><p>GitHub and the linked project sites have their own privacy policies. You can reach me at <a href="mailto:${me.email}">${me.email}</a> with questions.</p></div></section>`

function caseStudy(p, i) {
  const visit = p.video ? '#film' : p.site
  const title = (small, name) =>
    `<div class="subhead"><small class="mono">${small}</small><h2>${name}</h2></div>`
  const meta = [
    ['Year', p.year],
    ['Role', p.role],
    p.portrait ? ['Frame', '1080 × 1920'] : ['Tools', p.tools],
    ['Format', p.type],
  ]
  const answers = [
    [
      p.video ? 'Where can I watch the full edit?' : 'Where can I try the project?',
      p.video
        ? 'The video player above includes sound, playback controls and fullscreen viewing.'
        : 'Use the Visit live site link above to open the project in a separate tab.',
    ],
    p.portrait
      ? ['Where can I see the fragrance website?', 'Explore the <a href="work/vaity/index.html">VAITY / DAME website case study</a> or watch the <a href="work/campaign/index.html">widescreen film</a>.']
      : ['Which tools did you use?', p.tools + '. ' + p.contribution],
  ]
  if (p.repo) answers.push([
    'Can I see the source?',
    `Yes. Open <a href="${source(p)}" ${ext}>the project on GitHub</a> to explore the files.`,
  ])
  return `<article class="case wrap">
 <div class="case-top mono"><a class="text-link" href="index.html#${p.lab ? 'lab' : 'work'}">${arrow} All work</a><span>${p.type} / ${p.year}</span></div>
 <h1 class="display">${p.name}</h1>
 <div class="case-cover">${image(p, 1, p.alt, 'eager')}</div>
 <div class="case-intro"><div><p>${p.desc}</p><div class="actions"><a class="primary" href="${visit}" ${p.video ? '' : ext}>${p.video ? 'Watch film' : 'Visit live site'} ${p.video ? svg('play') : diag}</a>
 ${p.repo ? `<a class="text-link mono" href="${source(p)}" ${ext}>GitHub ${diag}</a>` : ''}
 ${['vaity','campaign'].includes(p.id) ? `<a class="text-link mono" href="work/dame-vertical/index.html#film">9:16 film ${svg('play')}</a>` : ''}</div></div>
 <dl class="mono">${meta.map(([key, value]) => `<div><dt>${key}</dt><dd>${value}</dd></div>`).join('')}</dl></div>
 ${p.id === 'vaity' ? `<details class="model-viewer" data-script="../../bottle.js" data-model="../../assets/dame.glb">
 <summary>Explore the bottle in 3D</summary>
 <p role="status">Drag the bottle or use the left and right arrow keys to rotate it.</p>
 </details>` : ''}
 <section class="overview">${title('Overview', 'The brief')}<p>${p.brief}</p><div><small class="mono">My role</small><p>${p.contribution}</p></div></section>
 ${
   p.decisions
     ? `<section class="decisions"><div><h2 class="reveal">Key decisions</h2><p><span class="mono">Craft & decisions</span>How the layout, typography and interactions came together.</p></div>
 ${p.decisions.map(([t, q, d], j) => `<div class="decision"><div><small class="mono">Decision ${num(j + 1)}</small><h3>${t}</h3><strong>${q}</strong><p>${d}</p></div>${image(p, j + 2, t)}</div>`).join('')}</section>`
     : ''
 }
 ${
   p.portrait
     ? `<section class="screens" id="film">${title('9:16 · 30 fps', 'Watch the film')}
 <div class="portrait-cut">
 ${image(p, 2, 'Close-up of the white VAITY wordmark on blue glass')}
 <video src="assets/projects/${p.id}/video.mp4" poster="${asset(p, 'poster')}" aria-label="${p.name} full film" preload="none" playsinline controls></video>
 ${image(p, 3, 'Silver cap lifting above the atomizer')}
 </div></section>`
     : p.video || p.phone || !p.decisions
     ? `<section class="screens" id="film">${title('In detail', 'Screens & motion')}
 ${p.video ? `<video src="assets/projects/${p.id}/video.mp4" poster="${asset(p, 1)}" aria-label="${p.name} full film" preload="none" playsinline controls></video>` : ''}
 ${!p.decisions && !p.phone ? `<div class="extra">${image(p, 2, p.name + ' detail')}${image(p, 3, p.name + ' alternate view')}</div>` : ''}
 ${p.phone ? `<div class="phone"><div><small class="mono">Mobile</small><p>Phone layout</p></div>${image(p, 'phone', p.name + ' on a phone')}${p.id === 'dermavision' ? '<img src="assets/projects/dermavision/camera.png" alt="Camera interface" loading="lazy">' : ''}</div>` : ''}</section>`
     : ''
 }
 <section class="outcome">${title('Outcome', 'Outcome')}<p>${p.outcome}</p></section>
 <section class="project-faq">${title('Questions', 'Project FAQ')}${faq(answers)}</section>
 <section class="more"><div><h2>More work</h2><a class="mono text-link" href="index.html#work">View all work ${arrow}</a></div><div>${i ? card(projects[i - 1], 'Previous') : '<div></div>'}${i < projects.length - 1 ? card(projects[i + 1], 'Next') : ''}</div></section>
 </article>${cta}`
}
function render(page, title, body, description = me.introduction) {
  const folder = page === 'home' ? '' : page + '/'
  const prefix = '../'.repeat(folder.split('/').length - 1)
  // Relative paths also let the unzipped site run directly from disk.
  const html = `<!doctype html>
<html lang="en"><head>
 <meta charset="UTF-8">
 <style>@view-transition { navigation: auto }</style>
 <meta name="viewport" content="width=device-width, initial-scale=1">
 <title>${title}</title><meta name="description" content="${description}">
 <meta name="theme-color" content="#ffffff">
 <link rel="canonical" href="https://aakash-dutta-portfolio.vercel.app/${folder}">
 <meta property="og:title" content="${title}"><meta property="og:description" content="${description}">
 <meta property="og:type" content="website"><meta property="og:image" content="https://aakash-dutta-portfolio.vercel.app/assets/projects/${page.startsWith("work/") ? page.slice(5) : "vaity"}/1.jpg">
 <meta property="og:url" content="https://aakash-dutta-portfolio.vercel.app/${folder}">
 <link rel="icon" href="assets/favicon.svg">
 <link rel="preload" as="font" crossorigin href="assets/fonts/bricolage-400.woff2" type="font/woff2">
 <link rel="stylesheet" href="style.css">
 <script defer src="coast.js"></script><script defer src="site.js"></script>${page === 'home' ? '<script defer src="assets/vendor/gsap.min.js"></script><script defer src="lenis.js"></script><script defer src="motion.js"></script>' : ''}
 </head>
 <body data-page="${page}" data-timezone="${me.zone}">
 ${header(page)}
 <main id="main">${body}</main>${footer}
 <div aria-hidden="true" class="pointer-tip"></div>
 </body></html>`.replace(/(href|src|poster)="(?!https?:|#|mailto:)/g, '$1="' + prefix)
  mkdirSync('dist/' + folder, { recursive: true })
  writeFileSync('dist/' + folder + 'index.html', html.replace(/<img ([^>]*?)src="([^"]+)\.jpg"/g, '<img $1src="$2.jpg" srcset="$2.480.webp 480w, $2.960.webp 960w, $2.jpg 1600w" sizes="(max-width: 600px) 94vw, 70vw"'))
}
export function build() {
  render('home', me.name + ' | ' + me.title, home)
  render('resume', me.name+' | Résumé', resume)
  render('contact', 'Get in touch | ' + me.name, contact)
  render('privacy', 'Privacy | ' + me.name, privacy)
  projects.forEach((p, i) => render('work/' + p.id, p.name + ' | ' + me.name, caseStudy(p, i), p.desc))
  for (const f of ['assets', 'coast.js', 'site.js', 'motion.js', 'style.css'])
    cpSync(f, 'dist/' + f, { recursive: true })
  cpSync("node_modules/lenis/dist/lenis.min.js","dist/lenis.js")
  buildSync({entryPoints:["bottle.js"],bundle:true,minify:true,outfile:"dist/bottle.js"})
  console.log('Built ' + (4 + projects.length) + ' pages in dist')
}
build()
