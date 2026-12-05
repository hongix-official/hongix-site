import { chromium } from 'playwright';
const b = await chromium.launch();
for (const w of [901, 960, 1000, 1060, 1140, 1200]) {
  const p = await b.newPage({ viewport: { width: w, height: 800 } });
  await p.goto('http://localhost:4179/', { waitUntil: 'networkidle' });
  const r = await p.evaluate(()=>{const h=document.querySelector('.hx-hdr .hx-container > div'); return [Math.round(h.scrollWidth - h.clientWidth), document.documentElement.scrollWidth - innerWidth]});
  console.log(w, r);
}
await b.close();
