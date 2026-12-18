// Prepares the founder photo for the About block.
// Usage: node scripts/crop-photo.mjs
import sharp from 'sharp'
import { mkdirSync } from 'node:fs'

mkdirSync('public/images', { recursive: true })
const info = await sharp('imagenes/rafik-costume.png')
  .resize({ width: 800 })
  .webp({ quality: 82 })
  .toFile('public/images/rafik.webp')
console.log('public/images/rafik.webp written', info.width, info.height)
