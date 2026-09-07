import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';

const ROOT = '/Users/wufei2/github.com/wufei-png/suno/suno-band-manager-lab/docs/explorer-runs/HALL-packages';
const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'p002.json'), 'utf8'));
pkg.lyrics = fs.readFileSync(path.join(ROOT, pkg.lyrics_file), 'utf8').trimEnd();
pkg.style = fs.readFileSync(path.join(ROOT, pkg.style_file), 'utf8').trimEnd();
const resultPath = path.join(ROOT, 'p002-result.json');
if (fs.existsSync(resultPath)) throw new Error('refusing resubmit, result exists');

const RUN = 'HALL';
function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

class Cdp {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.ws = null;
    this.id = 0;
    this.pending = new Map();
    this.network = [];
  }
  async connect() {
    this.ws = new WebSocket(this.wsUrl);
    await new Promise((resolve, reject) => {
      this.ws.addEventListener('open', resolve);
      this.ws.addEventListener('error', reject);
    });
    this.ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.method === 'Network.responseReceived') {
        const url = msg.params?.response?.url || '';
        if (/suno\.com\/api/i.test(url) && /generat/i.test(url)) {
          this.network.push({ requestId: msg.params.requestId, url, status: msg.params.response.status });
        }
      }
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(JSON.stringify(msg.error)));
        else resolve(msg.result);
      }
    });
  }
  send(method, params = {}, timeoutMs = 25000) {
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
      setTimeout(() => {
        if (this.pending.has(id)) {
          this.pending.delete(id);
          reject(new Error('timeout ' + method));
        }
      }, timeoutMs);
    });
  }
  async evaluate(expression, awaitPromise = false) {
    const result = await this.send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise }, 90000);
    if (result.exceptionDetails) throw new Error('eval: ' + (result.exceptionDetails.text || JSON.stringify(result.exceptionDetails)));
    return result.result.value;
  }
  async clickCss(x, y) {
    await this.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y });
    await this.send('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', clickCount: 1 });
    await this.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', clickCount: 1 });
  }
  close() {
    try { this.ws.close(); } catch {}
  }
}

const tabs = await (await fetch('http://127.0.0.1:9222/json/list')).json();
const tab = tabs.find((t) => t.type === 'page' && (t.url || '').includes('run=HALL'));
if (!tab) throw new Error('no HALL tab');
const cdp = new Cdp(tab.webSocketDebuggerUrl);
await cdp.connect();
await cdp.send('Runtime.enable');
await cdp.send('Page.enable');
await cdp.send('Network.enable');

const dismissed = await cdp.evaluate(`(() => {
  const dlg = [...document.querySelectorAll('div')].find((el) => /Clear entire form\\?/i.test(el.innerText || ''));
  if (!dlg) return { found: false };
  const cancel = [...dlg.querySelectorAll('button')].find((b) => (b.innerText || '').trim() === 'Cancel');
  if (cancel) { cancel.click(); return { found: true, clicked: 'Cancel' }; }
  return { found: true, clicked: null, text: dlg.innerText.slice(0, 120) };
})()`);
console.log('DISMISS', JSON.stringify(dismissed));
await sleep(600);

const modalGone = await cdp.evaluate(`!/Clear entire form\\?/i.test(document.body.innerText)`);
console.log('modalGone', modalGone);
if (!modalGone) {
  await cdp.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27, nativeVirtualKeyCode: 27 });
  await cdp.send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27, nativeVirtualKeyCode: 27 });
  await sleep(400);
}

async function setSlider(label, value) {
  const target = Number(value);
  for (let attempt = 0; attempt < 8; attempt++) {
    const box = await cdp.evaluate(`(() => {
      const overlay = document.getElementById("redeviation-bs-sidebar");
      if (overlay) overlay.style.display = "none";
      document.querySelectorAll(".animate-slide-in-modal").forEach((el) => { if (/Clear entire form/.test(el.innerText||'')) el.style.display = "none"; });
      const el = document.querySelector('[role="slider"][aria-label="${label}"]');
      if (!el) return null;
      el.scrollIntoView({ block: "center" });
      const r = el.getBoundingClientRect();
      const x = r.x + Math.min(r.width - 2, Math.max(2, (${target} / 100) * r.width));
      const y = r.y + r.height / 2;
      const top = document.elementFromPoint(x, y);
      return {
        x: r.x, y: r.y, w: r.width, h: r.height,
        now: Number(el.getAttribute("aria-valuenow")),
        top: top?.getAttribute?.("aria-label") || top?.tagName,
        topClass: (top?.className || "").toString().slice(0, 60),
        clickX: x, clickY: y,
      };
    })()`);
    if (!box) throw new Error('missing ' + label);
    if (box.now === target) { console.log('slider', label, 'ok', box.now); return box.now; }
    console.log('slider try', label, JSON.stringify(box));
    if (/modal|fixed inset/i.test(box.topClass || '')) throw new Error('modal still covering ' + label + ' ' + box.topClass);
    await cdp.clickCss(box.clickX, box.clickY);
    await sleep(250);
    const now = Number(await cdp.evaluate(`document.querySelector('[role="slider"][aria-label="${label}"]')?.getAttribute("aria-valuenow")`));
    console.log('slider', label, box.now, '->', now, 'attempt', attempt);
    if (now === target) return now;
  }
  throw new Error('slider ' + label + ' would not reach ' + target);
}

