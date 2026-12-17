// Crops the founder photo to Rafik only (no office, no sign) for the About block.
// Usage: node scripts/crop-photo.mjs
import sharp from 'sharp'
import { mkdirSync } from 'node:fs'

mkdirSync('public/images', { recursive: true })
await sharp('imagenes/rafik.webp')
  .extract({ left: 385, top: 120, width: 520, height: 700 })
  .resize({ width: 800 })
  .webp({ quality: 80 })
  .toFile('public/images/rafik.webp')
console.log('public/images/rafik.webp written')
