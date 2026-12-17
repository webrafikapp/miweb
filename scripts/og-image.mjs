// Generates public/og-image.png (1200x630) shown when the site is shared on WhatsApp / Facebook.
// Usage: node scripts/og-image.mjs
import sharp from 'sharp'

let seed = 42
const rand = () => ((seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296)
const stars = Array.from({ length: 1400 }, (_, i) => {
  const arm = i % 4
  const r = Math.pow(rand(), 0.7) * 230 + 8
  const a = r / 62 + (arm * Math.PI) / 2 + (rand() - 0.5) * (14 / r + 0.3)
  const x = 860 + Math.cos(a) * r
  const y = 315 + Math.sin(a) * r * 0.55
  const t = Math.min(1, Math.max(0, (x - 630) / 460))
  const col = `rgb(${Math.round(34 + (139 - 34) * t)},${Math.round(211 + (92 - 211) * t)},${Math.round(238 + (246 - 238) * t)})`
  return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(0.7 + rand() * 1.1).toFixed(2)}" fill="${col}" opacity=".85"/>`
}).join('')

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs>
    <radialGradient id="g" cx="72%" cy="50%" r="45%"><stop offset="0" stop-color="#8b5cf6" stop-opacity=".35"/><stop offset="1" stop-color="#04060f" stop-opacity="0"/></radialGradient>
    <linearGradient id="l" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#22d3ee"/><stop offset="1" stop-color="#8b5cf6"/></linearGradient>
  </defs>
  <rect width="1200" height="630" fill="#04060f"/>
  <rect width="1200" height="630" fill="url(#g)"/>
  ${stars}
  <g transform="translate(80,80) scale(1.1)">
    <path d="M50 18 A22 22 0 1 0 54 34 L36 34" fill="none" stroke="url(#l)" stroke-width="5.5" stroke-linecap="round"/>
    <circle cx="32" cy="4" r="3.2" fill="#f0abfc"/>
  </g>
  <text x="166" y="128" font-family="Arial, Helvetica, sans-serif" font-size="34" font-weight="700" letter-spacing="3" fill="#e8ecff">GOWEBS</text>
  <text x="80" y="300" font-family="Arial, Helvetica, sans-serif" font-size="58" font-weight="700" fill="#e8ecff">Sites web &amp;</text>
  <text x="80" y="370" font-family="Arial, Helvetica, sans-serif" font-size="58" font-weight="700" fill="#e8ecff">applications</text>
  <text x="80" y="440" font-family="Arial, Helvetica, sans-serif" font-size="58" font-weight="700" fill="#e8ecff">sur mesure</text>
  <text x="80" y="530" font-family="Arial, Helvetica, sans-serif" font-size="28" fill="#9fb0d9">Al Hoceima · Maroc · gowebs.site</text>
</svg>`

await sharp(Buffer.from(svg)).png().toFile('public/og-image.png')
console.log('public/og-image.png written')
