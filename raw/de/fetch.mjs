// Fetch an official page and print readable text (tables kept as rows), for reading hours and fees.
// Usage: node raw/nl/fetch.mjs <url> [grep-regex] [context-lines]
const [url, pat, ctx = '6'] = process.argv.slice(2);
const res = await fetch(url, {
  headers: { 'User-Agent': 'RecyspotBot/1.0 (+https://recyspot.be/contact/)', 'Accept-Language': 'de-DE,de;q=0.9' },
  redirect: 'follow',
  signal: AbortSignal.timeout(30000),
});
let h = await res.text();
console.log(`# ${res.status} ${res.url}`);
h = h
  .replace(/<(script|style|noscript|svg|head)[\s\S]*?<\/\1>/gi, ' ')
  .replace(/<\/(td|th)>/gi, ' | ')
  .replace(/<(br|\/p|\/div|\/li|\/tr|\/h\d|\/table|\/dt|\/dd)[^>]*>/gi, '\n')
  .replace(/<h(\d)[^>]*>/gi, (m, n) => '\n' + '#'.repeat(+n) + ' ')
  .replace(/<li[^>]*>/gi, '- ')
  .replace(/<a [^>]*href="([^"]+)"[^>]*>/gi, (m, u) => (/^(https?:|\/)/.test(u) && !u.startsWith('#') ? `[${u}] ` : ''))
  .replace(/<[^>]+>/g, ' ')
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&euro;/g, '€').replace(/&#8364;/g, '€').replace(/&#039;|&#39;|&rsquo;/g, "'").replace(/&quot;/g, '"').replace(/&ndash;|&#8211;/g, '–').replace(/&[a-z]+;/g, ' ')
  .split('\n').map((l) => l.replace(/[ \t]+/g, ' ').trim()).filter(Boolean);
let lines = h;
if (pat) {
  const re = new RegExp(pat, 'i'), keep = new Set(), c = +ctx;
  lines.forEach((l, i) => { if (re.test(l)) for (let j = Math.max(0, i - c); j <= Math.min(lines.length - 1, i + c); j++) keep.add(j); });
  lines = [...keep].sort((a, b) => a - b).map((i) => lines[i]);
}
console.log(lines.join('\n').slice(0, 12000));
