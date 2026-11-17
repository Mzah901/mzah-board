import type { EngineInterface, Register } from 'claude-code'

// Corkboard backdrop for the desktop app, drawn as one SVG behind the chat.
// Layout is a 2000x1250 canvas; the chat column sits over x 600-1400.

const W = 2000
const H = 1250
const HAND = "Noteworthy, 'Bradley Hand', 'Marker Felt', cursive"
const INK = '#2b3a67'
const RED = '#c0392b'

// deterministic jitter so the board looks the same on every redraw
let seed = 7
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)

const g = (x: number, y: number, rot: number, body: string) =>
  `<g transform="translate(${x} ${y}) rotate(${rot})">${body}</g>`
const t = (x: number, y: number, s: string, size = 22, fill = INK, extra = '') =>
  `<text x="${x}" y="${y}" font-family="${HAND}" font-size="${size}" fill="${fill}" ${extra}>${s}</text>`
const pin = (x: number, y: number, c: string) =>
  `<circle cx="${x + 1.5}" cy="${y + 2.5}" r="9" fill="rgba(0,0,0,.25)"/><circle cx="${x}" cy="${y}" r="9" fill="${c}"/><circle cx="${x - 3}" cy="${y - 3}" r="3" fill="rgba(255,255,255,.7)"/>`
const tape = (x: number, y: number, w: number, rot: number, c = 'rgba(240,220,170,.75)') =>
  g(x, y, rot, `<rect x="${-w / 2}" y="-11" width="${w}" height="22" fill="${c}"/>`)
const card = (w: number, h: number, fill = '#fbf8f0') =>
  `<rect x="4" y="6" width="${w}" height="${h}" fill="rgba(0,0,0,.22)" filter="url(#soft)"/><rect width="${w}" height="${h}" fill="${fill}"/>`
const lines = (w: number, h: number, from: number, step: number, c = '#b9c7e6') => {
  let s = ''
  for (let y = from; y < h; y += step) s += `<line x1="12" y1="${y}" x2="${w - 12}" y2="${y}" stroke="${c}" stroke-width="1"/>`
  return s
}

function gridPaper() {
  let grid = ''
  for (let i = 0; i <= 480; i += 16) grid += `<line x1="${i}" y1="0" x2="${i}" y2="410" stroke="#c9d6ee" stroke-width="1"/>`
  for (let j = 0; j <= 410; j += 16) grid += `<line x1="0" y1="${j}" x2="480" y2="${j}" stroke="#c9d6ee" stroke-width="1"/>`
  const box = (x: number, y: number, w: number, s: string) =>
    `<rect x="${x}" y="${y}" width="${w}" height="30" fill="none" stroke="#555" stroke-width="1.6"/>${t(x + 8, y + 21, s, 17, '#444')}`
  const tree =
    box(190, 100, 70, 'UU') +
    `<path d="M225 130 V150 M120 150 H330 M120 150 V165 M330 150 V165" stroke="#555" stroke-width="1.4" fill="none"/>` +
    box(80, 165, 80, 'BAB I') + box(290, 165, 80, 'BAB II') +
    `<path d="M330 195 V212 M270 212 H390 M270 212 V225 M390 212 V225" stroke="#555" stroke-width="1.4" fill="none"/>` +
    box(222, 225, 96, 'Bagian 1') + box(345, 225, 96, 'Bagian 2') +
    `<path d="M270 255 V275" stroke="#555" stroke-width="1.4"/>` +
    box(225, 275, 90, 'Pasal 5') +
    `<path d="M120 195 V275" stroke="#555" stroke-width="1.4" stroke-dasharray="4 4"/>` +
    box(75, 275, 90, 'Pasal 1')
  return card(480, 410, '#f7f9fd') + grid +
    t(40, 60, 'rancangan no. 1', 26, '#555') + tree +
    t(300, 124, 'Lampiran II', 16, '#666') +
    `<path d="M60 345 H420" stroke="#555" stroke-width="1.4" marker-start="url(#arr)" marker-end="url(#arr)"/>` +
    t(175, 336, 'UU 12/2011', 18, '#666') +
    t(90, 385, 'baca, cek, kutip.', 22, '#666', 'letter-spacing="2"')
}

