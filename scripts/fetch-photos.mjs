// Downloads real, high-resolution car photos from Wikimedia Commons (free licenses) into public/cars.
// Run on your own machine with internet:  npm run photos      (Node 18+)
import { mkdir, writeFile } from 'node:fs/promises';

const API = 'https://commons.wikimedia.org/w/api.php';
const UA = { 'User-Agent': 'VelocityDemo/1.0 (local frontend demo)' };
// slot -> search queries tried in order. Edit these to change which cars are used.
const SLOTS = {
  hero: ['Lamborghini Aventador SVJ', 'Lamborghini Huracán Performante', 'McLaren 720S'],
  v12: ['Ferrari 812 Superfast', 'Aston Martin DBS Superleggera', 'Ferrari F12berlinetta'],
  r8: ['McLaren P1', 'Porsche 918 Spyder', 'Ferrari LaFerrari'],
  e1: ['Porsche Taycan Turbo S', 'Lucid Air Sapphire', 'Rimac Nevera'],
  gt: ['Bentley Continental GT Speed', 'Aston Martin Vanquish', 'Mercedes-AMG GT'],
  s9: ['Lamborghini Huracán STO', 'Porsche 911 GT3 RS', 'McLaren 765LT'],
  x: ['Bugatti Chiron', 'Koenigsegg Jesko', 'Pagani Huayra'],
};
const BAD = /interior|engine|dashboard|cockpit|logo|badge|emblem|wheel|detail|steering|seat|toy|model car|scale|lego|drawing|render|poster|crash|wreck|fire|diecast|museum|cutaway/i;
const clean = (h = '') => h.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function search(q) {
  const u = new URL(API);
  Object.entries({ action: 'query', format: 'json', generator: 'search', gsrsearch: `${q} filetype:bitmap`, gsrnamespace: '6', gsrlimit: '40',
    prop: 'imageinfo', iiprop: 'url|size|mime|extmetadata', iiurlwidth: '2000' }).forEach(([k, v]) => u.searchParams.set(k, v));
  const r = await fetch(u, { headers: UA });
  if (!r.ok) throw new Error('API ' + r.status);
  const j = await r.json();
  return Object.values(j.query?.pages || {}).sort((a, b) => a.index - b.index);
}
const good = (p) => {
  const i = p.imageinfo?.[0]; if (!i || i.mime !== 'image/jpeg' || BAD.test(p.title)) return false;
  const ar = i.width / i.height; return i.width >= 3000 && ar >= 1.35 && ar <= 1.9;
};

await mkdir('public/cars', { recursive: true });
const used = new Set(), credits = {};
for (const [slot, queries] of Object.entries(SLOTS)) {
  let done = false;
  for (const q of queries) {
    try {
      const hit = (await search(q)).find((p) => good(p) && !used.has(p.title));
      if (!hit) continue;
      const i = hit.imageinfo[0];
      const img = await fetch(i.thumburl || i.url, { headers: UA });
      if (!img.ok) continue;
      await writeFile(`public/cars/${slot}.jpg`, Buffer.from(await img.arrayBuffer()));
      used.add(hit.title);
      const m = i.extmetadata || {};
      credits[slot] = { title: hit.title.replace(/^File:/, ''), author: clean(m.Artist?.value), license: clean(m.LicenseShortName?.value), page: i.descriptionurl };
      console.log(`✓ ${slot}: ${credits[slot].title}`); done = true; break;
    } catch (e) { console.warn(`  ${slot} / ${q}: ${e.message}`); }
    await sleep(400);
  }
  if (!done) console.warn(`✗ ${slot}: no photo found (SVG fallback will be used)`);
}
await writeFile('public/cars/credits.json', JSON.stringify(credits, null, 2));
console.log('Done. Photo credits saved to public/cars/credits.json');
