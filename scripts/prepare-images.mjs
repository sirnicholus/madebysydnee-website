import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'

const inputs = process.argv.slice(2)
if (inputs.length !== 0 && inputs.length !== 2) throw new Error('Provide both a portrait and a loc detail photo, or neither to regenerate the stock references.')
await mkdir('public/images', { recursive: true })

if (inputs.length === 2) {
  const [portrait, detail] = inputs
  const { data, info } = await sharp(portrait).autoOrient().removeAlpha().toColourspace('srgb').raw().toBuffer({ resolveWithObject: true })
  const clamp = value => Math.max(0, Math.min(1, value))
  for (let i = 0; i < data.length; i += 3) {
    const [r, g, b] = [data[i], data[i + 1], data[i + 2]]
    const y = .2126 * r + .7152 * g + .0722 * b
    // Olive blacks and golden midtones; bring the cool gray backdrop toward
    // the stock print's sampled cream (244, 244, 187) without bleaching skin.
    const toe = clamp(1 - y / 75) ** 2
    const cool = .8 * clamp((b - r + 2) / 20) * clamp((b - g + 2) / 16) * clamp((y - 90) / 75)
    const tone = (color, paper) => Math.round(255 * clamp(((1 - cool) * color + cool * (paper + .45 * (y - 201))) / 255))
    data[i] = tone(.88 * r + .12 * y - 3 + 16 * toe, 244)
    data[i + 1] = tone(.91 * g + .09 * y + 1 + 13 * toe, 244)
    data[i + 2] = tone(.78 * b + .06 * y - 3 + 14 * toe, 187)
  }
  await sharp(data, { raw: { width: info.width, height: info.height, channels: 3 } })
    .webp({ quality: 91 }).toFile('public/images/hero-sydnee.webp')

  // Frame the parting, locs and hand, rather than the salon or video controls.
  const { width, height } = (await sharp(detail).metadata()).autoOrient
  const side = Math.round(Math.min(width, height) * .74)
  await sharp(detail).autoOrient().extract({ left: Math.round((width - side) * .42), top: Math.round((height - side) * .35), width: side, height: side })
    .grayscale().linear(1.09, -9).webp({ quality: 90 }).toFile('public/images/hero-loc-detail.webp')
} else {
  await prepareStockReferences()
}

async function prepareStockReferences() {
  const source = 'madebysydnee-pfp.png'
  // Keep the full face and jewelry. Only the corners of the round source need
  // a matte: use a paper pixel from the original photographic background.
  const [r, g, b] = await sharp(source).extract({ left: 62, top: 72, width: 1, height: 1 }).removeAlpha().raw().toBuffer()
  await sharp(source).flatten({ background: { r, g, b } })
    .extract({ left: 49, top: 12, width: 308, height: 316 })
    .webp({ quality: 91 }).toFile('public/images/crown-portrait.webp')
  await sharp(source).extract({ left: 61, top: 83, width: 170, height: 185 })
    .grayscale().linear(1.09, -9).webp({ quality: 90 }).toFile('public/images/crown-detail.webp')
}
