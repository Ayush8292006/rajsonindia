import fs from 'node:fs/promises';
import path from 'node:path';

const BASE_URL = 'https://www.rajsonsindia.com/wp-content/uploads/';
const OUT_DIR = path.resolve('public/images');

const IMAGES = [
  // Core brand & editorial
  '2021/06/rajsons-1-1.png',
  '2021/08/img.jpg',
  '2021/06/R22.jpg',
  '2021/08/Untitled-1.jpg',
  '2021/08/Displaying_at_Fairs_-_Website.jpg',
  '2021/07/Packed_Shipment.jpg',

  // Products 2021/06
  '2021/06/1-3.jpg',
  '2021/06/2-3.jpg',
  '2021/06/3-3.jpg',
  '2021/06/5-1.jpg',
  '2021/06/6-1.jpg',
  '2021/06/7-1.jpg',
  '2021/06/8-1.jpg',
  '2021/06/9-1.jpg',
  '2021/06/10-1.jpg',
  '2021/06/11-1.jpg',
  '2021/06/12-1.jpg',
  '2021/06/13-1.jpg',
  '2021/06/14-1.jpg',
  '2021/06/15-1.jpg',
  '2021/06/17-1.jpg',
  '2021/06/18-1.jpg',
  '2021/06/20-1.jpg',
  '2021/06/21-1.jpg',
  '2021/06/22-1.jpg',
  '2021/06/1.jpg',
  '2021/06/2.jpg',
  '2021/06/3.jpg',
  '2021/06/4.jpg',
  '2021/06/5.jpg',
  '2021/06/6.jpg',
  '2021/06/10.jpg',
  '2021/06/13.jpg',
  '2021/06/17.jpg',
  '2021/06/2-4.jpg',
  '2021/06/4-3.jpg',

  // Products 2021/07
  '2021/07/5-5.jpg',
  '2021/07/1.jpg',

  // Client logos
  '2021/06/castro-1.png',
  '2021/06/fabindia-1.png',
  '2021/06/HM-1.png',
  '2021/06/IkksGroup-1.png',
  '2021/06/KAren-Millen-1.png',
  '2021/07/logo.png',

  // Certificates & awards
  '2021/06/certificate.jpg',
  '2021/06/award1.jpg',
  '2021/06/award2.jpg',

  // Featured & Testimonials
  '2021/09/Featured-Product-1.jpeg',
  '2021/09/Featured-Product-2.jpeg',
  '2021/09/Review-1.jpeg',
  '2021/09/Review-2.jpeg',
  '2021/09/Review-3.jpeg',
];

async function downloadOne(relPath) {
  const url = `${BASE_URL}${relPath}`;
  const dest = path.join(OUT_DIR, relPath);
  await fs.mkdir(path.dirname(dest), { recursive: true });

  try {
    const stat = await fs.stat(dest);
    if (stat.size > 0) {
      return { relPath, status: 'cached', size: stat.size };
    }
  } catch {
    // not downloaded yet
  }

  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      },
    });
    if (!res.ok) {
      return { relPath, status: 'failed', code: res.status };
    }
    const buf = Buffer.from(await res.arrayBuffer());
    await fs.writeFile(dest, buf);
    return { relPath, status: 'ok', size: buf.length };
  } catch (err) {
    return { relPath, status: 'error', message: err.message };
  }
}

async function main() {
  console.log(`Downloading ${IMAGES.length} images to ${OUT_DIR}...`);
  const concurrency = 6;
  const results = [];
  for (let i = 0; i < IMAGES.length; i += concurrency) {
    const batch = IMAGES.slice(i, i + concurrency);
    const batchRes = await Promise.all(batch.map(downloadOne));
    results.push(...batchRes);
  }
  const ok = results.filter((r) => r.status === 'ok' || r.status === 'cached');
  const failed = results.filter((r) => r.status !== 'ok' && r.status !== 'cached');
  console.log(`Done: ${ok.length}/${IMAGES.length} succeeded.`);
  if (failed.length > 0) {
    console.log('Failed:', JSON.stringify(failed, null, 2));
  }
}

main();
