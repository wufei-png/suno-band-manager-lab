import { chromium } from '/Users/wufei2/.nvm/versions/node/v24.15.0/lib/node_modules/@playwright/cli/node_modules/playwright/index.mjs';
import fs from 'fs';

const AUDIO = '/Users/wufei2/Music/ai_music-reference-corpus/media/bilibili/BV1YP4y1p78Q/source.m4a';
const RESULT = '/Users/wufei2/github.com/wufei-png/suno/suno-band-manager-lab/docs/explorer-runs/N8-packages/p001-result.json';
if (fs.existsSync(RESULT)) throw new Error('refusing resubmit, result exists');

const browser = await chromium.connectOverCDP('http://127.0.0.1:9222');
const page = browser.contexts().flatMap((c) => c.pages()).find((p) => p.url().includes('suno.com/create') && p.url().includes('run=N8'));
if (!page) throw new Error('no N8 create tab');

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

await page.evaluate(() => {
  const overlay = document.getElementById('redeviation-bs-sidebar');
  if (overlay) overlay.style.display = 'none';
});

let compass = { mode: 'skipped' };
const input = page.locator('input[type=file][accept*="audio"]').first();
try {
  await input.setInputFiles(AUDIO);
  compass = { mode: 'files-set' };
} catch (e) {
  compass = { mode: 'set-files-failed', error: String(e.message || e) };
}

if (compass.mode === 'files-set') {
  for (let i = 0; i < 40; i++) {
    await sleep(500);
    const st = await page.evaluate(() => {
      const body = document.body.innerText || '';
      return {
        existing: /existing recording/i.test(body) || /This audio matches/i.test(body) || /already (been )?uploaded/i.test(body),
        uploading: /Uploading Clip/i.test(body),
        hasInspo: /Inspo/i.test(body),
        hasCover: /\bCover\b/.test(body),
        condition: document.querySelector('button[aria-label*="Change condition type"]')?.getAttribute('aria-label') || null,
        toast: [...document.querySelectorAll('[role=status], [role=alert]')].map((e) => (e.innerText || '').slice(0, 220)).filter(Boolean).slice(0, 6),
      };
    });
    if (i % 4 === 0) console.log('AUDIO poll', i, JSON.stringify(st));
    if (st.existing) {
      await page.evaluate(() => {
        const b = [...document.querySelectorAll('button')].find((el) => /^(Cancel|Close|OK|Got it)$/i.test((el.innerText || '').trim()));
        if (b) b.click();
        const x = document.querySelector('[aria-label="Close"], [aria-label="Dismiss"]');
        if (x) x.click();
      });
      compass = { mode: 'existing-recording', st };
      break;
    }
    if (st.condition || (st.hasInspo && st.hasCover && !st.uploading && i > 3)) {
      await page.evaluate(() => {
        const full = [...document.querySelectorAll('button, [role=radio], [role=option]')].find((el) => /Full Song/i.test(el.innerText || ''));
        if (full) full.click();
        const inspo = [...document.querySelectorAll('button, [role=radio], [role=option], [role=tab]')].find((el) => /Inspo/i.test((el.innerText || '') + (el.getAttribute('aria-label') || '')));
        if (inspo) inspo.click();
        const cont = [...document.querySelectorAll('button')].find((el) => /^Continue$/i.test((el.innerText || '').trim()));
        if (cont) cont.click();
      });
      compass = { mode: 'attached', st };
      break;
    }
    if (i === 39) {
      await page.evaluate(() => {
        const b = [...document.querySelectorAll('button')].find((el) => (el.innerText || '').trim() === 'Cancel');
        if (b) b.click();
      });
      compass = { mode: 'hung-cancelled', st };
    }
  }
}

console.log('COMPASS', JSON.stringify(compass));

