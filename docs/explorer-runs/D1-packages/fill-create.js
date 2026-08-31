const fs = require("fs");
const path = require("path");

const ROOT = "/Users/wufei2/github.com/wufei-png/suno/suno-band-manager-lab/docs/explorer-runs/D1-packages";

function reactSet(el, value) {
  const proto = el.tagName === "TEXTAREA" ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
  const setter = Object.getOwnPropertyDescriptor(proto, "value")?.set;
  el.focus();
  setter.call(el, value);
  el.dispatchEvent(new Event("input", { bubbles: true }));
  el.dispatchEvent(new Event("change", { bubbles: true }));
}

async function setSlider(page, aria, percent) {
  await page.evaluate(
    ({ aria, percent }) => {
      const el = document.querySelector(`[role=slider][aria-label="${aria}"]`);
      if (!el) throw new Error("missing slider " + aria);
      el.focus();
      el.setAttribute("aria-valuenow", String(percent));
      el.dispatchEvent(new Event("input", { bubbles: true }));
      el.dispatchEvent(new Event("change", { bubbles: true }));
    },
    { aria, percent }
  );
  const box = await page.locator(`[role=slider][aria-label="${aria}"]`).boundingBox();
  if (box) {
    const x = box.x + Math.min(box.width - 2, Math.max(2, (percent / 100) * box.width));
    const y = box.y + box.height / 2;
    await page.mouse.click(x, y);
  }
}

module.exports = async function (page) {
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "current.json"), "utf8"));
  const href = page.url();
  if (!href.includes("run=D1")) {
    return { ok: false, error: "wrong tab " + href };
  }

  const lyrics = fs.readFileSync(path.join(ROOT, pkg.lyricsFile), "utf8").trimEnd();
  const style = fs.readFileSync(path.join(ROOT, pkg.styleFile), "utf8").trim();
  const exclude = fs.readFileSync(path.join(ROOT, pkg.excludeFile), "utf8").trim();

  const before = await page.evaluate(() => {
    const credits = document.querySelector('button[aria-label*="Credits"]')?.getAttribute("aria-label");
    const create = document.querySelector('button[aria-label="Create song"]');
    return {
      href: location.href,
      credits,
      createDisabled: create?.disabled || create?.getAttribute("aria-disabled"),
    };
  });

  await page.evaluate(() => {
    const write = [...document.querySelectorAll("[role=radio]")].find((el) => el.innerText.trim() === "Write");
    if (write && write.getAttribute("aria-checked") !== "true") write.click();
  });
  await page.waitForTimeout(400);

  const filled = await page.evaluate(
    ({ lyrics, style, exclude, title, durationSeconds }) => {
      const setNative = (el, value) => {
        const proto = el.tagName === "TEXTAREA" ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        const setter = Object.getOwnPropertyDescriptor(proto, "value")?.set;
        el.focus();
        setter.call(el, value);
        el.dispatchEvent(new Event("input", { bubbles: true }));
        el.dispatchEvent(new Event("change", { bubbles: true }));
      };

      const editor = document.querySelector('[aria-label="Lyrics editor"]');
      if (!editor) return { ok: false, error: "no lyrics editor" };
      editor.focus();
      editor.innerHTML = "";
      const text = lyrics;
      document.execCommand("selectAll", false, null);
      document.execCommand("insertText", false, text);
      if (!(editor.innerText || "").includes("Late glow") && !(editor.innerText || "").includes("[Chorus]")) {
        editor.textContent = text;
        editor.dispatchEvent(new InputEvent("input", { bubbles: true, data: text, inputType: "insertText" }));
      }

      const styleTa = [...document.querySelectorAll("textarea")].find((el) =>
        (el.getAttribute("placeholder") || "").includes("bass didgeridoo") ||
        (el.getAttribute("placeholder") || "").toLowerCase().includes("retrowave")
      ) || [...document.querySelectorAll("textarea")].find((el) =>
        el.offsetHeight >= 80 && el.getAttribute("aria-label") !== "Cowriter prompt" &&
        !(el.getAttribute("placeholder") || "").includes("Funny")
      );
      if (!styleTa) return { ok: false, error: "no styles textarea", lyricsLen: (editor.innerText || "").length };
      setNative(styleTa, style);

      const excludeInp = document.querySelector('input[placeholder="Exclude styles"]');
      if (!excludeInp) return { ok: false, error: "no exclude" };
      setNative(excludeInp, exclude);

      const titleInp = [...document.querySelectorAll('input[placeholder="Song Title (Optional)"]')].find(
        (el) => el.offsetWidth > 200
      );
      if (!titleInp) return { ok: false, error: "no title" };
      setNative(titleInp, title);

      const male = [...document.querySelectorAll("button")].find((el) => el.innerText.trim() === "Male");
      if (male) male.click();

      const custom = [...document.querySelectorAll("button")].find((el) => el.innerText.trim() === "Custom");
      if (custom) custom.click();
      const dur = [...document.querySelectorAll('input[type=number]')].find((el) => el.placeholder === "Auto" && el.max === "300");
      if (dur) setNative(dur, String(durationSeconds));

      return {
        ok: true,
        lyricsLen: (editor.innerText || "").length,
        styleVal: styleTa.value.slice(0, 80),
        excludeVal: excludeInp.value,
        titleVal: titleInp.value,
        durationVal: dur ? dur.value : null,
        maleClass: male ? male.className.slice(0, 90) : null,
      };
    },
    {
      lyrics,
      style,
      exclude,
      title: pkg.title,
      durationSeconds: pkg.durationSeconds,
    }
  );

  if (!filled.ok) return { ok: false, before, filled };

  await setSlider(page, "Weirdness", pkg.weirdness);
  await setSlider(page, "Style Influence", pkg.styleInfluence);
  await page.waitForTimeout(500);

  const ready = await page.evaluate(() => {
    const create = document.querySelector('button[aria-label="Create song"]');
    const overlay = document.getElementById("redeviation-bs-sidebar");
    if (overlay) overlay.style.display = "none";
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
  if (!ready.href.includes("run=D1")) {
    return { ok: false, error: "tab drifted before click", ready };
  }

  await page.evaluate(() => {
    document.querySelector('button[aria-label="Create song"]').click();
  });
  await page.waitForTimeout(4000);

  const after = await page.evaluate(() => {
    const create = document.querySelector('button[aria-label="Create song"]');
    return {
      href: location.href,
      credits: document.querySelector('button[aria-label*="Credits"]')?.getAttribute("aria-label"),
      createText: create?.innerText,
      createDisabled: !!(create?.disabled || create?.getAttribute("aria-disabled") === "true"),
      toast: [...document.querySelectorAll("[role=status], [role=alert], [class*=toast]")]
        .map((e) => e.innerText.slice(0, 120))
        .slice(0, 6),
    };
  });

  return { ok: true, submitted: true, before, filled, ready, after };
};
