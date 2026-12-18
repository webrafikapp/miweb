// Generates public/og-gowebs.png (1200x630), the picture shown when the site is shared
// (WhatsApp, Facebook…), plus the PNG app icons. WhatsApp crops the image to a centred
// square, so the logo and name sit in the middle 600px; the ink dots only live on the sides.
// Usage: node scripts/og-image.mjs   (needs Playwright's Chromium)
import { readFileSync } from 'node:fs'
import { chromium } from '@playwright/test'
import sharp from 'sharp'

const font = readFileSync('node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2').toString('base64')

let seed = 7
const rand = () => ((seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296)
const dots = []
while (dots.length < 900) {
  const x = rand() * 1200
  if (Math.abs(x - 600) < 340) continue
  const edge = (Math.abs(x - 600) - 340) / 260
  if (rand() > edge * 1.1) continue
  const y = rand() * 630
  dots.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(0.9 + rand() * 1.4).toFixed(2)}" fill="${rand() < 0.75 ? '#0b0b0c' : '#2340e8'}" opacity="${(0.35 + edge * 0.5).toFixed(2)}"/>`)
}

const html = `<!doctype html><html><head><style>
@font-face{font-family:Archivo;src:url(data:font/woff2;base64,${font}) format('woff2');font-weight:100 900;font-stretch:62% 125%}
*{margin:0}body{width:1200px;height:630px;background:#fff;font-family:Archivo,sans-serif;position:relative;overflow:hidden}
svg.bg{position:absolute;inset:0}
.c{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center}
.name{font-size:104px;font-weight:800;font-variation-settings:"wdth" 108;letter-spacing:-0.03em;color:#0b0b0c;margin-top:18px;line-height:1}
.tag{font-size:29px;color:#55575e;margin-top:22px;font-weight:500}
.url{font-size:25px;color:#2340e8;margin-top:14px;font-weight:600}
</style></head><body>
<svg class="bg" width="1200" height="630">${dots.join('')}</svg>
<div class="c">
  <svg width="172" height="172" viewBox="0 0 64 64"><path d="M50 18 A22 22 0 1 0 54 34 L36 34" fill="none" stroke="#0b0b0c" stroke-width="6" stroke-linecap="round"/><circle cx="32" cy="4" r="3.6" fill="#2340e8"/></svg>
  <div class="name">GoWebs</div>
  <div class="tag">Sites web &amp; applications sur mesure</div>
  <div class="url">gowebs.site</div>
</div></body></html>`

const b = await chromium.launch()
const p = await b.newPage({ viewport: { width: 1200, height: 630 } })
await p.setContent(html)
await p.evaluate(() => document.fonts.ready)
await p.screenshot({ path: 'public/og-gowebs.png' })
await b.close()
console.log('public/og-gowebs.png written')

// App icons from the favicon (iPhone home screen, Android, Google results).
const icon = readFileSync('public/favicon.svg')
const full = (size) => sharp(icon, { density: 512 }).resize(size, size)
await full(48).png().toFile('public/favicon-48.png')
await full(192).png().toFile('public/icon-192.png')
await full(512).png().toFile('public/icon-512.png')
// iOS adds its own rounded corners: give it a square white tile with the mark inset.
const mark = await sharp(icon, { density: 512 }).resize(140, 140).png().toBuffer()
await sharp({ create: { width: 180, height: 180, channels: 4, background: '#ffffff' } })
  .composite([{ input: mark, top: 20, left: 20 }]).png().toFile('public/apple-touch-icon.png')
console.log('icons written')
