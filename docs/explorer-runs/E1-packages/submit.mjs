import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)(
  '/Users/wufei2/.nvm/versions/node/v24.15.0/lib/node_modules/@playwright/cli/node_modules/playwright'
);

const LOCK = '/Users/wufei2/github.com/wufei-png/suno/suno-band-manager-lab/docs/explorer-runs/playwright.lock';
const STALE_MS = 180_000;
const pkgPath = process.argv[2];
if (!pkgPath) {
  console.error('usage: node submit.mjs <package.json>');
  process.exit(2);
}
const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
const RUN = pkg.run;
if (!RUN) throw new Error('package missing run');
const resultPath = pkgPath.replace(/\.json$/, '-result.json');
if (fs.existsSync(resultPath)) throw new Error('refusing resubmit, result exists: ' + resultPath);

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}
function lockHolder() {
  try {
    return fs.readFileSync(LOCK, 'utf8').trim();
  } catch {
    return '';
  }
}
function lockAgeMs() {
  try {
    return Date.now() - fs.statSync(LOCK).mtimeMs;
  } catch {
    return Infinity;
  }
}

async function acquireLock() {
  for (let i = 0; i < 120; i++) {
    const holder = lockHolder();
    const age = lockAgeMs();
    const free = !holder || holder === RUN || holder === 'free' || age > STALE_MS;
    if (free) {
      fs.mkdirSync(path.dirname(LOCK), { recursive: true });
      fs.writeFileSync(LOCK, RUN);
      await sleep(200);
      if (lockHolder() === RUN) {
        console.log('LOCK acquired', RUN, 'prev=', holder || 'none', 'age_s=', Math.round(age / 1000));
        return;
      }
    }
    if (i % 4 === 0) console.log('LOCK wait', i, 'holder=', holder, 'age_s=', Math.round(age / 1000));
    await sleep(5000);
  }
  throw new Error('could not acquire playwright.lock');
}

function releaseLock() {
  try {
    if (lockHolder() === RUN) {
      fs.unlinkSync(LOCK);
      console.log('LOCK released');
    }
  } catch (e) {
    console.log('LOCK release', e.message);
  }
}

async function clickNamed(page, name) {
  await page.evaluate((n) => {
    const b = Array.from(document.querySelectorAll('button, [role=tab], [role=radio]')).find(
      (el) => (el.innerText || '').trim() === n
    );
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
    document.querySelectorAll('bookmark-sidebar-520byzx2kcu,.immersive-translate-popup').forEach((e) => e.remove());
    for (const el of document.querySelectorAll('[data-base-ui-portal], [id^="redeviation"]')) {
      el.style.display = 'none';
    }
    for (const b of document.querySelectorAll('button')) {
      const t = (b.getAttribute('aria-label') || '') + ' ' + (b.innerText || '');
      if (/close|dismiss/i.test(t) && b.getBoundingClientRect().width > 0) b.click();
    }
  });
  await page.waitForTimeout(300);
}

async function getRunPage(browser) {
  const pages = browser.contexts().flatMap((c) => c.pages());
  let page = pages.find((p) => {
    try {
      return p.url().includes('suno.com/create') && p.url().includes(`run=${RUN}`);
    } catch {
      return false;
    }
  });
  if (!page) {
    page = pages.find((p) => {
      try {
        const u = p.url();
        return u.includes('suno.com/create') && !/run=/.test(u);
      } catch {
        return false;
      }
    });
    if (page) {
      await page.goto(`https://suno.com/create?wid=default&run=${RUN}`, {
        waitUntil: 'domcontentloaded',
        timeout: 60000,
      });
      await page.waitForTimeout(1500);
      console.log('navigated untagged create tab to', RUN);
    }
  }
  if (!page) {
    const tagged = pages.find((p) => {
      try {
        return p.url().includes('suno.com/create');
      } catch {
        return false;
      }
    });
    if (tagged) {
      page = tagged;
      await page.goto(`https://suno.com/create?wid=default&run=${RUN}`, {
        waitUntil: 'domcontentloaded',
        timeout: 60000,
      });
      await page.waitForTimeout(1500);
      console.log('retargeted create tab to', RUN);
    }
  }
  if (!page) {
    const ctx = browser.contexts()[0];
    if (!ctx) throw new Error('no browser context');
    page = await ctx.newPage();
    await page.goto(`https://suno.com/create?wid=default&run=${RUN}`, {
      waitUntil: 'domcontentloaded',
      timeout: 60000,
    });
    await page.waitForTimeout(2500);
    console.log('opened', RUN, 'tab in logged-in Chrome');
  }
  if (!page.url().includes(`run=${RUN}`)) throw new Error(`refusing non-${RUN} tab: ` + page.url());
  await page.bringToFront();
  await page.locator('[aria-label="Lyrics editor"]').first().waitFor({ timeout: 25000 });
  await page.waitForTimeout(400);
  return page;
}

