import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)(
  '/Users/wufei2/.nvm/versions/node/v24.15.0/lib/node_modules/@playwright/cli/node_modules/playwright'
);

const RUN = 'C2';
const DIR = path.dirname(new URL(import.meta.url).pathname);
const pkgPath = process.argv[2] || path.join(DIR, 'p001.json');
const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
const outPath = pkgPath.replace(/\.json$/, '-result.json');

async function getC2Page(browser) {
  const pages = browser.contexts().flatMap((c) => c.pages());
  const page = pages.find((p) => {
    try {
      return p.url().includes('suno.com/create') && p.url().includes(`run=${RUN}`);
    } catch {
      return false;
    }
  });
  if (!page) throw new Error(`no create tab with run=${RUN}`);
  if (!page.url().includes(`run=${RUN}`)) throw new Error('refusing non-C2 tab: ' + page.url());
  await page.bringToFront();
  return page;
}

async function clickNamed(page, name) {
  await page.evaluate((n) => {
    const b = Array.from(document.querySelectorAll('button')).find((el) => el.innerText.trim() === n);
    if (!b) throw new Error('missing button ' + n);
    b.scrollIntoView({ block: 'center' });
    b.click();
  }, name);
  await page.waitForTimeout(350);
}

async function setSliderKeys(page, label, value) {
  await page.evaluate((l) => {
    const el = document.querySelector(`[role="slider"][aria-label="${l}"]`);
    if (!el) throw new Error('missing slider ' + l);
    el.scrollIntoView({ block: 'center' });
    el.focus();
  }, label);
  await page.waitForTimeout(150);
  const before = Number(
    await page.evaluate(
      (l) => document.querySelector(`[role="slider"][aria-label="${l}"]`)?.getAttribute('aria-valuenow'),
      label
    )
  );
  const steps = value - before;
  const key = steps >= 0 ? 'ArrowRight' : 'ArrowLeft';
  for (let i = 0; i < Math.abs(steps); i++) await page.keyboard.press(key);
  const now = Number(
    await page.evaluate(
      (l) => document.querySelector(`[role="slider"][aria-label="${l}"]`)?.getAttribute('aria-valuenow'),
      label
    )
  );
  console.log('slider', label, before, '->', now);
  return now;
}

async function dismissToasts(page) {
  await page.keyboard.press('Escape').catch(() => {});
  await page.waitForTimeout(200);
  await page.evaluate(() => {
    const overlay = document.getElementById('redeviation-bs-sidebar');
    if (overlay) overlay.style.display = 'none';
    for (const b of document.querySelectorAll('button')) {
      const t = (b.getAttribute('aria-label') || '') + ' ' + (b.innerText || '');
      if (/close|dismiss/i.test(t) && b.getBoundingClientRect().width > 0) b.click();
    }
  });
  await page.waitForTimeout(300);
}

async function readState(page) {
  return page.evaluate(() => {
    const slider = (l) => document.querySelector(`[role="slider"][aria-label="${l}"]`)?.getAttribute('aria-valuenow');
    const styleBox = Array.from(document.querySelectorAll('textarea')).find(
      (el) => (el.getAttribute('placeholder') || '').includes(',') && el.getAttribute('aria-label') !== 'Cowriter prompt'
    );
    const female = Array.from(document.querySelectorAll('button')).find((b) => b.innerText.trim() === 'Female');
    const male = Array.from(document.querySelectorAll('button')).find((b) => b.innerText.trim() === 'Male');
    return {
      url: location.href,
      credits: document.querySelector('button[aria-label*="Credits remaining"]')?.getAttribute('aria-label'),
      title: Array.from(document.querySelectorAll('input[placeholder="Song Title (Optional)"]')).map((i) => i.value),
      lyricsHas: (document.querySelector('[aria-label="Lyrics editor"]')?.innerText || '').length,
      style: styleBox?.value || '',
      exclude: document.querySelector('input[placeholder="Exclude styles"]')?.value || '',
      duration: document.querySelector('input[aria-label="Duration"]')?.value,
      durationSlider: slider('Duration'),
      weirdness: slider('Weirdness'),
      styleInf: slider('Style Influence'),
      femaleSel: !!female?.className?.includes('standard-legacy'),
      maleSel: !!male?.className?.includes('standard-legacy'),
      createDisabled: document.querySelector('button[aria-label="Create song"]')?.disabled,
    };
  });
}

const browser = await chromium.connectOverCDP('http://127.0.0.1:9222');
const page = await getC2Page(browser);
if (!page.url().includes(`run=${RUN}`)) throw new Error('refusing non-C2 tab: ' + page.url());

