import fs from 'fs';
import { setTimeout as sleep } from 'timers/promises';

const RUN = 'D2';
const pkg = JSON.parse(fs.readFileSync(new URL('./p001.json', import.meta.url), 'utf8'));

function cdpCall(ws, id, method, params = {}) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(`cdp timeout ${method}`)), 45000);
    const onMsg = (raw) => {
      let msg;
      try {
        msg = JSON.parse(raw.toString());
      } catch {
        return;
      }
      if (msg.id !== id) return;
      clearTimeout(timer);
      ws.removeEventListener('message', onMsg);
      if (msg.error) reject(new Error(`${method}: ${JSON.stringify(msg.error)}`));
      else resolve(msg.result);
    };
    ws.addEventListener('message', onMsg);
    ws.send(JSON.stringify({ id, method, params }));
  });
}

async function evaluate(ws, id, expression) {
  const result = await cdpCall(ws, id, 'Runtime.evaluate', {
    expression,
    awaitPromise: true,
    returnByValue: true,
  });
  if (result.exceptionDetails) {
    const t = result.exceptionDetails.exception?.description || JSON.stringify(result.exceptionDetails);
    throw new Error('evaluate: ' + t);
  }
  return result.result?.value;
}

async function main() {
  const targets = await fetch('http://127.0.0.1:9222/json/list').then((r) => r.json());
  const t = targets.find((x) => x.type === 'page' && x.url.includes('suno.com/create') && x.url.includes(`run=${RUN}`));
  if (!t) throw new Error('no D2 create tab');
  console.log('TAB', t.id, t.url);

  const ws = new WebSocket(t.webSocketDebuggerUrl);
  await new Promise((res, rej) => {
    ws.addEventListener('open', res);
    ws.addEventListener('error', () => rej(new Error('ws error')));
  });

  const pendingGenerate = [];
  ws.addEventListener('message', (raw) => {
    let msg;
    try {
      msg = JSON.parse(raw.toString());
    } catch {
      return;
    }
    if (msg.method === 'Network.responseReceived') {
      const { requestId, response } = msg.params;
      if (response.url.includes('suno.com') && /generate/i.test(response.url)) {
        pendingGenerate.push({ requestId, url: response.url, status: response.status });
      }
    }
  });

  let n = 1;
  await cdpCall(ws, n++, 'Runtime.enable');
  await cdpCall(ws, n++, 'Network.enable');
  await cdpCall(ws, n++, 'Page.bringToFront').catch(() => {});

  const payload = JSON.stringify({
    lyrics: pkg.lyrics,
    style: pkg.style,
    exclude: pkg.exclude,
    title: pkg.title,
    duration: pkg.duration,
    durationSeconds: pkg.duration_seconds,
    weirdness: pkg.weirdness,
    styleInfluence: pkg.style_influence,
  });

  const fillResult = await evaluate(
    ws,
    n++,
    `(() => {
      const pkg = ${payload};
      const clickName = (name) => {
        const b = Array.from(document.querySelectorAll('button')).find(el => el.innerText.trim() === name);
        if (b) { b.scrollIntoView({block:'center'}); b.click(); return true; }
        return false;
      };
      const setVal = (el, value) => {
        const proto = el.tagName === 'TEXTAREA' ? window.HTMLTextAreaElement.prototype : window.HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(proto, 'value').set.call(el, value);
        el.dispatchEvent(new Event('input', { bubbles: true }));
        el.dispatchEvent(new Event('change', { bubbles: true }));
      };
      document.querySelector('button[aria-label="Clear all form inputs"]')?.click();
      clickName('Advanced');
      clickName('Write');
      const editor = document.querySelector('[aria-label="Lyrics editor"]');
      if (!editor) throw new Error('no lyrics editor');
      editor.focus();
      document.execCommand('selectAll');
      const okInsert = document.execCommand('insertText', false, pkg.lyrics);
      if (!okInsert) {
        editor.innerText = pkg.lyrics;
        editor.dispatchEvent(new Event('input', { bubbles: true }));
      }
      const styleBox = Array.from(document.querySelectorAll('textarea')).find(el => {
        const r = el.getBoundingClientRect();
        const ph = el.getAttribute('placeholder') || '';
        return r.x < 700 && r.width > 200 && ph.includes(',') && el.getAttribute('aria-label') !== 'Cowriter prompt';
      });
      if (!styleBox) throw new Error('no style box');
      setVal(styleBox, pkg.style);
      const excludeBox = document.querySelector('input[placeholder="Exclude styles"]');
      if (excludeBox) setVal(excludeBox, pkg.exclude);
      for (const el of document.querySelectorAll('input[placeholder="Song Title (Optional)"]')) setVal(el, pkg.title);
      clickName('Male');
      clickName('Custom');
      const dur = document.querySelector('input[aria-label="Duration"]');
      if (dur) {
        setVal(dur, pkg.duration);
        dur.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
      }
      const btn = document.querySelector('button[aria-label="Create song"]');
      return {
        url: location.href,
        lyricsHas: (document.querySelector('[aria-label="Lyrics editor"]')?.innerText || '').length,
        style: styleBox.value.slice(0, 80),
        title: Array.from(document.querySelectorAll('input[placeholder="Song Title (Optional)"]')).map(i => i.value),
        duration: dur?.value || null,
        createDisabled: btn?.disabled ?? null,
        insert: okInsert,
      };
    })()`
  );
  console.log('FILL', JSON.stringify(fillResult));
  if (!String(fillResult?.url || '').includes('run=D2')) throw new Error('not on D2: ' + fillResult?.url);
  if (!fillResult?.lyricsHas || fillResult.lyricsHas < 20) throw new Error('lyrics empty');

  async function nudgeSlider(label, target) {
    await evaluate(
      ws,
      n++,
      `(() => {
        const el = document.querySelector('[role="slider"][aria-label="${label}"]');
        if (!el) throw new Error('missing slider ${label}');
        el.scrollIntoView({block:'center'});
        el.focus();
        return Number(el.getAttribute('aria-valuenow'));
      })()`
    );
    const read = () =>
      evaluate(
        ws,
        n++,
        `Number(document.querySelector('[role="slider"][aria-label="${label}"]')?.getAttribute('aria-valuenow'))`
      );
    let now = await read();
    const dir = target >= now ? 'ArrowRight' : 'ArrowLeft';
    const keyCode = dir === 'ArrowRight' ? 39 : 37;
    for (let i = 0; i < Math.abs(target - now); i++) {
      await cdpCall(ws, n++, 'Input.dispatchKeyEvent', {
        type: 'rawKeyDown',
        key: dir,
        code: dir,
        windowsVirtualKeyCode: keyCode,
      });
      await cdpCall(ws, n++, 'Input.dispatchKeyEvent', {
        type: 'keyUp',
        key: dir,
        code: dir,
        windowsVirtualKeyCode: keyCode,
      });
    }
    now = await read();
    console.log('slider', label, '->', now);
    return now;
  }

  if (await evaluate(ws, n++, `!!document.querySelector('[role="slider"][aria-label="Duration"]')`)) {
    await nudgeSlider('Duration', pkg.duration_seconds);
  }
  await nudgeSlider('Weirdness', pkg.weirdness);
  await nudgeSlider('Style Influence', pkg.style_influence);

  const pre = await evaluate(
    ws,
    n++,
    `(() => {
      const slider = (l) => document.querySelector('[role="slider"][aria-label="'+l+'"]')?.getAttribute('aria-valuenow');
      return {
        url: location.href,
        credits: document.querySelector('button[aria-label*="Credits remaining"]')?.getAttribute('aria-label'),
        createDisabled: document.querySelector('button[aria-label="Create song"]')?.disabled,
        weirdness: slider('Weirdness'),
        styleInf: slider('Style Influence'),
        duration: document.querySelector('input[aria-label="Duration"]')?.value,
      };
    })()`
  );
  console.log('PRE', JSON.stringify(pre));
  if (pre.createDisabled) throw new Error('Create song disabled');

  await evaluate(
    ws,
    n++,
    `(() => {
      const b = document.querySelector('button[aria-label="Create song"]');
      if (!b) throw new Error('no Create song');
      b.scrollIntoView({block:'center'});
      b.click();
      return true;
    })()`
  );

  let gen = null;
  for (let i = 0; i < 40; i++) {
    await sleep(400);
    if (pendingGenerate.length) {
      const hit = pendingGenerate[pendingGenerate.length - 1];
      try {
        const body = await cdpCall(ws, n++, 'Network.getResponseBody', { requestId: hit.requestId });
        const text = body.base64Encoded ? Buffer.from(body.body, 'base64').toString('utf8') : body.body;
        gen = { url: hit.url, status: hit.status, body: text.slice(0, 4000) };
        break;
      } catch (e) {
        console.log('body wait', e.message);
      }
    }
  }
  if (!gen) throw new Error('no generate network response');
  let parsed;
  try {
    parsed = JSON.parse(gen.body);
  } catch {
    parsed = { raw: gen.body };
  }
  const clips = (parsed.clips || []).map((c) => ({ id: c.id, title: c.title, status: c.status }));
  const out = { batch: parsed.id, clips, http: gen.status, creditsBefore: pre.credits, tab: t.url };
  fs.writeFileSync(new URL('./p001-result.json', import.meta.url), JSON.stringify(out, null, 2));
  console.log('CREATE', JSON.stringify(out));
  ws.close();
}

await main();