function polaroid() {
  let stars = ''
  for (let i = 0; i < 18; i++) stars += `<circle cx="${12 + rnd() * 136}" cy="${12 + rnd() * 80}" r="${rnd() * 1.4 + .4}" fill="#fff" opacity=".8"/>`
  const hall = `<path d="M30 140 L80 112 L130 140 Z" fill="#0d1838"/><rect x="34" y="140" width="92" height="22" fill="#0d1838"/>` +
    [42, 58, 74, 90, 106].map(x => `<rect x="${x}" y="142" width="5" height="20" fill="#e9c46a" opacity=".55"/>`).join('')
  return card(170, 200) + `<rect x="10" y="10" width="150" height="155" fill="#1d2b5c"/>` + stars +
    `<circle cx="120" cy="40" r="16" fill="#f6f1d3"/><circle cx="128" cy="35" r="14" fill="#1d2b5c"/>` + hall +
    t(16, 190, 'campus, by night', 17)
}

function pyramid() {
  const tiers: [string, string][] = [
    ['UUD 1945', '#e9c46a'], ['TAP MPR', '#f4a261'], ['UU / Perppu', '#e76f51'],
    ['PP', '#d17a94'], ['Perpres', '#8d7bc4'], ['Perda Prov', '#5fa8a0'], ['Perda Kab/Kota', '#7fb069'],
  ]
  let s = ''
  tiers.forEach(([name, c], i) => {
    const top = 42 + i * 26, half = 34 + i * 16
    s += `<path d="M${150 - half} ${top + 24} L${150 - half + 8} ${top} L${150 + half - 8} ${top} L${150 + half} ${top + 24} Z" fill="${c}"/>`
    s += `<text x="150" y="${top + 17}" text-anchor="middle" font-family="${HAND}" font-size="13" fill="#1b1b2f">${name}</text>`
  })
  let dots = ''
  for (let i = 0; i < 30; i++) dots += `<circle cx="${rnd() * 300}" cy="${rnd() * 215}" r=".9" fill="#fff" opacity=".35"/>`
  return card(300, 248, '#1b2752') + dots + s +
    t(18, 30, 'lex superior', 18, '#f6f1d3') + t(196, 30, 'derogat…', 16, '#f6f1d3', 'opacity=".7"') +
    t(78, 238, 'Pasal 7 UU 12/2011', 14, '#f6f1d3', 'opacity=".75"')
}

function checklist(today: string) {
  const row = (y: number, done: boolean, s: string) =>
    `<rect x="16" y="${y - 14}" width="15" height="15" fill="none" stroke="${INK}" stroke-width="1.6"/>` +
    (done ? `<path d="M18 ${y - 7} l5 6 l9 -14" stroke="${RED}" stroke-width="2.4" fill="none"/>` : '') + t(42, y, s, 19)
  return card(220, 150) + lines(220, 150, 50, 24) +
    `<line x1="12" y1="40" x2="208" y2="40" stroke="${RED}" stroke-width="1.5"/>` +
    t(16, 32, 'my day', 24) + t(150, 32, today, 13, '#888') +
    row(68, true, 'baca Pasalnya') + row(92, true, 'cek status') + row(116, false, 'isi tracker')
}

function fern() {
  let s = `<path d="M0 0 Q120 -40 240 -70" stroke="#4f7a3a" stroke-width="3" fill="none"/>`
  for (let i = 1; i < 14; i++) {
    const x = i * 17, y = -i * 5 + (i * i) * 0.05
    s += `<ellipse cx="${x}" cy="${y - 14}" rx="5" ry="16" fill="#5b8c3e" transform="rotate(${-25} ${x} ${y - 14})"/>`
    s += `<ellipse cx="${x + 4}" cy="${y + 12}" rx="5" ry="15" fill="#4a7a33" transform="rotate(${35} ${x + 4} ${y + 12})"/>`
  }
  return s
}

function floppy() {
  return `<rect x="5" y="7" width="240" height="250" rx="10" fill="rgba(0,0,0,.3)" filter="url(#soft)"/>` +
    `<rect width="240" height="250" rx="10" fill="#2a2a30"/>` +
    `<rect x="55" y="0" width="120" height="78" fill="#c8c8cc"/><rect x="128" y="10" width="26" height="56" fill="#2a2a30"/>` +
    `<rect x="22" y="120" width="196" height="118" fill="#f5f2e8"/><line x1="22" y1="140" x2="218" y2="140" stroke="${RED}" stroke-width="2"/>` +
    t(36, 180, 'tracker', 32, '#333', 'letter-spacing="2"') + t(36, 214, 'kewajiban · v3.0', 18, '#555')
}

