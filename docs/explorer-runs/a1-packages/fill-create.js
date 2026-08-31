async (page) => {
  const RUN = "run=A1";
  const pkg = {
    title: "Terrace After Rain",
    weirdness: 42,
    styleInfluence: 74,
    durationSeconds: 200,
    instrumental: true,
    submit: true,
    lyrics: `[Instrumental Intro: warm sub, dry shaker, wet terrace air]

[Verse: muted guitar picks, four-on-the-floor]

[Chorus: groove sits, no lift, no vocals]

[Break: shaker and sub only]

[Chorus: guitar picks return]

[Outro: terrace air, fade]

[End]`,
    style: "organic house instrumental at 118 BPM, warm rounded analog sub bass, dry shaker as the groove skin, muted electric guitar pick harmonics close and short, wet stone terrace after rain, four-on-the-floor that sits not lifts, analog warmth, afternoon outdoor air, no vocals",
    exclude: "vocals, singing, choir, rap, Ibiza beach house, tropical house, sunset cocktail, chillhop, lo-fi hip hop, boom-bap, solo grand piano, night piano, night-drive, synthwave, EDM drop, big room, progressive trance, cinematic trailer, wooden log drum, heated indoor room",
  };

  const href = page.url();
  if (!href.includes(RUN)) {
    return { ok: false, error: "wrong tab " + href };
  }

  const before = await page.evaluate(() => {
    const overlay = document.getElementById("redeviation-bs-sidebar");
    if (overlay) overlay.style.display = "none";
    document.querySelectorAll("bookmark-sidebar-520byzx2kcu,.immersive-translate-popup").forEach((e) => e.remove());
    const credits = document.querySelector('button[aria-label*="Credits"]')?.getAttribute("aria-label");
    const create = document.querySelector('button[aria-label="Create song"]');
    return {
      href: location.href,
      credits,
      createDisabled: create?.disabled || create?.getAttribute("aria-disabled"),
    };
  });

  await page.evaluate(() => {
    const instrumental = [...document.querySelectorAll("[role=radio], button")].find(
      (el) => (el.innerText || "").trim() === "Instrumental"
    );
    if (instrumental) instrumental.click();
  });
  await page.waitForTimeout(500);

  const filled = await page.evaluate(
    ({ lyrics, style, exclude, title, durationSeconds, instrumental }) => {
      const setNative = (el, value) => {
        const proto = el.tagName === "TEXTAREA" ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        const setter = Object.getOwnPropertyDescriptor(proto, "value")?.set;
        el.focus();
        setter.call(el, value);
        el.dispatchEvent(new Event("input", { bubbles: true }));
        el.dispatchEvent(new Event("change", { bubbles: true }));
      };

      if (instrumental) {
        const inst = [...document.querySelectorAll("[role=radio], button")].find(
          (el) => (el.innerText || "").trim() === "Instrumental"
        );
        if (inst && inst.getAttribute("aria-checked") !== "true") inst.click();
      }

      const editor = document.querySelector('[aria-label="Lyrics editor"]');
      if (editor) {
        editor.focus();
        document.execCommand("selectAll", false, null);
        document.execCommand("insertText", false, lyrics);
      }

      const styleTa =
        [...document.querySelectorAll("textarea")].find((el) =>
          (el.getAttribute("placeholder") || "").toLowerCase().includes("retrowave")
        ) ||
        [...document.querySelectorAll("textarea")].find(
          (el) =>
            el.offsetHeight >= 80 &&
            el.getAttribute("aria-label") !== "Cowriter prompt" &&
            !(el.getAttribute("placeholder") || "").includes("Funny")
        );
      if (!styleTa) {
        return { ok: false, error: "no styles textarea", lyricsLen: (editor?.innerText || "").length };
      }
      setNative(styleTa, style);

      const excludeInp = document.querySelector('input[placeholder="Exclude styles"]');
      if (!excludeInp) return { ok: false, error: "no exclude" };
      setNative(excludeInp, exclude);

      const titleInp = [...document.querySelectorAll('input[placeholder="Song Title (Optional)"]')].find(
        (el) => el.offsetWidth > 200
      );
      if (!titleInp) return { ok: false, error: "no title" };
      setNative(titleInp, title);

      const more = [...document.querySelectorAll("[role=button], button")].find((b) =>
        (b.getAttribute("aria-label") || b.textContent || "").includes("More Options")
      );
      if (more && more.getAttribute("aria-expanded") === "false") more.click();

      const custom = [...document.querySelectorAll("button")].find((el) => el.innerText.trim() === "Custom");
      if (custom) custom.click();
      const dur = [...document.querySelectorAll("input[type=number]")].find(
        (el) => el.placeholder === "Auto" && el.max === "300"
      );
      if (dur) setNative(dur, String(durationSeconds));

      return {
        ok: true,
        lyricsLen: (editor?.innerText || "").length,
        styleVal: styleTa.value.slice(0, 90),
        excludeVal: excludeInp.value.slice(0, 80),
        titleVal: titleInp.value,
        durationVal: dur ? dur.value : null,
        instrumentalChecked: [...document.querySelectorAll("[role=radio]")].some(
          (el) => (el.innerText || "").trim() === "Instrumental" && el.getAttribute("aria-checked") === "true"
        ),
      };
    },
    {
      lyrics: pkg.lyrics,
      style: pkg.style,
      exclude: pkg.exclude,
      title: pkg.title,
      durationSeconds: pkg.durationSeconds,
      instrumental: pkg.instrumental,
    }
  );

  if (!filled.ok) return { ok: false, before, filled };

  await page.waitForTimeout(400);
  for (const [aria, percent] of [
    ["Weirdness", pkg.weirdness],
    ["Style Influence", pkg.styleInfluence],
  ]) {
    const box = await page.locator(`[role=slider][aria-label="${aria}"]`).boundingBox();
    if (!box) return { ok: false, error: "missing slider " + aria, before, filled };
    const x = box.x + Math.min(box.width - 2, Math.max(2, (percent / 100) * box.width));
    const y = box.y + box.height / 2;
    await page.mouse.click(x, y);
  }
  await page.waitForTimeout(400);

  const ready = await page.evaluate(() => {
    const overlay = document.getElementById("redeviation-bs-sidebar");
    if (overlay) overlay.style.display = "none";
    const create = document.querySelector('button[aria-label="Create song"]');
    return {
      disabled: !!(create?.disabled || create?.getAttribute("aria-disabled") === "true"),
      text: create?.innerText,
      href: location.href,
      credits: document.querySelector('button[aria-label*="Credits"]')?.getAttribute("aria-label"),
    };
  });

  if (!pkg.submit) return { ok: true, submitted: false, before, filled, ready };
  if (ready.disabled) return { ok: false, error: "create disabled", before, filled, ready };
  if (!ready.href.includes(RUN)) return { ok: false, error: "tab drifted before click", ready };

  await page.evaluate(() => {
    document.querySelector('button[aria-label="Create song"]').click();
  });
  await page.waitForTimeout(5000);

  const after = await page.evaluate(() => {
    const create = document.querySelector('button[aria-label="Create song"]');
    const songs = [...document.querySelectorAll('a[href*="/song/"]')]
      .map((a) => a.href)
      .filter((h, i, arr) => arr.indexOf(h) === i)
      .slice(0, 8);
    return {
      href: location.href,
      credits: document.querySelector('button[aria-label*="Credits"]')?.getAttribute("aria-label"),
      createText: create?.innerText,
      createDisabled: !!(create?.disabled || create?.getAttribute("aria-disabled") === "true"),
      toast: [...document.querySelectorAll("[role=status], [role=alert], [class*=toast]")]
        .map((e) => e.innerText.slice(0, 160))
        .slice(0, 6),
      songs,
    };
  });

  return { ok: true, submitted: true, before, filled, ready, after };
}
