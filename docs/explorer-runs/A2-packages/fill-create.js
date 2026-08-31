const fs = require("fs");
const path = require("path");

const ROOT = "/Users/wufei2/github.com/wufei-png/suno/suno-band-manager-lab/docs/explorer-runs/A2-packages";
const RUN = "run=A2";

async function setSlider(page, aria, percent) {
  const box = await page.locator(`[role=slider][aria-label="${aria}"]`).boundingBox();
  if (!box) throw new Error("missing slider " + aria);
  const x = box.x + Math.min(box.width - 2, Math.max(2, (percent / 100) * box.width));
  const y = box.y + box.height / 2;
  await page.mouse.click(x, y);
}

module.exports = async function (page) {
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "current.json"), "utf8"));
  if (!page.url().includes(RUN)) {
    const target = page.context().pages().find((p) => p.url().includes(RUN));
    if (!target) return { ok: false, error: "no A2 tab", url: page.url() };
    await target.bringToFront();
    page = target;
  }
  const href = page.url();
  if (!href.includes(RUN)) {
    return { ok: false, error: "wrong tab " + href };
  }

  const lyrics = fs.readFileSync(path.join(ROOT, pkg.lyricsFile), "utf8").trimEnd();
  const style = fs.readFileSync(path.join(ROOT, pkg.styleFile), "utf8").trim();
  const exclude = fs.readFileSync(path.join(ROOT, pkg.excludeFile), "utf8").trim();

  const before = await page.evaluate(() => {
    const overlay = document.getElementById("redeviation-bs-sidebar");
    if (overlay) overlay.style.display = "none";
    const credits = document.querySelector('button[aria-label*="Credits"]')?.getAttribute("aria-label");
    const create = document.querySelector('button[aria-label="Create song"]');
    return {
      href: location.href,
      credits,
      createDisabled: create?.disabled || create?.getAttribute("aria-disabled"),
      advanced: [...document.querySelectorAll("button")].some((el) => /advanced/i.test(el.innerText)),
    };
  });

  await page.evaluate(() => {
    const write = [...document.querySelectorAll("[role=radio]")].find((el) => el.innerText.trim() === "Write");
    if (write && write.getAttribute("aria-checked") !== "true") write.click();
    const advanced = [...document.querySelectorAll("button")].find((el) => el.innerText.trim() === "Advanced");
    if (advanced && advanced.getAttribute("aria-pressed") !== "true") advanced.click();
  });
  await page.waitForTimeout(500);

  const filled = await page.evaluate(
    ({ lyrics, style, exclude, title, vocal }) => {
      const setNative = (el, value) => {
        const proto = el.tagName === "TEXTAREA" ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        const setter = Object.getOwnPropertyDescriptor(proto, "value")?.set;
        el.focus();
        setter.call(el, value);
        el.dispatchEvent(new Event("input", { bubbles: true }));
        el.dispatchEvent(new Event("change", { bubbles: true }));
      };

      const lyricsEditor = document.querySelector('[aria-label="Lyrics editor"]');
      if (lyricsEditor) {
        lyricsEditor.focus();
        document.execCommand("selectAll", false, null);
        document.execCommand("insertText", false, lyrics);
      }

      const instr = [...document.querySelectorAll("button")].find((el) => el.innerText.trim() === vocal);
      if (instr) instr.click();

      const styleTa =
        [...document.querySelectorAll("textarea")].find((el) =>
          (el.getAttribute("placeholder") || "").toLowerCase().includes("retrowave")
        ) ||
        [...document.querySelectorAll("textarea")].find((el) =>
          (el.getAttribute("placeholder") || "").includes("bass didgeridoo")
        ) ||
        [...document.querySelectorAll("textarea")].find(
          (el) =>
            el.offsetHeight >= 80 &&
            el.getAttribute("aria-label") !== "Cowriter prompt" &&
            !(el.getAttribute("placeholder") || "").includes("Funny")
        );
      if (!styleTa) {
        return { ok: false, error: "no styles textarea", lyricsLen: (lyricsEditor?.innerText || "").length };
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

      return {
        ok: true,
        lyricsLen: (lyricsEditor?.innerText || "").length,
        styleVal: styleTa.value.slice(0, 100),
        excludeVal: excludeInp.value,
        titleVal: titleInp.value,
        vocalClicked: !!(instr && /pressed|checked|selected/i.test(instr.getAttribute("aria-pressed") || instr.className)),
      };
    },
    { lyrics, style, exclude, title: pkg.title, vocal: pkg.vocal || "Instrumental" }
  );

  if (!filled.ok) return { ok: false, before, filled };

  await setSlider(page, "Weirdness", pkg.weirdness);
  await setSlider(page, "Style Influence", pkg.styleInfluence);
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

  if (!pkg.submit) {
    return { ok: true, submitted: false, before, filled, ready };
  }
  if (ready.disabled) {
    return { ok: false, error: "create disabled", before, filled, ready };
  }
  if (!ready.href.includes(RUN)) {
    return { ok: false, error: "tab drifted before click", ready };
  }

  await page.evaluate(() => {
    document.querySelector('button[aria-label="Create song"]').click();
  });
  await page.waitForTimeout(5000);

  const after = await page.evaluate(() => {
    const create = document.querySelector('button[aria-label="Create song"]');
    const ids = [...document.querySelectorAll("a[href*='/song/']")]
      .map((a) => (a.getAttribute("href") || "").match(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i))
      .filter(Boolean)
      .map((m) => m[0]);
    return {
      href: location.href,
      credits: document.querySelector('button[aria-label*="Credits"]')?.getAttribute("aria-label"),
      createText: create?.innerText,
      createDisabled: !!(create?.disabled || create?.getAttribute("aria-disabled") === "true"),
      songIds: [...new Set(ids)].slice(0, 8),
      toast: [...document.querySelectorAll("[role=status], [role=alert], [class*=toast]")]
        .map((e) => e.innerText.slice(0, 160))
        .slice(0, 6),
    };
  });

  return { ok: true, submitted: true, before, filled, ready, after };
};