function stamp(w: number, h: number, bg: string, art: string, label = '') {
  let edge = ''
  for (let x = 0; x <= w; x += 12) edge += `<circle cx="${x}" cy="0" r="4"/><circle cx="${x}" cy="${h}" r="4"/>`
  for (let y = 0; y <= h; y += 12) edge += `<circle cx="0" cy="${y}" r="4"/><circle cx="${w}" cy="${y}" r="4"/>`
  return `<rect x="3" y="5" width="${w}" height="${h}" fill="rgba(0,0,0,.25)" filter="url(#soft)"/>` +
    `<mask id="m${w}${h}${bg.slice(1)}"><rect x="-5" y="-5" width="${w + 10}" height="${h + 10}" fill="#fff"/><g fill="#000">${edge}</g></mask>` +
    `<g mask="url(#m${w}${h}${bg.slice(1)})"><rect width="${w}" height="${h}" fill="#f7f1e3"/><rect x="9" y="9" width="${w - 18}" height="${h - 18}" fill="${bg}"/>${art}</g>` +
    (label ? `<text x="${w - 14}" y="${h - 14}" text-anchor="end" font-family="${HAND}" font-size="13" fill="#222">${label}</text>` : '')
}

const scales = (cx: number, cy: number, c: string) =>
  `<g stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round"><path d="M${cx} ${cy - 30} V${cy + 30} M${cx - 18} ${cy + 30} H${cx + 18} M${cx - 32} ${cy - 20} H${cx + 32}"/>` +
  `<path d="M${cx - 32} ${cy - 20} L${cx - 44} ${cy + 6} M${cx - 32} ${cy - 20} L${cx - 20} ${cy + 6} M${cx + 32} ${cy - 20} L${cx + 20} ${cy + 6} M${cx + 32} ${cy - 20} L${cx + 44} ${cy + 6}"/></g>` +
  `<path d="M${cx - 46} ${cy + 6} Q${cx - 32} ${cy + 22} ${cx - 18} ${cy + 6} Z M${cx + 18} ${cy + 6} Q${cx + 32} ${cy + 22} ${cx + 46} ${cy + 6} Z" fill="${c}"/>`
const gavel = (cx: number, cy: number, c: string) =>
  `<g transform="rotate(-35 ${cx} ${cy})" fill="${c}"><rect x="${cx - 26}" y="${cy - 30}" width="52" height="24" rx="5"/><rect x="${cx - 4}" y="${cy - 8}" width="8" height="48" rx="3"/></g><rect x="${cx - 30}" y="${cy + 34}" width="60" height="9" rx="3" fill="${c}"/>`
const owl = (cx: number, cy: number) =>
  `<ellipse cx="${cx}" cy="${cy + 6}" rx="30" ry="34" fill="#3b2f2a"/><circle cx="${cx - 12}" cy="${cy - 2}" r="11" fill="#f6e7a1"/><circle cx="${cx + 12}" cy="${cy - 2}" r="11" fill="#f6e7a1"/>` +
  `<circle cx="${cx - 12}" cy="${cy - 2}" r="5" fill="#222"/><circle cx="${cx + 12}" cy="${cy - 2}" r="5" fill="#222"/><path d="M${cx - 5} ${cy + 10} L${cx} ${cy + 18} L${cx + 5} ${cy + 10} Z" fill="#e9a23b"/>` +
  `<path d="M${cx - 20} ${cy - 36} l6 12 l8 -10 l6 10 l6 -10 l8 10 l6 -12" fill="#222"/>`
const coin = (cx: number, cy: number) =>
  `<circle cx="${cx}" cy="${cy}" r="32" fill="#f2b33d"/><circle cx="${cx}" cy="${cy}" r="25" fill="none" stroke="#c98a1b" stroke-width="3"/>` +
  `<text x="${cx}" y="${cy + 12}" text-anchor="middle" font-family="Helvetica" font-weight="bold" font-size="34" fill="#8a5a00">₿</text>`