await dismissToasts(page);
await page.keyboard.press('Escape').catch(() => {});
await page.evaluate(() => document.querySelector('button[aria-label="Clear all form inputs"]')?.click());
await page.waitForTimeout(500);
const confirm = page.getByRole('button', { name: /^Confirm$/i });
if (await confirm.count()) {
  await confirm.last().click();
  await page.waitForTimeout(800);
}

try {
  await clickNamed(page, 'Advanced');
} catch (e) {
  console.log('Advanced', e.message);
}
await page.waitForTimeout(400);
try {
  await clickNamed(page, 'v5.5');
} catch (e) {
  console.log('v5.5', e.message);
}
try {
  await clickNamed(page, 'Write');
} catch (e) {
  console.log('Write', e.message);
}
await page.waitForTimeout(300);

const editor = page.locator('[aria-label="Lyrics editor"]').first();
await editor.click({ timeout: 8000 });
await page.keyboard.press('Meta+A');
await page.keyboard.insertText(pkg.lyrics);
console.log('lyrics', pkg.lyrics.length);

await page.evaluate(({ style, exclude, title }) => {
  const setVal = (el, value) => {
    const proto = el.tagName === 'TEXTAREA' ? window.HTMLTextAreaElement.prototype : window.HTMLInputElement.prototype;
    Object.getOwnPropertyDescriptor(proto, 'value').set.call(el, value);
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
  };
  const styleBox = Array.from(document.querySelectorAll('textarea')).find((el) => {
    const r = el.getBoundingClientRect();
    const ph = el.getAttribute('placeholder') || '';
    return r.x < 700 && r.width > 200 && ph.includes(',') && el.getAttribute('aria-label') !== 'Cowriter prompt';
  });
  if (!styleBox) throw new Error('no style box');
  setVal(styleBox, style);
  const excludeBox = document.querySelector('input[placeholder="Exclude styles"]');
  if (excludeBox) setVal(excludeBox, exclude);
  for (const el of document.querySelectorAll('input[placeholder="Song Title (Optional)"]')) setVal(el, title);
}, { style: pkg.style, exclude: pkg.exclude, title: pkg.title });

await clickNamed(page, pkg.vocal || 'Female');
await clickNamed(page, 'Custom');
await page.waitForTimeout(700);
if (!(await page.evaluate(() => !!document.querySelector('[role="slider"][aria-label="Duration"], input[aria-label="Duration"]')))) {
  await clickNamed(page, 'Custom');
  await page.waitForTimeout(800);
}

await page.evaluate((dur) => {
  const el = document.querySelector('input[aria-label="Duration"]');
  if (!el) return;
  el.scrollIntoView({ block: 'center' });
  Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set.call(el, dur);
  el.dispatchEvent(new Event('input', { bubbles: true }));
  el.dispatchEvent(new Event('change', { bubbles: true }));
}, pkg.duration);
await page.locator('input[aria-label="Duration"]').first().press('Enter', { force: true }).catch(() => {});
await page.waitForTimeout(300);
if (await page.evaluate(() => !!document.querySelector('[role="slider"][aria-label="Duration"]'))) {
  await setSliderKeys(page, 'Duration', pkg.duration_seconds);
}
await setSliderKeys(page, 'Weirdness', pkg.weirdness);
await setSliderKeys(page, 'Style Influence', pkg.style_influence);

if (!page.url().includes(`run=${RUN}`)) throw new Error('tab drifted off C2: ' + page.url());

const pre = await readState(page);
console.log('PRE', JSON.stringify(pre));
const titleOk = (pre.title || []).includes(pkg.title);
const styleOk = (pre.style || '').startsWith(pkg.style.slice(0, 24));
const lyricsOk = pre.lyricsHas > 20;
if (!titleOk || !styleOk || !lyricsOk || pre.createDisabled) {
  throw new Error('form not ready: ' + JSON.stringify({ titleOk, styleOk, lyricsOk, pre }));
}

const respP = page.waitForResponse(
  (r) => /suno\.com\/api/.test(r.url()) && r.request().method() === 'POST' && /generate/i.test(r.url()),
  { timeout: 45000 }
);
await page.evaluate(() => {
  const b = document.querySelector('button[aria-label="Create song"]');
  if (!b) throw new Error('no Create song');
  b.scrollIntoView({ block: 'center' });
  b.click();
});
const resp = await respP;
const body = await resp.text();
if (resp.status() !== 200) throw new Error('generate ' + resp.status() + ' ' + body.slice(0, 400));
const parsed = JSON.parse(body);
const clips = (parsed.clips || []).map((c) => ({ id: c.id, title: c.title, status: c.status }));
const out = {
  id: pkg.id,
  batch: parsed.id,
  clips,
  status: resp.status(),
  creditsBefore: pre.credits,
  url: page.url(),
};
fs.writeFileSync(outPath, JSON.stringify(out, null, 2));
console.log('CREATE', JSON.stringify(out));
process.exit(0);
