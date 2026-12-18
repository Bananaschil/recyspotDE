// Tell Bing (and Yandex, Seznam, Naver) which URLs changed, via IndexNow. Google does not use IndexNow.
// Usage after a deploy:  npm run indexnow            -> submits every URL in the live sitemap
//                        npm run indexnow -- /wertstoffhof/muenchen/   -> only these paths
import { SITE_URL, INDEXNOW_KEY as KEY } from '../src/config.mjs'; // KEY must match public/<KEY>.txt
const host = new URL(SITE_URL).host;
let urls = process.argv.slice(2).map((p) => new URL(p, SITE_URL).href);
if (!urls.length) {
  const xml = await (await fetch(new URL('/sitemap-0.xml', SITE_URL))).text();
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}
if (!urls.length) { console.error('No URLs to submit.'); process.exit(1); }
// Bing's endpoint; it shares submissions with the other IndexNow engines.
const res = await fetch(process.env.INDEXNOW_ENDPOINT || 'https://www.bing.com/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host, key: KEY, keyLocation: `${SITE_URL}/${KEY}.txt`, urlList: urls.slice(0, 10000) }),
});
console.log(`IndexNow: submitted ${urls.length} URLs for ${host} -> HTTP ${res.status} ${res.statusText}`);
if (res.status >= 400) process.exit(1);