const leaf = (cx: number, cy: number) =>
  `<path d="M${cx - 28} ${cy + 26} Q${cx - 30} ${cy - 30} ${cx + 30} ${cy - 30} Q${cx + 30} ${cy + 26} ${cx - 28} ${cy + 26} Z" fill="#9bc46b"/><path d="M${cx - 28} ${cy + 26} L${cx + 22} ${cy - 22}" stroke="#4a7a33" stroke-width="3"/>` +
  `<text x="${cx}" y="${cy + 48}" text-anchor="middle" font-family="${HAND}" font-size="14" fill="#f6f1d3">SRI · Perda</text>`

function todayCard(day: string, date: string) {
  return card(200, 150) + lines(200, 150, 62, 26) +
    `<line x1="12" y1="46" x2="188" y2="46" stroke="${RED}" stroke-width="1.5"/>` +
    t(16, 36, day, 26) + t(110, 36, date, 18, '#888') +
    t(16, 82, 'max 3 must-dos.', 19) + t(16, 108, '7 hari? kerjakan', 19) + t(16, 134, 'atau coret.', 19)
}

function sectionPoster() {
  const rays = Array.from({ length: 12 }, (_, i) => {
    const a = (i * 30 * Math.PI) / 180
    return `<path d="M${135 + Math.cos(a) * 46} ${118 + Math.sin(a) * 46} L${135 + Math.cos(a + .14) * 92} ${118 + Math.sin(a + .14) * 92} L${135 + Math.cos(a - .14) * 92} ${118 + Math.sin(a - .14) * 92} Z" fill="#ec7a5c"/>`
  }).join('')
  let dots = ''
  for (let i = 0; i < 26; i++) dots += `<circle cx="${rnd() * 270}" cy="${rnd() * 250}" r="${rnd() + .5}" fill="#fff" opacity=".4"/>`
  return card(270, 250, '#1f2d5c') + dots + rays +
    `<circle cx="135" cy="118" r="52" fill="#ec7a5c"/>` +
    `<path d="M112 108 q8 7 16 0 M144 108 q8 7 16 0" stroke="#3b1f1a" stroke-width="3" fill="none"/><path d="M126 132 q9 6 18 0" stroke="#3b1f1a" stroke-width="3" fill="none"/>` +
    `<text x="135" y="104" text-anchor="middle" font-family="Georgia" font-size="22" fill="#3b1f1a" opacity=".35">§</text>` +
    `<rect x="70" y="190" width="150" height="46" fill="#f7f1e3" transform="rotate(-6 145 213)"/>` +
    `<g transform="rotate(-6 145 213)">${t(82, 210, 'pasal mana', 18)}${t(92, 230, 'yang berlaku?', 18)}</g>`
}

function candleStrip() {
  const w = 200, h = 750
  let holes = '', candles = ''
  for (let y = 16; y < h; y += 22) holes += `<circle cx="16" cy="${y}" r="4.5" fill="#2b3a67"/>`
  let price = 0.5
  for (let i = 0; i < 30; i++) {
    const y = 40 + i * 23.5
    const open = price, close = Math.min(.9, Math.max(.1, price + (rnd() - .47) * .34))
    const lo = Math.min(open, close) - rnd() * .06, hi = Math.max(open, close) + rnd() * .06
    const X = (v: number) => 40 + v * 140
    const up = close >= open
    const c = up ? '#2e9e6a' : '#d0473b'
    candles += `<line x1="${X(lo)}" y1="${y}" x2="${X(hi)}" y2="${y}" stroke="${c}" stroke-width="1.5"/>` +
      `<rect x="${X(Math.min(open, close))}" y="${y - 6}" width="${Math.max(3, Math.abs(close - open) * 140)}" height="12" fill="${c}" rx="1"/>`
    price = close
  }
  for (let y = 40; y < h; y += 23.5) candles = `<line x1="34" y1="${y + 11.75}" x2="${w - 10}" y2="${y + 11.75}" stroke="#d9ead9" stroke-width="1"/>` + candles
  return card(w, h, '#f7fbf5') + holes + candles +
    t(150, 30, 'IHSG', 15, '#666') + t(130, h - 12, 'no calls. I decide.', 13, '#888', 'text-anchor="middle"')
}

