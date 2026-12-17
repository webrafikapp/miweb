// Generates public/og-image.png (1200x630) shown when the site is shared on WhatsApp / Facebook.
// Usage: node scripts/og-image.mjs
import sharp from 'sharp'

let seed = 42
const rand = () => ((seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296)
const stars = Array.from({ length: 1700 }, (_, i) => {
  const arm = i % 4
  const r = Math.pow(rand(), 0.7) * 235 + 8
  const a = r / 62 + (arm * Math.PI) / 2 + (rand() - 0.5) * (14 / r + 0.3)
  const x = 880 + Math.cos(a) * r
  const y = 315 + Math.sin(a) * r * 0.55
  const col = rand() < 0.66 ? '#0b0b0c' : '#2340e8'
  return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(0.8 + rand() * 1.1).toFixed(2)}" fill="${col}" opacity=".9"/>`
}).join('')

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="#ffffff"/>
  ${stars}
  <g transform="translate(80,74) scale(1.05)">
    <path d="M50 18 A22 22 0 1 0 54 34 L36 34" fill="none" stroke="#0b0b0c" stroke-width="6" stroke-linecap="round"/>
    <circle cx="32" cy="4" r="3.6" fill="#2340e8"/>
  </g>
  <text x="160" y="120" font-family="Arial, Helvetica, sans-serif" font-size="38" font-weight="800" fill="#0b0b0c">GoWebs</text>
  <text x="80" y="290" font-family="Arial, Helvetica, sans-serif" font-size="54" font-weight="800" letter-spacing="-1.5" fill="#0b0b0c">Sites web</text>
  <text x="80" y="354" font-family="Arial, Helvetica, sans-serif" font-size="54" font-weight="800" letter-spacing="-1.5" fill="#0b0b0c">et applications</text>
  <text x="80" y="418" font-family="Arial, Helvetica, sans-serif" font-size="54" font-weight="800" letter-spacing="-1.5" fill="#0b0b0c">sur mesure.</text>
  <text x="80" y="520" font-family="Arial, Helvetica, sans-serif" font-size="26" fill="#55575e">Al Hoceima, Maroc</text>
  <text x="80" y="556" font-family="Arial, Helvetica, sans-serif" font-size="26" fill="#2340e8">gowebs.site</text>
</svg>`

await sharp(Buffer.from(svg)).png().toFile('public/og-image.png')
console.log('public/og-image.png written')
