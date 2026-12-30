/**
 * Builds the site logo files from the client artwork.
 *
 * The supplied JPG has very low contrast (near-white artwork on a white
 * background), so the script rebuilds a clean alpha matte from it, then
 * tints that matte to the brand colours.
 *
 * Run: bun run logo
 */
import sharp from 'sharp'

const SRC = '.cloud-attachments/b5d6f52b02edf55eb7d654e698c520c1740e0f7099323ee927c7d906eb577c63.jpg'
const OUT_WIDTH = 900

const meta = await sharp(SRC).metadata()
const { data, info } = await sharp(SRC)
  .extract({ left: 8, top: 8, width: meta.width - 16, height: meta.height - 16 })
  .greyscale()
  .blur(2.4)
  .raw()
  .toBuffer({ resolveWithObject: true })

const W = info.width
const H = info.height
const BG = 254.9
const smooth = (x) => x * x * (3 - 2 * x)
const alpha = new Uint8Array(W * H)
for (let i = 0; i < W * H; i++) {
  const v = Math.min(1, Math.max(0, (BG - data[i]) * 0.45))
  alpha[i] = Math.round(smooth(Math.min(1, Math.max(0, (v - 0.18) / 0.42))) * 255)
}

// Trim to the artwork bounds with a small margin.
let x0 = W
let y0 = H
let x1 = 0
let y1 = 0
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    if (alpha[y * W + x] > 30) {
      if (x < x0) x0 = x
      if (x > x1) x1 = x
      if (y < y0) y0 = y
      if (y > y1) y1 = y
    }
  }
}
const m = 4
x0 = Math.max(0, x0 - m)
y0 = Math.max(0, y0 - m)
x1 = Math.min(W - 1, x1 + m)
y1 = Math.min(H - 1, y1 + m)
const cw = x1 - x0 + 1
const ch = y1 - y0 + 1

async function tinted(color, file) {
  const buf = Buffer.alloc(cw * ch * 4)
  for (let y = 0; y < ch; y++) {
    for (let x = 0; x < cw; x++) {
      const a = alpha[(y + y0) * W + (x + x0)]
      const d = (y * cw + x) * 4
      buf[d] = color[0]
      buf[d + 1] = color[1]
      buf[d + 2] = color[2]
      buf[d + 3] = a
    }
  }
  await sharp(buf, { raw: { width: cw, height: ch, channels: 4 } })
    .resize({ width: OUT_WIDTH, kernel: 'lanczos3' })
    .png({ compressionLevel: 9, palette: false })
    .toFile(file)
  const out = await sharp(file).metadata()
  console.log(file, out.width + 'x' + out.height)
}

await tinted([255, 255, 255], 'public/images/logo-white.png')
await tinted([6, 75, 45], 'public/images/logo-green.png')

// App icon: the big "E" mark, green on cream.
const mark = await sharp('public/images/logo-green.png')
  .extract({ left: 0, top: 0, width: Math.round(OUT_WIDTH * 0.28), height: Math.round((OUT_WIDTH * ch) / cw) })
  .resize({ width: 372, height: 372, fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .toBuffer()

await sharp({ create: { width: 512, height: 512, channels: 4, background: '#F6F7F2' } })
  .composite([{ input: mark, gravity: 'center' }])
  .png({ compressionLevel: 9 })
  .toFile('public/favicon.png')
console.log('public/favicon.png 512x512')