function ticket() {
  let perf = ''
  for (let y = 10; y < 100; y += 10) perf += `<circle cx="200" cy="${y}" r="2" fill="#f3d9cf"/>`
  return `<rect x="4" y="6" width="250" height="104" fill="rgba(0,0,0,.25)" filter="url(#soft)"/>` +
    `<path d="M0 0 H250 V40 a12 12 0 0 0 0 24 V104 H0 V64 a12 12 0 0 0 0 -24 Z" fill="#e8735a"/>` +
    `<rect x="16" y="12" width="170" height="80" fill="none" stroke="#f3d9cf" stroke-width="1.4"/>` + perf +
    t(26, 34, 'admit one', 15, '#fbe9e2') + t(26, 66, 'the exam', 34, '#fff') + t(26, 86, 'row k · seat 7', 14, '#fbe9e2') +
    `<text x="226" y="70" transform="rotate(-90 226 70)" font-family="${HAND}" font-size="15" fill="#fbe9e2">no. 01</text>`
}

function filmStrip() {
  const w = 640, frames = [
    ['#3f5fa8', scales(60, 50, '#f6f1d3')], ['#6b4fa0', gavel(60, 44, '#f6f1d3')],
    ['#2f8a86', `<text x="60" y="76" text-anchor="middle" font-family="Georgia" font-size="64" fill="#f6f1d3">§</text>`],
    ['#8a4f3a', `<path d="M24 40 L60 20 L96 40 Z M28 84 H92" fill="#f6f1d3" stroke="#f6f1d3" stroke-width="5"/>` + [34, 50, 66, 82].map(x => `<rect x="${x}" y="44" width="6" height="36" fill="#f6f1d3"/>`).join('')],
    ['#3f7f4a', `<g stroke="#f6f1d3" stroke-width="2">${[[30, 55, 30], [50, 40, 28], [70, 50, 34], [90, 30, 30]].map(([x, y, hh]) => `<line x1="${x}" y1="${y! - 10}" x2="${x}" y2="${y! + hh! + 8}"/><rect x="${x! - 6}" y="${y}" width="12" height="${hh}" fill="#f6f1d3"/>`).join('')}</g>`],
  ] as const
  let s = `<rect x="3" y="6" width="${w}" height="120" fill="rgba(0,0,0,.3)" filter="url(#soft)"/><rect width="${w}" height="120" fill="#1a1a1a"/>`
  for (let x = 8; x < w; x += 22) s += `<rect x="${x}" y="7" width="12" height="9" rx="2" fill="#e8e0cc"/><rect x="${x}" y="104" width="12" height="9" rx="2" fill="#e8e0cc"/>`
  frames.forEach(([c, art], i) => {
    s += `<g transform="translate(${14 + i * 126} 22)"><rect width="120" height="76" fill="${c}"/><g transform="scale(1 .76)">${art}</g></g>`
  })
  return s
}

function swatches() {
  const rows: [string, string][] = [['#cfe0f5', 'lex superior'], ['#9fc0e8', 'lex specialis'], ['#6b97d6', 'lex posterior'], ['#3c6cb8', 'putusan MK'], ['#1f3f7a', 'Lampiran II']]
  return card(120, 220) + rows.map(([c, s], i) => `<rect x="10" y="${12 + i * 41}" width="100" height="26" fill="${c}"/>${t(12, 50 + i * 41, s, 11, '#666')}`).join('')
}

function centerPaper() {
  let left = '', right = ''
  for (let y = 0; y <= H; y += 14) {
    left += `${600 + (rnd() - .5) * 10},${y} `
    right += `${1400 + (rnd() - .5) * 10},${H - y} `
  }
  return `<polygon points="${left}${right}" fill="#f2ead8"/><polygon points="${left}${right}" fill="url(#paper)" opacity=".6"/>`
}

function crumple(x: number, y: number) {
  return `<path d="M${x} ${y} l9 -7 l8 6 l7 -4 l3 9 l-6 7 l-9 2 l-8 -4 Z" fill="#d8b04a" stroke="#a8842a" stroke-width="1"/>`
}

