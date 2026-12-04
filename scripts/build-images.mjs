import sharp from 'sharp';
import { existsSync, mkdirSync } from 'node:fs';

const source = 'profile.jpeg';
if (!existsSync(source)) {
  throw new Error(`Add Lahari's profile photograph as ${source} before running npm run images.`);
}

const output = 'public/assets';
mkdirSync(output, { recursive: true });

for (const width of [1100, 720, 420]) {
  await sharp(source)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 86 })
    .toFile(`${output}/portrait-${width}.webp`);
}

console.log('Profile portrait variants built. Update profile.portrait in src/data/portfolio.ts to use them.');
