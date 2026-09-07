async (page) => {
  const fs = require("fs");
  const path = require("path");
  const ROOT = "/Users/wufei2/github.com/wufei-png/suno/suno-band-manager-lab/docs/songbook/end-credits";
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "current.json"), "utf8"));
  const RUN = "run=ENDCREDITS";

  const href = page.url();
  if (!href.includes(RUN) && !href.includes("suno.com/create")) {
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
    const advanced = [...document.querySelectorAll("[role=radio], button")].find((el) =>
      /advanced/i.test((el.innerText || "").trim())
    );
    if (advanced && advanced.getAttribute("aria-checked") !== "true") advanced.click();
  });
  await page.waitForTimeout(400);

  await page.evaluate(() => {
    const instrumental = [...document.querySelectorAll("[role=radio], button")].find(
      (el) => (el.innerText || "").trim() === "Instrumental"
    );
    if (instrumental) instrumental.click();
  });
  await page.waitForTimeout(500);

  const filled = await page.evaluate(
    ({ style, exclude, title, durationSeconds }) => {
      const setNative = (el, value) => {
        const proto = el.tagName === "TEXTAREA" ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        const setter = Object.getOwnPropertyDescriptor(proto, "value")?.set;
        el.focus();
        setter.call(el, value);
        el.dispatchEvent(new Event("input", { bubbles: true }));
        el.dispatchEvent(new Event("change", { bubbles: true }));
      };

      const inst = [...document.querySelectorAll("[role=radio], button")].find(
        (el) => (el.innerText || "").trim() === "Instrumental"
      );
      if (inst && inst.getAttribute("aria-checked") !== "true") inst.click();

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

      const more = [...document.querySelectorAll("[role=button], button")].find((b) =>
        (b.getAttribute("aria-label") || b.textContent || "").includes("More Options")
      );
      if (more) more.click();

      const custom = [...document.querySelectorAll("button")].find((el) => el.innerText.trim() === "Custom");
      if (custom) custom.click();
      const dur = [...document.querySelectorAll("input[type=number]")].find(
        (el) => el.placeholder === "Auto" && el.max === "300"
      );
      if (dur) setNative(dur, String(durationSeconds));

      return {
        ok: true,
        styleVal: styleTa.value.slice(0, 90),
        excludeVal: excludeInp.value,
        titleVal: titleInp.value,
        durationVal: dur ? dur.value : null,
        instrumentalChecked: [...document.querySelectorAll("[role=radio]")].some(
          (el) => (el.innerText || "").trim() === "Instrumental" && el.getAttribute("aria-checked") === "true"
        ),
      };
    },
    {
      style: pkg.style,
      exclude: pkg.exclude,
      title: pkg.title,
      durationSeconds: pkg.durationSeconds,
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

  await page.evaluate(() => {
    document.querySelector('button[aria-label="Create song"]').click();
  });
  await page.waitForTimeout(5000);

  const after = await page.evaluate(() => {
    const create = document.querySelector('button[aria-label="Create song"]');
    const songs = [...document.querySelectorAll('a[href*="/song/"]')]
      .map((a) => a.href)
      .filter((h, i, arr) => arr.indexOf(h) === i)
      .slice(0, 12);
    return {
      href: location.href,
      credits: document.querySelector('button[aria-label*="Credits"]')?.getAttribute("aria-label"),
      createText: create?.innerText,
      createDisabled: !!(create?.disabled || create?.getAttribute("aria-disabled") === "true"),
      toast: [...document.querySelectorAll("[role=status], [role=alert], [class*=toast], [class*=Toast]")]
        .map((e) => (e.innerText || "").slice(0, 240))
        .filter(Boolean)
        .slice(0, 8),
      songs,
      bodyText: document.body.innerText.includes("existing recording") ? "HAS_EXISTING_RECORDING" : "no-match-text",
    };
  });

  return { ok: true, submitted: true, title: pkg.title, before, filled, ready, after };
}