function board(now: number) {
  seed = 7
  // Asia/Jakarta, UTC+7
  const d = new Date(now + 7 * 3600e3)
  const days = ['minggu', 'senin', 'selasa', 'rabu', 'kamis', "jum'at", 'sabtu']
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des']
  const day = days[d.getUTCDay()] ?? ''
  const date = `${d.getUTCDate()} ${months[d.getUTCMonth()] ?? ''}`

  const string = (pts: [number, number][]) =>
    `<polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="#b3261e" stroke-width="2" opacity=".85"/>`

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice">
<defs>
<filter id="soft"><feGaussianBlur stdDeviation="4"/></filter>
<filter id="cork"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 .35  0 0 0 0 .22  0 0 0 0 .1  0 0 0 .18 0"/></filter>
<pattern id="paper" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#efe5cf"/><circle cx="2" cy="3" r=".6" fill="#e2d5b8"/></pattern>
<marker id="arr" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10" fill="none" stroke="#555" stroke-width="1.5"/></marker>
</defs>
<rect width="${W}" height="${H}" fill="#a87547"/>
<rect width="${W}" height="${H}" filter="url(#cork)"/>
${centerPaper()}
${g(80, 90, -1.2, gridPaper())}
${g(335, 108, -9, `<path d="M0 0 H190 L220 30 L190 60 H0 Z" fill="#c99a62"/><circle cx="198" cy="30" r="6" fill="#f2ead8"/>` + t(18, 30, 'made by hand', 26, '#3b2a1a') + t(22, 52, 'with care', 15, '#5b4430'))}
${g(405, 400, 3, polaroid())}${tape(470, 404, 70, -8, 'rgba(190,170,240,.7)')}
${g(90, 575, -1.5, pyramid())}${tape(110, 585, 90, -35, 'rgba(240,160,180,.75)')}
${g(345, 810, -2, checklist(date))}
${g(70, 900, 0, fern())}
${g(120, 950, -2, floppy())}
${g(425, 990, 6, stamp(105, 120, '#f0c9c0', scales(52, 60, '#2b3a67'), '58'))}
${g(405, 1095, -4, card(190, 130) + lines(190, 130, 54, 24) + `<line x1="12" y1="34" x2="178" y2="34" stroke="${RED}" stroke-width="1.5"/>` + t(14, 26, 'note to self', 22) + t(14, 72, 'kutip Pasalnya,', 18) + t(14, 96, 'cek sudah diubah?', 18))}
${g(1440, 115, -3, todayCard(day, date))}${pin(1612, 120, '#e0b030')}
${g(1430, 385, -2.5, sectionPoster())}${tape(1560, 392, 100, 3, 'rgba(150,215,210,.75)')}
${g(1740, 90, 1, candleStrip())}
<path d="M1790 70 q-12 30 4 60 q14 22 22 -10 q6 -30 -10 -50" fill="none" stroke="#b8bcc4" stroke-width="5"/>
${g(1420, 735, -4, ticket())}
${g(1400, 860, -2, filmStrip())}
${g(1435, 1000, 1.5, swatches())}
${g(1690, 985, -1, stamp(105, 120, '#f0c9c0', scales(52, 60, '#3a5cb0'), '58'))}
${g(1805, 985, 2, stamp(105, 120, '#e3b23c', owl(52, 64), '58'))}
${g(1690, 1115, 1, stamp(105, 120, '#4f7fc4', coin(52, 58)))}
${g(1805, 1115, -1.5, stamp(105, 120, '#2f6b4a', leaf(52, 52)))}
${string([[566, 92], [375, 570], [540, 818]])}
${string([[1636, 722], [1800, 980]])}
${pin(566, 92, '#d33')}${pin(375, 570, '#e0b030')}${pin(540, 818, '#3a6fd8')}${pin(1636, 722, '#d33')}${pin(1800, 980, '#3a6fd8')}
${crumple(260, 805)}${crumple(120, 905)}${crumple(1690, 352)}${crumple(1480, 1170)}${crumple(1920, 880)}
</svg>`
}

const DEFS = `<defs>
<filter id="soft"><feGaussianBlur stdDeviation="4"/></filter>
<filter id="cork"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 .35  0 0 0 0 .22  0 0 0 0 .1  0 0 0 .18 0"/></filter>
<marker id="arr" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10" fill="none" stroke="#555" stroke-width="1.5"/></marker>
</defs>`

// Portrait version for the side pane, used while the app has no backdrop layer.
function boardTall(now: number) {
  seed = 7
  const d = new Date(now + 7 * 3600e3)
  const days = ['minggu', 'senin', 'selasa', 'rabu', 'kamis', "jum'at", 'sabtu']
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des']
  const day = days[d.getUTCDay()] ?? ''
  const date = `${d.getUTCDate()} ${months[d.getUTCMonth()] ?? ''}`
  const TW = 560, TH = 1720
  const string = (pts: [number, number][]) =>
    `<polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="#b3261e" stroke-width="2" opacity=".85"/>`
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${TW}" height="${TH}" viewBox="0 0 ${TW} ${TH}">${DEFS}
<rect width="${TW}" height="${TH}" fill="#a87547"/><rect width="${TW}" height="${TH}" filter="url(#cork)"/>
${g(30, 34, -2, todayCard(day, date))}${pin(200, 40, '#e0b030')}
${g(275, 60, 7, `<path d="M0 0 H190 L220 30 L190 60 H0 Z" fill="#c99a62"/><circle cx="198" cy="30" r="6" fill="#f2ead8"/>` + t(18, 30, 'made by hand', 26, '#3b2a1a') + t(22, 52, 'with care', 15, '#5b4430'))}
${g(40, 215, -1, gridPaper())}
${g(30, 670, -3, ticket())}${pin(270, 662, '#d33')}
${g(355, 650, 4, polaroid())}${tape(420, 654, 70, -8, 'rgba(190,170,240,.7)')}
${g(28, 900, -1.5, pyramid())}${tape(50, 910, 90, -35, 'rgba(240,160,180,.75)')}
${g(318, 925, 3, checklist(date))}
${g(270, 1110, -2, sectionPoster())}${tape(400, 1116, 100, 3, 'rgba(150,215,210,.75)')}
${g(25, 1180, -2.5, floppy())}
${g(14, 1450, -1.5, `<g transform="scale(.83)">${filmStrip()}</g>`)}
${g(28, 1580, -2, stamp(105, 120, '#f0c9c0', scales(52, 60, '#3a5cb0'), '58'))}
${g(150, 1585, 2, stamp(105, 120, '#e3b23c', owl(52, 64), '58'))}
${g(272, 1580, 1, stamp(105, 120, '#4f7fc4', coin(52, 58)))}
${g(394, 1586, -1.5, stamp(105, 120, '#2f6b4a', leaf(52, 52)))}
${string([[270, 662], [318, 905], [520, 930]])}
${pin(318, 905, '#e0b030')}${pin(520, 930, '#3a6fd8')}
${crumple(240, 1130)}${crumple(500, 1420)}${crumple(30, 1560)}
</svg>`
}

