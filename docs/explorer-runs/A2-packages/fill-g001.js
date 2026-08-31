async (page) => {
  const RUN = "run=A2";
  const lyrics = `[Instrumental Intro: deep kick, wooden ticks]

[Drop: slow organic house, wooden percussion]

[Break: minor pad, kick thins]

[Drop 2: deeper kick, wood body]

[Outro: heat remains, percussion leaves]

[End]`;
  const style =
    "slow organic house instrumental at 112 BPM, deep round kick, wooden percussion with log drum woodblock and dry seed shaker, minor-key warm analog pad, dry close-miked heated indoor room mix";
  const exclude =
    "vocals, hummed melody, Ibiza festival house, EDM big room, trance, chillhop, lofi beat, solo piano, muted guitar lead, night-drive synthwave, tropical beach percussion";
  const title = "Heater Room";
  const submit = true;
  const weirdness = 35;
  const styleInfluence = 80;

  if (!page.url().includes(RUN)) {
    const target = page.context().pages().find((p) => p.url().includes(RUN));
    if (!target) return { ok: false, error: "no A2 tab", url: page.url() };
    await target.bringToFront();
    page = target;
  }
  if (!page.url().includes(RUN)) return { ok: false, error: "wrong tab", url: page.url() };

  await page.evaluate(() => {
    const overlay = document.getElementById("redeviation-bs-sidebar");
    if (overlay) overlay.style.display = "none";
    const write = [...document.querySelectorAll("[role=radio]")].find((el) => el.innerText.trim() === "Write");
    if (write && write.getAttribute("aria-checked") !== "true") write.click();
    const advanced = [...document.querySelectorAll("button")].find((el) => el.innerText.trim() === "Advanced");
    if (advanced && advanced.getAttribute("aria-pressed") !== "true") advanced.click();
  });
  await page.waitForTimeout(500);

  const lyricsBox = page.locator('[aria-label="Lyrics editor"]');
  if (await lyricsBox.count()) {
    await lyricsBox.click();
    await lyricsBox.fill(lyrics);
  }

  const filled = await page.evaluate(
    ({ style, exclude, title }) => {
      const setNative = (el, value) => {
        const proto = el.tagName === "TEXTAREA" ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        const setter = Object.getOwnPropertyDescriptor(proto, "value")?.set;
        el.focus();
        setter.call(el, value);
        el.dispatchEvent(new Event("input", { bubbles: true }));
        el.dispatchEvent(new Event("change", { bubbles: true }));
      };
      const instr = [...document.querySelectorAll("button")].find((el) => el.innerText.trim() === "Instrumental");
      if (instr) instr.click();
      const styleTa =
        [...document.querySelectorAll("textarea")].find((el) =>
          (el.getAttribute("placeholder") || "").toLowerCase().includes("retrowave")
        ) ||
        [...document.querySelectorAll("textarea")].find((el) =>
          (el.getAttribute("placeholder") || "").includes("bass didgeridoo")
        );
      if (!styleTa) return { ok: false, error: "no styles textarea" };
      setNative(styleTa, style);
      const excludeInp = document.querySelector('input[placeholder="Exclude styles"]');
      if (!excludeInp) return { ok: false, error: "no exclude" };
      setNative(excludeInp, exclude);
      const titleInp = [...document.querySelectorAll('input[placeholder="Song Title (Optional)"]')].find(
        (el) => el.offsetWidth > 200
      );
      if (!titleInp) return { ok: false, error: "no title" };
      setNative(titleInp, title);
      return { ok: true, styleVal: styleTa.value.slice(0, 90), excludeVal: excludeInp.value, titleVal: titleInp.value };
    },
    { style, exclude, title }
  );
  if (!filled.ok) return { ok: false, filled, url: page.url() };

  await page.evaluate(
    ({ weirdness, styleInfluence }) => {
      const setSlider = (label, percent) => {
        const el = document.querySelector(`[role=slider][aria-label="${label}"]`);
        if (!el) return false;
        const r = el.getBoundingClientRect();
        const x = r.left + Math.min(r.width - 2, Math.max(2, (percent / 100) * r.width));
        const y = r.top + r.height / 2;
        const opts = { clientX: x, clientY: y, bubbles: true, cancelable: true, view: window };
        el.dispatchEvent(new PointerEvent("pointerdown", opts));
        el.dispatchEvent(new MouseEvent("mousedown", opts));
        el.dispatchEvent(new PointerEvent("pointerup", opts));
        el.dispatchEvent(new MouseEvent("mouseup", opts));
        el.dispatchEvent(new MouseEvent("click", opts));
        return el.getAttribute("aria-valuenow");
      };
      return {
        weird: setSlider("Weirdness", weirdness),
        si: setSlider("Style Influence", styleInfluence),
      };
    },
    { weirdness, styleInfluence }
  );
  await page.waitForTimeout(400);

  const ready = await page.evaluate(() => {
    const overlay = document.getElementById("redeviation-bs-sidebar");
    if (overlay) overlay.style.display = "none";
    const create = document.querySelector('button[aria-label="Create song"]');
    const lyricsEditor = document.querySelector('[aria-label="Lyrics editor"]');
    return {
      href: location.href,
      lyricsLen: (lyricsEditor?.innerText || "").length,
      credits: document.querySelector('button[aria-label*="Credits"]')?.getAttribute("aria-label"),
      disabled: !!(create?.disabled || create?.getAttribute("aria-disabled") === "true"),
      text: create?.innerText,
      weird: document.querySelector('[role=slider][aria-label="Weirdness"]')?.getAttribute("aria-valuenow"),
      si: document.querySelector('[role=slider][aria-label="Style Influence"]')?.getAttribute("aria-valuenow"),
    };
  });

  if (!submit) return { ok: true, submitted: false, filled, ready };
  if (ready.disabled) return { ok: false, error: "create disabled", filled, ready };
  if (!ready.href.includes(RUN)) return { ok: false, error: "tab drifted", ready };

  await page.evaluate(() => document.querySelector('button[aria-label="Create song"]').click());
  await page.waitForTimeout(5000);
  const after = await page.evaluate(() => ({
    href: location.href,
    credits: document.querySelector('button[aria-label*="Credits"]')?.getAttribute("aria-label"),
    createText: document.querySelector('button[aria-label="Create song"]')?.innerText,
    createDisabled: !!(
      document.querySelector('button[aria-label="Create song"]')?.disabled ||
      document.querySelector('button[aria-label="Create song"]')?.getAttribute("aria-disabled") === "true"
    ),
    toast: [...document.querySelectorAll("[role=status], [role=alert]")]
      .map((e) => e.innerText.slice(0, 160))
      .slice(0, 6),
  }));
  return { ok: true, submitted: true, filled, ready, after };
}
