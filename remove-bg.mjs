import { Jimp } from 'jimp';
import { readFileSync, writeFileSync } from 'fs';
import { resolve } from 'path';

const inputPath = resolve('src/assets/logoBuatin.jpeg');
const outputPath = resolve('public/logoBuatin.png');

const buffer = readFileSync(inputPath);
const image = await Jimp.fromBuffer(buffer);

const threshold = 40;

image.scan(0, 0, image.bitmap.width, image.bitmap.height, function (x, y, idx) {
  const r = this.bitmap.data[idx + 0];
  const g = this.bitmap.data[idx + 1];
  const b = this.bitmap.data[idx + 2];

  // Jika piksel mendekati putih/krem, jadikan transparan
  if (r > 255 - threshold && g > 255 - threshold && b > 255 - threshold) {
    this.bitmap.data[idx + 3] = 0; // alpha = 0 (transparan)
  }
});

const pngBuffer = await image.getBuffer('image/png');
writeFileSync(outputPath, pngBuffer);
console.log('Selesai! logoBuatin.png tersimpan di public/');
