/**
 * Generates the placeholder project mockups in /public/projects.
 * Run with:  node scripts/generate-mockups.mjs
 *
 * These exist so the project grid looks finished before you have real
 * screenshots. To use a real screenshot instead, just drop an image at the
 * same path in /public/projects and update `image` in src/data/projects.js.
 */
import { writeFileSync, mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const OUT = resolve(dirname(fileURLToPath(import.meta.url)), '../public/projects')
mkdirSync(OUT, { recursive: true })

const W = 1200
const H = 800

/* ── tiny helpers ─────────────────────────────────────────────────────── */
const r = (x, y, w, h, fill, rx = 8, extra = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${extra}/>`
const t = (x, y, str, size, fill, weight = 600, anchor = 'start') =>
  `<text x="${x}" y="${y}" font-family="Sora, Inter, system-ui, sans-serif" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${str}</text>`
const c = (cx, cy, rad, fill) => `<circle cx="${cx}" cy="${cy}" r="${rad}" fill="${fill}"/>`
/** grey "text" bars — the universal shorthand for copy in a wireframe */
const bar = (x, y, w, h = 8, fill = '#cbd5e1', rx = 4) => r(x, y, w, h, fill, rx)

const SURFACE = '#ffffff'
const CARD = '#ffffff'
const CARD_2 = '#f8fafc'
const LINE = '#0f172a'
const MUTED = '#cbd5e1'
const TEXT = '#0f172a'
const DIM = '#64748b'

/** Browser chrome wrapper shared by every mockup. */
function frame({ url, accent, body }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Project mockup">
  <defs>
    <linearGradient id="acc" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${accent[0]}"/>
      <stop offset="1" stop-color="${accent[1]}"/>
    </linearGradient>
    <linearGradient id="glow" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${accent[0]}" stop-opacity="0.18"/>
      <stop offset="1" stop-color="${accent[1]}" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#ffffff"/>
      <stop offset="1" stop-color="#f6f8fc"/>
    </linearGradient>
  </defs>

  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <ellipse cx="${W * 0.72}" cy="-40" rx="440" ry="300" fill="url(#glow)"/>

  <!-- browser chrome -->
  <rect x="40" y="40" width="${W - 80}" height="${H - 80}" rx="18" fill="${SURFACE}" stroke="${LINE}" stroke-width="1.5"/>
  <path d="M40 58a18 18 0 0 1 18-18h1084a18 18 0 0 1 18 18v34H40z" fill="#f8fafc"/>
  <line x1="40" y1="92" x2="${W - 40}" y2="92" stroke="${LINE}" stroke-width="1.5"/>
  ${c(72, 66, 6, '#ff5f57')}${c(94, 66, 6, '#febc2e')}${c(116, 66, 6, '#28c840')}
  ${r(150, 54, 420, 24, '#f1f5f9', 12)}
  ${t(166, 71, url, 12, DIM, 500)}
  ${r(1030, 54, 130, 24, '#f1f5f9', 12)}
  ${bar(1046, 64, 98, 6, MUTED)}

  <g>${body}</g>
</svg>`
}

/* ── individual mockups ───────────────────────────────────────────────── */
const mockups = {}

/* 1 — Legal services platform: hero + service cards + trust strip */
mockups['legal-platform'] = frame({
  url: 'legal-services.example.com',
  accent: ['#a855f7', '#6366f1'],
  body: `
    ${r(72, 120, 70, 22, '#f3e8ff', 11)}${t(107, 135, 'LEGAL', 10, '#6d28d9', 700, 'middle')}
    ${t(72, 190, 'Company Registration,', 34, TEXT, 700)}
    ${t(72, 232, 'Simplified.', 34, '#7c3aed', 700)}
    ${bar(72, 262, 420)}${bar(72, 282, 330)}
    ${r(72, 316, 150, 40, 'url(#acc)', 10)}${t(147, 341, 'Get Started', 13, '#fff', 600, 'middle')}
    ${r(236, 316, 130, 40, 'none', 10, `stroke="${LINE}" stroke-width="1.5"`)}${t(301, 341, 'Talk to Expert', 12, DIM, 600, 'middle')}

    ${r(620, 130, 508, 236, CARD, 14, `stroke="${LINE}"`)}
    ${t(648, 166, 'Registration Checklist', 14, TEXT, 700)}
    ${[0, 1, 2, 3]
      .map(
        (i) => `${c(660, 200 + i * 40, 9, i < 3 ? 'url(#acc)' : MUTED)}
      <path d="M${656} ${200 + i * 40}l3 3 6-6" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" ${i < 3 ? '' : 'opacity="0.35"'}/>
      ${bar(682, 195 + i * 40, i % 2 ? 300 : 380)}
      ${r(1060, 191 + i * 40, 48, 18, i < 3 ? '#dcfce7' : '#f1f5f9', 9)}`
      )
      .join('')}

    ${[0, 1, 2].map((i) => {
      const x = 72 + i * 352
      return `${r(x, 410, 320, 180, CARD, 14, `stroke="${LINE}"`)}
        ${r(x + 24, 434, 40, 40, '#f1f5f9', 10)}${r(x + 34, 444, 20, 20, 'url(#acc)', 5)}
        ${bar(x + 24, 496, 150, 11, '#94a3b8')}
        ${bar(x + 24, 522, 260)}${bar(x + 24, 540, 210)}
        ${bar(x + 24, 566, 90, 8, '#6d28d9')}`
    }).join('')}

    ${r(72, 620, 1056, 96, CARD_2, 14, `stroke="${LINE}"`)}
    ${[0, 1, 2, 3].map((i) => {
      const x = 130 + i * 264
      return `${t(x, 662, ['12,000+', '4.8/5', '48 hrs', '100%'][i], 22, '#6d28d9', 700, 'middle')}
        ${bar(x - 55, 680, 110, 8, MUTED)}`
    }).join('')}`,
})

/* 2 — E-commerce: product grid + cart summary */
mockups['ecommerce'] = frame({
  url: 'shop.example.com',
  accent: ['#6366f1', '#0891b2'],
  body: `
    ${bar(72, 122, 110, 14, '#94a3b8')}
    ${[0, 1, 2, 3].map((i) => bar(560 + i * 90, 124, 64, 10)).join('')}
    ${r(1046, 116, 82, 26, '#f1f5f9', 13)}${c(1062, 129, 5, '#0891b2')}${bar(1076, 125, 38, 8, MUTED)}

    ${[0, 1, 2, 3, 4, 5].map((i) => {
      const x = 72 + (i % 3) * 260
      const y = 172 + Math.floor(i / 3) * 300
      return `${r(x, y, 232, 272, CARD, 14, `stroke="${LINE}"`)}
        ${r(x + 1, y + 1, 230, 150, '#f8fafc', 13)}
        ${r(x + 60, y + 40, 112, 74, i % 2 ? '#e8edf5' : '#eef2f7', 10)}
        ${c(x + 92, y + 66, 12, 'url(#acc)')}
        ${r(x + 106, y + 78, 44, 22, '#0f172a', 5)}
        ${bar(x + 18, y + 172, 140, 11, '#94a3b8')}
        ${bar(x + 18, y + 194, 96)}
        ${t(x + 18, y + 238, ['₹1,299', '₹2,450', '₹899', '₹3,199', '₹1,750', '₹640'][i], 16, '#0891b2', 700)}
        ${r(x + 150, y + 220, 64, 26, 'url(#acc)', 13)}${t(x + 182, y + 237, 'Add', 11, '#fff', 600, 'middle')}`
    }).join('')}

    ${r(860, 172, 268, 572, CARD_2, 14, `stroke="${LINE}"`)}
    ${t(886, 206, 'Your Cart', 15, TEXT, 700)}
    ${[0, 1, 2].map((i) => `${r(886, 228 + i * 76, 56, 56, '#e8edf5', 10)}
      ${bar(954, 240 + i * 76, 120, 10, '#94a3b8')}${bar(954, 260 + i * 76, 70)}`).join('')}
    <line x1="886" y1="472" x2="1102" y2="472" stroke="${LINE}" stroke-width="1.5"/>
    ${bar(886, 496, 60)}${t(1102, 506, '₹4,648', 18, TEXT, 700, 'end')}
    ${bar(886, 528, 80)}${t(1102, 538, 'Free', 13, '#16a34a', 600, 'end')}
    ${r(886, 566, 216, 44, 'url(#acc)', 10)}${t(994, 594, 'Checkout', 14, '#fff', 700, 'middle')}
    ${[0, 1, 2, 3].map((i) => r(886 + i * 56, 632, 44, 28, '#f8fafc', 6, `stroke="${LINE}"`)).join('')}`,
})

/* 3 — Corporate WordPress: classic marketing layout */
mockups['wordpress-corporate'] = frame({
  url: 'corporate.example.com',
  accent: ['#3b82f6', '#6366f1'],
  body: `
    ${r(72, 116, 34, 34, 'url(#acc)', 9)}
    ${[0, 1, 2, 3, 4].map((i) => bar(620 + i * 82, 128, 58, 10)).join('')}
    ${r(1042, 118, 86, 30, 'url(#acc)', 15)}${t(1085, 137, 'Contact', 11, '#fff', 600, 'middle')}

    ${r(72, 178, 1056, 260, CARD, 16, `stroke="${LINE}"`)}
    ${r(73, 179, 1054, 258, 'url(#glow)', 15)}
    ${t(112, 258, 'Enterprise Solutions', 36, TEXT, 700)}
    ${t(112, 302, 'Built for Scale', 36, '#2563eb', 700)}
    ${bar(112, 332, 380)}${bar(112, 352, 300)}
    ${r(112, 384, 140, 40, 'url(#acc)', 10)}${t(182, 409, 'Learn More', 12, '#fff', 600, 'middle')}
    ${r(700, 212, 380, 200, '#f8fafc', 12, `stroke="${LINE}"`)}
    ${[0, 1, 2].map((i) => `${r(724, 236 + i * 58, 332, 42, '#eef2f7', 8)}
      ${c(748, 257 + i * 58, 11, 'url(#acc)')}${bar(772, 252 + i * 58, 180)}`).join('')}

    ${[0, 1, 2].map((i) => {
      const x = 72 + i * 352
      return `${r(x, 466, 320, 168, CARD, 14, `stroke="${LINE}"`)}
        ${r(x + 24, 490, 44, 44, '#eef2f7', 11)}${c(x + 46, 512, 10, 'url(#acc)')}
        ${bar(x + 24, 556, 140, 11, '#94a3b8')}
        ${bar(x + 24, 582, 250)}${bar(x + 24, 600, 190)}`
    }).join('')}

    ${r(72, 660, 1056, 84, CARD_2, 14)}
    ${t(112, 710, 'Trusted by 200+ companies', 15, DIM, 600)}
    ${[0, 1, 2, 3, 4].map((i) => r(660 + i * 96, 688, 72, 28, '#e8edf5', 6)).join('')}`,
})

/* 4 — Business dashboard: KPIs, charts, table */
mockups['dashboard'] = frame({
  url: 'app.example.com/dashboard',
  accent: ['#8b5cf6', '#3b82f6'],
  body: `
    ${r(56, 108, 200, 640, '#f1f5f9', 0)}
    <line x1="256" y1="108" x2="256" y2="748" stroke="${LINE}" stroke-width="1.5"/>
    ${r(84, 132, 30, 30, 'url(#acc)', 8)}${bar(124, 143, 70, 10, '#94a3b8')}
    ${[0, 1, 2, 3, 4, 5].map((i) => `${r(76, 196 + i * 46, 160, 34, i === 1 ? '#ede9fe' : 'none', 8)}
      ${r(92, 206 + i * 46, 14, 14, i === 1 ? 'url(#acc)' : MUTED, 4)}
      ${bar(118, 210 + i * 46, i === 1 ? 84 : 70, 8, i === 1 ? '#4f46e5' : MUTED)}`).join('')}
    ${r(76, 640, 160, 84, '#f8fafc', 10, `stroke="${LINE}"`)}
    ${bar(96, 664, 90, 9, '#94a3b8')}${bar(96, 684, 60)}
    ${r(96, 700, 80, 20, 'url(#acc)', 10)}

    ${t(288, 148, 'Overview', 22, TEXT, 700)}
    ${r(1000, 122, 128, 32, 'url(#acc)', 8)}${t(1064, 143, '+ New Report', 11, '#fff', 600, 'middle')}

    ${[
      ['Revenue', '₹8.4L', '+18%'],
      ['Customers', '1,284', '+9%'],
      ['Orders', '3,910', '+24%'],
      ['Churn', '1.2%', '-4%'],
    ].map(([label, value, delta], i) => {
      const x = 288 + i * 216
      return `${r(x, 178, 196, 104, CARD, 12, `stroke="${LINE}"`)}
        ${t(x + 20, 208, label, 11, DIM, 500)}
        ${t(x + 20, 244, value, 24, TEXT, 700)}
        ${r(x + 20, 254, 52, 20, delta.startsWith('-') ? '#ffe4e6' : '#dcfce7', 10)}
        ${t(x + 46, 268, delta, 10, delta.startsWith('-') ? '#e11d48' : '#16a34a', 700, 'middle')}`
    }).join('')}

    ${r(288, 306, 520, 244, CARD, 12, `stroke="${LINE}"`)}
    ${t(312, 338, 'Revenue Growth', 13, TEXT, 700)}
    <polyline points="316,510 380,478 444,492 508,436 572,448 636,394 700,356 780,318"
      fill="none" stroke="url(#acc)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M316 510 380 478 444 492 508 436 572 448 636 394 700 356 780 318 780 526 316 526z" fill="url(#glow)"/>
    ${[0, 1, 2, 3, 4, 5, 6].map((i) => bar(316 + i * 68, 536, 34, 6, MUTED)).join('')}

    ${r(828, 306, 300, 244, CARD, 12, `stroke="${LINE}"`)}
    ${t(852, 338, 'Traffic Sources', 13, TEXT, 700)}
    ${[64, 44, 30, 18].map((h, i) => `${r(856 + i * 66, 500 - h * 2, 34, h * 2, i === 0 ? 'url(#acc)' : '#cbd5e1', 6)}
      ${bar(856 + i * 66, 512, 34, 6, MUTED)}`).join('')}

    ${r(288, 574, 840, 174, CARD, 12, `stroke="${LINE}"`)}
    ${t(312, 606, 'Recent Activity', 13, TEXT, 700)}
    <line x1="288" y1="622" x2="1128" y2="622" stroke="${LINE}" stroke-width="1.5"/>
    ${[0, 1, 2].map((i) => `${c(324, 652 + i * 38, 11, '#0f172a')}
      ${bar(348, 647 + i * 38, 210)}${bar(600, 647 + i * 38, 120)}${bar(760, 647 + i * 38, 90)}
      ${r(1024, 641 + i * 38, 68, 20, i === 0 ? '#dcfce7' : '#f1f5f9', 10)}`).join('')}`,
})

/* 5 — Healthcare: doctors + appointment panel */
mockups['healthcare'] = frame({
  url: 'clinic.example.com',
  accent: ['#0ea5e9', '#6366f1'],
  body: `
    ${r(72, 116, 32, 32, 'url(#acc)', 16)}
    ${[0, 1, 2, 3].map((i) => bar(700 + i * 80, 128, 56, 10)).join('')}
    ${r(1024, 116, 104, 32, '#dcfce7', 16)}${c(1042, 132, 5, '#16a34a')}${t(1058, 136, 'Open Now', 10, '#16a34a', 600)}

    ${t(72, 220, 'Compassionate Care,', 32, TEXT, 700)}
    ${t(72, 262, 'Close to Home', 32, '#0284c7', 700)}
    ${bar(72, 292, 400)}${bar(72, 312, 320)}
    ${r(72, 346, 168, 44, 'url(#acc)', 10)}${t(156, 373, 'Book Appointment', 12, '#0c4a6e', 700, 'middle')}
    ${r(254, 346, 140, 44, '#dcfce7', 10)}${c(278, 368, 9, '#25d366')}${t(296, 373, 'WhatsApp', 12, '#16a34a', 600)}

    ${r(640, 130, 488, 268, CARD, 14, `stroke="${LINE}"`)}
    ${t(668, 166, 'Book an Appointment', 14, TEXT, 700)}
    ${[0, 1].map((i) => `${r(668, 186 + i * 62, 200, 46, '#f8fafc', 8, `stroke="${LINE}"`)}${bar(688, 205 + i * 62, 90)}
      ${r(900, 186 + i * 62, 200, 46, '#f8fafc', 8, `stroke="${LINE}"`)}${bar(920, 205 + i * 62, 110)}`).join('')}
    ${r(668, 310, 432, 46, '#f8fafc', 8, `stroke="${LINE}"`)}${bar(688, 329, 150)}

    ${[0, 1, 2, 3].map((i) => {
      const x = 72 + i * 268
      return `${r(x, 434, 240, 292, CARD, 14, `stroke="${LINE}"`)}
        ${r(x + 1, 435, 238, 150, '#f1f5f9', 13)}
        ${c(x + 120, 500, 34, '#0f172a')}${c(x + 120, 486, 15, '#cbd5e1')}
        <path d="M${x + 90} 552a30 30 0 0 1 60 0z" fill="#cbd5e1"/>
        ${bar(x + 20, 608, 130, 11, '#94a3b8')}
        ${bar(x + 20, 632, 90, 9, '#0891b2')}
        ${bar(x + 20, 660, 190)}${bar(x + 20, 678, 150)}
        ${r(x + 20, 696, 200, 12, '#eef2f7', 6)}`
    }).join('')}`,
})

/* 6 — CRM: kanban pipeline */
mockups['crm'] = frame({
  url: 'crm.example.com/pipeline',
  accent: ['#a855f7', '#ec4899'],
  body: `
    ${t(72, 148, 'Sales Pipeline', 22, TEXT, 700)}
    ${bar(72, 166, 180, 9)}
    ${[0, 1, 2].map((i) => c(940 + i * 30, 138, 14, ['#cbd5e1', '#ede9fe', '#dbeafe'][i])).join('')}
    ${r(1030, 122, 98, 32, 'url(#acc)', 8)}${t(1079, 143, '+ Add Lead', 11, '#fff', 600, 'middle')}

    ${['New', 'Contacted', 'Proposal', 'Won'].map((stage, i) => {
      const x = 72 + i * 268
      const counts = [4, 3, 2, 3][i]
      return `${r(x, 194, 240, 546, '#f1f5f9', 14, `stroke="${LINE}"`)}
        ${r(x, 194, 240, 44, '#f8fafc', 14)}
        ${c(x + 22, 216, 5, ['#6366f1', '#a855f7', '#db2777', '#16a34a'][i])}
        ${t(x + 38, 221, stage, 12, TEXT, 700)}
        ${r(x + 196, 206, 26, 20, '#eef2f7', 10)}${t(x + 209, 220, String(counts), 10, DIM, 700, 'middle')}
        ${Array.from({ length: counts }, (_, k) => {
          const y = 254 + k * 116
          return `${r(x + 14, y, 212, 100, CARD, 10, `stroke="${LINE}"`)}
            ${bar(x + 30, y + 20, 120, 11, '#94a3b8')}
            ${bar(x + 30, y + 42, 160)}
            ${c(x + 40, y + 74, 11, '#cbd5e1')}
            ${bar(x + 58, y + 70, 56)}
            ${r(x + 154, y + 64, 56, 20, ['#eef2f7', '#ede9fe', '#fce7f3', '#dcfce7'][i], 10)}`
        }).join('')}`
    }).join('')}`,
})

/* 7 — SaaS landing: hero + pricing tiers */
mockups['saas-landing'] = frame({
  url: 'saas.example.com',
  accent: ['#9333ea', '#3b82f6'],
  body: `
    ${r(72, 116, 32, 32, 'url(#acc)', 8)}
    ${[0, 1, 2, 3].map((i) => bar(660 + i * 76, 128, 52, 10)).join('')}
    ${r(1000, 116, 128, 32, 'url(#acc)', 16)}${t(1064, 137, 'Start Free', 11, '#fff', 700, 'middle')}

    ${r(392, 186, 416, 28, '#f3e8ff', 14)}${t(600, 205, 'NEW · AI-POWERED WORKFLOWS', 11, '#7e22ce', 700, 'middle')}
    ${t(600, 268, 'Ship Faster Than', 40, TEXT, 700, 'middle')}
    ${t(600, 318, 'Your Competition', 40, '#9333ea', 700, 'middle')}
    ${bar(400, 348, 400)}${bar(460, 370, 280)}
    ${r(440, 406, 150, 44, 'url(#acc)', 10)}${t(515, 434, 'Get Started', 13, '#ffffff', 700, 'middle')}
    ${r(610, 406, 150, 44, 'none', 10, `stroke="${LINE}" stroke-width="1.5"`)}${t(685, 434, 'Book a Demo', 12, DIM, 600, 'middle')}

    ${['Starter', 'Growth', 'Scale'].map((tier, i) => {
      const x = 176 + i * 296
      const feat = i === 1
      return `${r(x, 496, 256, 248, feat ? CARD_2 : CARD, 16, `stroke="${feat ? '#7c3aed' : LINE}" stroke-width="${feat ? 2 : 1}"`)}
        ${feat ? `${r(x + 84, 482, 88, 24, 'url(#acc)', 12)}${t(x + 128, 498, 'POPULAR', 9, '#ffffff', 800, 'middle')}` : ''}
        ${t(x + 24, 538, tier, 13, DIM, 600)}
        ${t(x + 24, 582, ['₹999', '₹2,499', '₹5,999'][i], 30, TEXT, 700)}
        ${[0, 1, 2, 3].map((k) => `${c(x + 32, 616 + k * 28, 7, feat ? 'url(#acc)' : '#cbd5e1')}
          ${bar(x + 48, 612 + k * 28, 140 - k * 14, 7)}`).join('')}
        ${r(x + 24, 706, 208, 34, feat ? 'url(#acc)' : '#eef2f7', 8)}`
    }).join('')}`,
})

/* 8 — Restaurant / local business: menu + gallery */
mockups['restaurant'] = frame({
  url: 'restaurant.example.com',
  accent: ['#fb923c', '#f43f5e'],
  body: `
    ${r(72, 116, 32, 32, 'url(#acc)', 16)}
    ${[0, 1, 2, 3].map((i) => bar(700 + i * 78, 128, 54, 10)).join('')}
    ${r(1020, 116, 108, 32, 'url(#acc)', 16)}${t(1074, 137, 'Reserve', 11, '#7c2d12', 700, 'middle')}

    ${r(72, 178, 620, 250, CARD, 16, `stroke="${LINE}"`)}
    ${r(73, 179, 618, 248, 'url(#glow)', 15)}
    ${t(112, 262, 'Authentic Flavours,', 30, TEXT, 700)}
    ${t(112, 302, 'Served Fresh Daily', 30, '#c2410c', 700)}
    ${bar(112, 332, 340)}
    ${r(112, 356, 136, 40, 'url(#acc)', 20)}${t(180, 381, 'View Menu', 12, '#7c2d12', 700, 'middle')}

    ${r(716, 178, 412, 250, CARD, 16, `stroke="${LINE}"`)}
    ${t(744, 214, 'Book a Table', 14, TEXT, 700)}
    ${[0, 1, 2].map((i) => `${r(744, 236 + i * 56, 356, 42, '#f8fafc', 8, `stroke="${LINE}"`)}${bar(766, 253 + i * 56, 120)}`).join('')}

    ${t(72, 478, 'Signature Dishes', 18, TEXT, 700)}
    ${[0, 1, 2, 3].map((i) => {
      const x = 72 + i * 268
      return `${r(x, 504, 240, 240, CARD, 14, `stroke="${LINE}"`)}
        ${r(x + 1, 505, 238, 130, '#fef4e6', 13)}
        ${c(x + 120, 570, 40, '#f8d9b0')}${c(x + 120, 570, 26, '#f2c18a')}
        ${bar(x + 20, 660, 120, 11, '#94a3b8')}
        ${bar(x + 20, 684, 180)}
        ${t(x + 20, 722, ['₹240', '₹380', '₹190', '₹450'][i], 15, '#c2410c', 700)}
        ${r(x + 170, 706, 50, 22, '#fef4e6', 11)}`
    }).join('')}`,
})

/* ── write ────────────────────────────────────────────────────────────── */
let n = 0
for (const [name, svg] of Object.entries(mockups)) {
  writeFileSync(`${OUT}/${name}.svg`, svg.replace(/\n\s*\n/g, '\n'))
  n++
}
console.log(`Wrote ${n} mockups to public/projects/`)