async function readState(page) {
  return page.evaluate(() => {
    const slider = (l) => document.querySelector(`[role="slider"][aria-label="${l}"]`)?.getAttribute('aria-valuenow');
    const styleBox = Array.from(document.querySelectorAll('textarea')).find(
      (el) => (el.getAttribute('placeholder') || '').includes(',') && el.getAttribute('aria-label') !== 'Cowriter prompt'
    );
    return {
      url: location.href,
      credits: document.querySelector('button[aria-label*="Credits remaining"]')?.getAttribute('aria-label'),
      title: Array.from(document.querySelectorAll('input[placeholder="Song Title (Optional)"]')).map((i) => i.value),
      lyricsHas: (document.querySelector('[aria-label="Lyrics editor"]')?.innerText || '').length,
      lyricsHead: (document.querySelector('[aria-label="Lyrics editor"]')?.innerText || '').slice(0, 80),
      style: styleBox?.value || '',
      exclude: document.querySelector('input[placeholder="Exclude styles"]')?.value || '',
      duration: document.querySelector('input[aria-label="Duration"]')?.value,
      weirdness: slider('Weirdness'),
      styleInf: slider('Style Influence'),
      audio: document.querySelector('button[aria-label*="Change condition type"]')?.getAttribute('aria-label') || null,
      createDisabled: document.querySelector('button[aria-label="Create song"]')?.disabled,
    };
  });
}

let held = false;
try {
  await acquireLock();
  held = true;
  const browser = await chromium.connectOverCDP('http://127.0.0.1:9222', { timeout: 120000 });
  const page = await getRunPage(browser);
  console.log('PAGE', page.url());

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
    await clickNamed(page, 'Write');
  } catch (e) {
    console.log('Write', e.message);
  }
  await page.waitForTimeout(250);
  try {
    await clickNamed(page, 'v5.5');
  } catch (e) {
    console.log('v5.5', e.message);
  }
  await page.keyboard.press('Escape').catch(() => {});
  await page.waitForTimeout(250);
  if (!(await page.evaluate(() => !!document.querySelector('input[placeholder="Exclude styles"]')))) {
    try {
      await clickNamed(page, 'More Options');
    } catch (e) {
      console.log('More Options', e.message);
    }
    await page.waitForTimeout(300);
  }

  const editor = page.locator('[aria-label="Lyrics editor"]').first();
  await editor.click({ timeout: 15000 });
  await page.keyboard.press('Meta+A');
  await page.keyboard.insertText(pkg.lyrics);
  console.log('lyrics', pkg.lyrics.length);

  await page.evaluate(
    ({ style, exclude, title }) => {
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
    },
    { style: pkg.style, exclude: pkg.exclude, title: pkg.title }
  );

  if (pkg.vocal) {
    try {
      await clickNamed(page, pkg.vocal);
    } catch (e) {
      console.log('vocal', e.message);
    }
  }
  if (pkg.duration) {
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
  }
  await setSliderKeys(page, 'Weirdness', pkg.weirdness);
  await setSliderKeys(page, 'Style Influence', pkg.style_influence);

  if (!page.url().includes(`run=${RUN}`)) throw new Error(`tab drifted off ${RUN}: ` + page.url());

  const pre = await readState(page);
  console.log('PRE', JSON.stringify(pre));
  const titleOk = (pre.title || []).includes(pkg.title);
  const styleOk = (pre.style || '').startsWith(pkg.style.slice(0, 24));
  const lyricsOk = pre.lyricsHas > 20;
  if (!titleOk || !styleOk || !lyricsOk || pre.createDisabled) {
    throw new Error('form not ready: ' + JSON.stringify({ titleOk, styleOk, lyricsOk, pre }));
  }
  if (pre.audio) throw new Error('unexpected audio attached: ' + pre.audio);

  const respP = page.waitForResponse(
    (r) => /suno\.com\/api/.test(r.url()) && r.request().method() === 'POST' && /generate/i.test(r.url()),
    { timeout: 45000 }
  );
  await page.evaluate(() => {
    const b = document.querySelector('button[aria-label="Create song"]');
    if (!b) throw new Error('no Create song');
    if (b.disabled) throw new Error('Create song disabled');
    b.scrollIntoView({ block: 'center' });
    b.click();
  });
  const resp = await respP;
  const body = await resp.text();
  if (resp.status() !== 200) throw new Error('generate ' + resp.status() + ' ' + body.slice(0, 400));
  const parsed = JSON.parse(body);
  const clips = (parsed.clips || []).map((c) => ({ id: c.id, title: c.title, status: c.status }));
  const out = {
    id: pkg.id || path.basename(pkgPath, '.json'),
    identity: pkg.identity || null,
    title: pkg.title,
    hypothesis: pkg.hypothesis || null,
    batch: parsed.id,
    clips,
    clip_ids: clips.map((c) => c.id).filter(Boolean),
    status: resp.status(),
    creditsBefore: pre.credits,
    url: page.url(),
    transport: 'playwright',
  };
  fs.writeFileSync(resultPath, JSON.stringify(out, null, 2) + '\n');
  console.log('CREATE', JSON.stringify(out));
  if (!page.url().includes(`run=${RUN}`)) {
    await page.goto(`https://suno.com/create?wid=default&run=${RUN}`, {
      waitUntil: 'domcontentloaded',
      timeout: 60000,
    });
    console.log('restored', RUN, 'url', page.url());
  }
} finally {
  if (held) releaseLock();
}
process.exit(0);
