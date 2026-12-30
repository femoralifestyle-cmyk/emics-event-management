import sharp from 'sharp'
import { readdir, stat, unlink } from 'node:fs/promises'
import path from 'node:path'

const dir = path.join(process.cwd(), 'public', 'images')
const files = (await readdir(dir)).filter((f) => f.endsWith('.jpg'))

for (const file of files) {
  const input = path.join(dir, file)
  const before = (await stat(input)).size
  const isHero = file.startsWith('hero') || file === 'corporate.jpg'
  const width = isHero ? 1920 : 1400
  const buffer = await sharp(input)
    .rotate()
    .resize({ width, withoutEnlargement: true })
    .jpeg({ quality: 76, mozjpeg: true, progressive: true })
    .toBuffer()
  await sharp(buffer).toFile(input + '.tmp')
  await unlink(input)
  await sharp(input + '.tmp').toFile(input)
  await unlink(input + '.tmp')
  const after = (await stat(input)).size
  console.log(
    `${file}: ${(before / 1024 / 1024).toFixed(2)}MB -> ${(after / 1024).toFixed(0)}KB`,
  )
}