if (compass.mode === 'attached') {
  const sl = page.locator('[role=slider][aria-label="Audio Influence"]');
  if (await sl.count()) {
    await sl.evaluate((el) => {
      let cur = el;
      for (let i = 0; i < 8 && cur; i++) {
        cur.style.setProperty('pointer-events', 'auto', 'important');
        cur = cur.parentElement;
      }
      el.focus();
    });
    const now = Number(await sl.getAttribute('aria-valuenow'));
    const steps = 22 - (Number.isFinite(now) ? now : 50);
    const key = steps >= 0 ? 'ArrowRight' : 'ArrowLeft';
    for (let i = 0; i < Math.abs(steps); i++) await page.keyboard.press(key);
  }
}

const pre = await page.evaluate(() => {
  const slider = (l) => document.querySelector(`[role=slider][aria-label="${l}"]`)?.getAttribute('aria-valuenow');
  return {
    url: location.href,
    credits: document.querySelector('button[aria-label*="Credits remaining"]')?.getAttribute('aria-label'),
    title: [...document.querySelectorAll('input[placeholder="Song Title (Optional)"]')].map((i) => i.value),
    lyricsHas: (document.querySelector('[aria-label="Lyrics editor"]')?.innerText || '').length,
    w: slider('Weirdness'),
    s: slider('Style Influence'),
    duration: document.querySelector('input[aria-label="Duration"]')?.value,
    audio: document.querySelector('button[aria-label*="Change condition type"]')?.getAttribute('aria-label') || null,
    createDisabled: document.querySelector('button[aria-label="Create song"]')?.disabled,
  };
});
console.log('PRE', JSON.stringify(pre));
if (pre.createDisabled) throw new Error('Create disabled ' + JSON.stringify(pre));
if (!(pre.title || []).includes('第八秒') || pre.lyricsHas < 80 || Number(pre.w) !== 63 || Number(pre.s) !== 78) {
  throw new Error('form drifted ' + JSON.stringify(pre));
}

const clips = [];
page.on('response', async (res) => {
  const url = res.url();
  if (!/suno\.com\/api/i.test(url) || !/generat/i.test(url)) return;
  try {
    const json = await res.json();
    if ((json.clips || []).some((c) => c.id)) clips.push({ status: res.status(), json });
  } catch {}
});

await page.evaluate(() => {
  const b = document.querySelector('button[aria-label="Create song"]');
  if (!b) throw new Error('no Create song');
  if (b.disabled) throw new Error('Create song disabled');
  b.scrollIntoView({ block: 'center' });
  b.click();
});

let parsed = null;
for (let i = 0; i < 50 && !parsed; i++) {
  await sleep(800);
  if (clips[0]?.json?.clips) parsed = clips[0];
}
if (!parsed) {
  const recovered = await page.evaluate(() => {
    const rows = [];
    for (const a of document.querySelectorAll("a[href*='/song/']")) {
      const id = (a.getAttribute('href') || '').match(/[0-9a-f-]{36}/i)?.[0];
      const title = (a.innerText || '').trim();
      if (id && title.includes('第八秒')) rows.push({ id, title, status: 'recovered-from-library' });
    }
    return rows.slice(0, 2);
  });
  if (recovered.length >= 2) parsed = { status: 200, json: { clips: recovered } };
}
if (!parsed) throw new Error('no generate clips');

const outClips = (parsed.json.clips || []).map((c) => ({ id: c.id, title: c.title, status: c.status }));
const out = {
  id: 'p001',
  identity: 'cctv-noir-duet',
  title: '第八秒',
  hypothesis: '男密说唱+女声短副歌；夜班监控新案；Custom 3:52；W63 SI78 Male；先试 Inspo AI22，拦住则纯提示词',
  batch: parsed.json.id || null,
  clips: outClips,
  clip_ids: outClips.map((c) => c.id).filter(Boolean),
  status: parsed.status,
  creditsBefore: pre.credits,
  url: pre.url,
  transport: 'playwright-cli+cdp',
  compass,
  audio: pre.audio,
  sliders: { weirdness: pre.w, style_influence: pre.s, duration: pre.duration },
};
if (!out.clip_ids.length) throw new Error('empty clips');
fs.writeFileSync(RESULT, JSON.stringify(out, null, 2) + '\n');
console.log('CREATE', JSON.stringify(out));
await page.evaluate(() => history.replaceState(null, '', '/create?wid=default&run=N8')).catch(() => {});
process.exit(0);