async function apply($: EngineInterface) {
  // shortcut: pane until the desktop app ships the backdrop layer; then the backdrop takes over
  void $.ui.open({ id: 'board', title: 'Board' })
  const r = await $.theme.set({ backdrop: { id: 'corkboard', glass: { blur: 6, tint: '#f4ecd9', opacity: 0.55 }, colorScheme: 'light' } })
  return r.isDrawn ? 'Corkboard on.' : 'Board opened in the side pane (this app has no backdrop layer yet).'
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const result = await next(e)
    await $.command.register({ name: 'board', description: 'Open the corkboard (side pane, or backdrop where the app supports it)' })
    await apply($)
    return result
  })

  // always shown: answering without next keeps the pane open on a person's close
  on('ui.close', { id: 'board' }, ($, e, next) => (e.origin.kind === 'person' ? { value: undefined } : next(e)))

  on('command.run', { command: 'board' }, async $ => ({ text: await apply($) }))

  on('ui.render', { component: 'Pane', requestId: 'board' }, async ($, e, next) => {
    if (e.surface === 'terminal') return next(e)
    const { Svg } = $.ui.resolve(e)
    return <Svg source={boardTall(await $.clock.now())} alt="Corkboard with law and trading notes" />
  })

  on('ui.render', { component: 'Backdrop' }, async ($, e, next) => {
    if (e.props.plugin !== 'mzah-board' || e.surface === 'terminal') return next(e)
    const { Box, Svg } = $.ui.resolve(e)
    return (
      <Box width="100%" height="100%">
        <Svg source={board(await $.clock.now())} alt="Corkboard with law and trading notes" />
      </Box>
    )
  })
}
