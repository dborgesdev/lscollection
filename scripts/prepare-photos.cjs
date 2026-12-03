const fs = require('node:fs/promises')
const path = require('node:path')
const sharp = require(process.argv[2])
const source = process.argv[3]
const target = 'public/photos'
const dimensions = { hero: [1600, 700], 'hero-mobile': [768, 960], texture: [1200, 660] }

async function resizePhoto(name, width, height, output) {
  await sharp(path.join(source, name + '.png')).resize(width, height, { fit: 'cover', position: name === 'hero' ? 'north' : 'centre' }).webp({ quality: 82 }).toFile(path.join(target, output + '.webp'))
}

async function main() {
  await fs.mkdir(target, { recursive: true })
  for (const file of await fs.readdir(source)) {
    if (!file.endsWith('.png')) continue
    const name = path.basename(file, '.png')
    if (name === 'social') {
      await sharp(path.join(source, file)).resize(1200, 630).jpeg({ quality: 86 }).toFile(path.join(target, 'social.jpg'))
      continue
    }
    const [width, height] = dimensions[name] ?? [900, 1200]
    await resizePhoto(name, width, height, name)
    if (name === 'hero') await resizePhoto(name, 960, 420, 'hero-960')
    else if (name !== 'hero-mobile') await resizePhoto(name, 480, Math.round(480 * height / width), name + '-480')
  }
  const { data, info } = await sharp('public/brand/ls-collection.png').ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  for (let offset = 0; offset < data.length; offset += 4) {
    const light = Math.min(data[offset], data[offset + 1], data[offset + 2])
    data[offset + 3] = Math.round(data[offset + 3] * Math.min(1, Math.max(0, (250 - light) / 70)))
    data[offset] = 55
    data[offset + 1] = 37
    data[offset + 2] = 23
  }
  await sharp(data, { raw: info }).resize(288, 200, { fit: 'contain', background: '#00000000' }).webp({ quality: 88 }).toFile('public/brand/wordmark.webp')
}
main().catch(error => { console.error(error); process.exitCode = 1 })
