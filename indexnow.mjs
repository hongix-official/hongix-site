// Tell IndexNow search engines (Bing, Yandex, Naver, Seznam…) that pages changed.
// Run after a deploy is live: `npm run indexnow` submits every sitemap URL;
// `npm run indexnow -- / /work/` submits only the paths given. Google does not use IndexNow.
// The key is public by design: it is served at https://hongix.com/<key>.txt.
const HOST = 'hongix.com';
const KEY = '4f4df8d972e3b926ca1840477acb8245';

const args = process.argv.slice(2);
let urlList;
if (args.length) urlList = args.map((p) => new URL(p, `https://${HOST}`).href);
else {
const sitemap = await (await fetch(`https://${HOST}/sitemap.xml?v=${Date.now()}`)).text();
urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}
if (!urlList.length) throw new Error('No URLs found in the live sitemap');

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow: ${res.status} ${res.statusText} for ${urlList.length} URLs`);
if (res.status >= 300) { console.log(await res.text()); process.exit(1); }
