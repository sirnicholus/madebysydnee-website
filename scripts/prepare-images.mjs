import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'

const source = 'madebysydnee-pfp.png'
await mkdir('public/images', { recursive: true })

// Keep the full face and jewelry. Only the corners of the round source need
// a matte: use a paper pixel from the original photographic background.
const [r, g, b] = await sharp(source).extract({ left: 62, top: 72, width: 1, height: 1 }).removeAlpha().raw().toBuffer()
await sharp(source).flatten({ background: { r, g, b } })
  .extract({ left: 49, top: 12, width: 308, height: 316 })
  .webp({ quality: 91 }).toFile('public/images/crown-portrait.webp')
await sharp(source).extract({ left: 61, top: 83, width: 170, height: 185 })
  .grayscale().linear(1.09, -9).webp({ quality: 90 }).toFile('public/images/crown-detail.webp')
