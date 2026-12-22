// Noorliummi Island: the prayer alerts, end to end in a real browser, on a fake clock and made-up prayer times.
// No network, no real data: the island page is served from a built copy of the pages, the bridge is faked.
//
//   node nova-next/tests/prayer-alerts.mjs <pages dir> [chrome path]
//
// <pages dir>: the island's pages as the app serves them (the repo's root files with nova-next/pages laid over
// them and nova-assets' patches applied: target/.../nova-assets-*/out/patched over a copy of the repo).
// Needs puppeteer-core (npm i puppeteer-core) and Chrome. Checks, for the made-up Dhuhr at 12:00:
//   10 minutes before: «الظهر بعد 10 دقائق»; at 12:00: the spoken call sounds/call-dhuhr.mp3 and the
//   island:adhan event; 15 minutes after (iqama 15): «إقامة صلاة الظهر»; with prayerCall off, the Asr
//   alert is a chime, not the call; an old adhanSound "on" does not stop the call, only adhanManual does;
//   with the alerts switched off, no toast.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer-core';

const root = path.resolve(process.argv[2] || '.');
const chrome = process.argv[3] || process.env.CHROME || '/usr/bin/google-chrome';
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.mp3': 'audio/mpeg', '.ttf': 'font/ttf', '.png': 'image/png' };
const server = http.createServer((q, r) => {
  const f = path.join(root, decodeURIComponent(new URL(q.url, 'http://x').pathname));
  if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; }
  r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(r);
}).listen(0, '127.0.0.1');
await new Promise((ok) => server.once('listening', ok));
const base = `http://127.0.0.1:${server.address().port}/`;

const DAY = '2026-12-20';
const at = (hm) => new Date(`${DAY}T${hm}:00`).getTime();
const times = { fajr: '05:00', sunrise: '06:20', dhuhr: '12:00', asr: '15:00', maghrib: '17:30', isha: '19:00' };
const prayer = { city: 'مدينة تجريبية', today: { date: DAY, tz: '', method: 'تجريبي', hijri: '', hijriMonth: 6, times },
  tomorrow: { date: '2026-12-21', times } };
const features = { prayerAlerts: true, prayerSoonMin: 10, iqamaAfter: 15, prayerCall: true, adhanSound: true, adhanManual: false, novaPrayer: false, theme: 'noor' };

const browser = await puppeteer.launch({ executablePath: chrome, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
const page = await browser.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
await page.evaluateOnNewDocument((start, preload) => {
  const Real = Date; let off = start - Real.now();
  window.__setNow = (ms) => { off = ms - Real.now(); };
  window.Date = class extends Real {
    constructor(...a) { if (a.length) super(...a); else super(Real.now() + off); }
    static now() { return Real.now() + off; }
  };
  window.__log = [];
  const listen = {}; window.__listen = listen;
  const ipc = { send: (ch, a) => window.__log && window.__log.push(['send', ch, a]), invoke: () => Promise.resolve([]), on: (ch, cb) => { (listen[ch] = listen[ch] || []).push(cb); } };
  window.require = () => ({ contextBridge: { exposeInMainWorld: (n, o) => { window[n] = o; } }, ipcRenderer: ipc });
  new Function(preload)();
  HTMLMediaElement.prototype.play = function () { window.__log.push(['play', String(this.src).split('/').pop()]); return Promise.resolve(); };
  window.addEventListener('island:adhan', (e) => window.__log.push(['adhan', e.detail.prayer]));
}, at('11:49'), fs.readFileSync(path.join(root, 'preload.js'), 'utf8'));
await page.goto(base + 'index.html', { waitUntil: 'load' });
await page.evaluate(() => {
  const real = window.showToast;
  window.showToast = (kind, label, ...rest) => { window.__log.push(['toast', kind, label]); return real?.(kind, label, ...rest); };
});
const send = (ch, v) => page.evaluate((c, x) => (window.__listen[c] || []).forEach((f) => f({}, x)), ch, v);
await send('features', features);
await send('prayer', prayer);
const step = async (hm, sec = 5) => {
  await page.evaluate(() => { window.__log.length = 0; });
  await page.evaluate((t) => window.__setNow(t), at(hm) + sec * 1000);
  await new Promise((r) => setTimeout(r, 1600));
  return page.evaluate(() => window.__log.slice());
};

const results = [];
const check = (name, ok, log) => results.push({ name, ok: !!ok, log });
let log = await step('11:50');
check('10 minutes before: «الظهر بعد 10 دقائق»', log.some(([a, k, l]) => a === 'toast' && k === 'prayer-soon' && /الظهر بعد 10 دقائق/.test(l)), log);
log = await step('12:00');
check('at the time: the spoken call for Dhuhr (an old adhanSound "on" no longer wins)', log.some(([a, f]) => a === 'play' && f === 'call-dhuhr.mp3'), log);
check('at the time: island:adhan for dhuhr', log.some(([a, k]) => a === 'adhan' && k === 'dhuhr'), log);
log = await step('12:15');
check('iqama 15: «إقامة صلاة الظهر»', log.some(([a, , l]) => a === 'toast' && /إقامة صلاة الظهر/.test(l)), log);
await send('features', { ...features, adhanManual: true });
log = await step('15:00');
check('adhan turned on by hand: no spoken call for Asr', !log.some(([a, f]) => a === 'play' && /^call-/.test(f)), log);
await send('features', { ...features, prayerCall: false });
log = await step('17:30');
check('prayerCall off: no spoken call at Maghrib', !log.some(([a, f]) => a === 'play' && /^call-/.test(f)), log);
check('prayerCall off: the Maghrib alert still shows', log.some(([a, k]) => a === 'toast' && k === 'prayer'), log);
await send('features', { ...features, prayerAlerts: false });
log = await step('19:00');
check('alerts off: no toast at Isha', !log.some(([a]) => a === 'toast'), log);
check('alerts off: island:adhan still fires (the adhan sound has its own switch)', log.some(([a, k]) => a === 'adhan' && k === 'isha'), log);
// a city guessed from the internet address is marked and opens Settings on the city search
await send('features', features);
await send('prayer', { ...prayer, city: 'Riyadh', guessed: true });
await page.evaluate(() => { window.__log.length = 0; });
await new Promise((r) => setTimeout(r, 1300));
const city = await page.evaluate(() => { const e = document.querySelector('#pr-city'); e.click(); return { text: e.textContent, guessed: e.classList.contains('pr-guessed') }; });
log = await page.evaluate(() => window.__log.slice());
check('guessed city: marked «تقريبي»', city.guessed && /تقريبي/.test(city.text), city);
check('guessed city: a click opens Settings on «general»', log.some(([a, ch, arg]) => a === 'send' && ch === 'open-settings' && arg === 'general'), log);
await send('prayer', { ...prayer, city: 'الدمام' });
await new Promise((r) => setTimeout(r, 1300));
const city2 = await page.evaluate(() => { const e = document.querySelector('#pr-city'); return { text: e.textContent, guessed: e.classList.contains('pr-guessed') }; });
check('chosen city: no «تقريبي»', !city2.guessed && !/تقريبي/.test(city2.text), city2);
check('no page errors', errors.length === 0, errors);

await browser.close();
server.close();
for (const r of results) console.log(`${r.ok ? 'ok  ' : 'FAIL'} ${r.name}${r.ok ? '' : '  ' + JSON.stringify(r.log)}`);
const failed = results.filter((r) => !r.ok).length;
console.log(`${results.length - failed}/${results.length} passed`);
process.exit(failed ? 1 : 0);