await setSlider('Weirdness', pkg.weirdness);
await setSlider('Style Influence', pkg.style_influence);

const pre = await cdp.evaluate(`(() => {
  const slider = (l) => document.querySelector('[role="slider"][aria-label="'+l+'"]')?.getAttribute("aria-valuenow");
  const styleBox = [...document.querySelectorAll("textarea")].find((el) => (el.getAttribute("placeholder") || "").includes(",") && el.getAttribute("aria-label") !== "Cowriter prompt");
  const editor = document.querySelector('[aria-label="Lyrics editor"]');
  return {
    url: location.href,
    credits: document.querySelector('button[aria-label*="Credits remaining"]')?.getAttribute("aria-label"),
    title: [...document.querySelectorAll('input[placeholder="Song Title (Optional)"]')].map((i) => i.value),
    lyricsHas: (editor?.innerText || "").length,
    lyricsHead: (editor?.innerText || "").slice(0, 90),
    hasHook: /I don't call that name/.test(editor?.innerText || ""),
    style: styleBox?.value || "",
    exclude: document.querySelector('input[placeholder="Exclude styles"]')?.value || "",
    duration: document.querySelector('input[aria-label="Duration"]')?.value || null,
    weirdness: slider("Weirdness"),
    styleInf: slider("Style Influence"),
    audio: document.querySelector('button[aria-label*="Change condition type"]')?.getAttribute("aria-label") || null,
    createDisabled: document.querySelector('button[aria-label="Create song"]')?.disabled,
    clearDialog: /Clear entire form\\?/i.test(document.body.innerText),
  };
})()`);
console.log('PRE', JSON.stringify(pre));
if (!pre.hasHook) throw new Error('english lyrics missing');
if (!pre.style.startsWith('dark hip-hop sung in English')) throw new Error('style missing');
if (!(pre.title || []).includes(pkg.title)) throw new Error('title missing');
if (Number(pre.weirdness) !== pkg.weirdness || Number(pre.styleInf) !== pkg.style_influence) throw new Error('sliders not set ' + JSON.stringify(pre));
if (pre.createDisabled || pre.clearDialog || pre.audio) throw new Error('not ready ' + JSON.stringify(pre));

cdp.network = [];
await cdp.evaluate(`(() => {
  const b = document.querySelector('button[aria-label="Create song"]');
  if (!b || b.disabled) throw new Error('Create song blocked');
  b.scrollIntoView({ block: "center" });
  b.click();
})()`);

let parsed = null;
let hit = null;
let bodyText = '';
for (let i = 0; i < 50; i++) {
  await sleep(800);
  for (const n of cdp.network) {
    if (n._seen) continue;
    try {
      const body = await cdp.send('Network.getResponseBody', { requestId: n.requestId });
      let text = body.body || '';
      if (body.base64Encoded) text = Buffer.from(text, 'base64').toString('utf8');
      n._seen = true;
      const p = JSON.parse(text);
      if (n.status !== 200) throw new Error('generate ' + n.status + ' ' + text.slice(0, 400));
      if ((p.clips || []).some((c) => c.id)) {
        hit = n;
        parsed = p;
        bodyText = text;
        break;
      }
    } catch (e) {
      if (String(e.message).startsWith('generate ')) throw e;
    }
  }
  if (parsed) break;
}
if (!parsed) throw new Error('no generate clips ' + bodyText.slice(0, 400));
const clips = (parsed.clips || []).map((c) => ({ id: c.id, title: c.title, status: c.status }));
const out = {
  id: pkg.id,
  identity: pkg.identity,
  title: pkg.title,
  hypothesis: pkg.hypothesis,
  batch: parsed.id,
  clips,
  clip_ids: clips.map((c) => c.id).filter(Boolean),
  status: hit.status,
  creditsBefore: pre.credits,
  url: pre.url,
  weirdness: pre.weirdness,
  style_influence: pre.styleInf,
  transport: 'playwright-cdp-page',
};
if (!out.clip_ids.length) throw new Error('empty clips');
fs.writeFileSync(resultPath, JSON.stringify(out, null, 2) + '\n');
console.log('CREATE', JSON.stringify(out));
cdp.close();
process.exit(0);
