async page => {
  if (!page.url().includes("run=D1")) {
    const pages = page.context().pages();
    const target = pages.find((p) => p.url().includes("run=D1"));
    if (!target) return { ok: false, error: "no D1 tab", url: page.url() };
    await target.bringToFront();
    page = target;
  }
  if (!page.url().includes("run=D1")) return { ok: false, error: "wrong tab", url: page.url() };

  const lyrics = `[Mood: present]
[Verse 1]
You set your ring on the windowsill
Like the night still owes us heat
The radio keeps a low gold hum
Under the kitchen beat

[Pre-Chorus]
No parade
No aftertalk
Just this hour
And we don't walk

[Chorus]
Late glow
The lamp still holds
Late glow
The room still gold
Don't turn it down
Don't make a speech
Late glow
Stay in reach

[Verse 2]
Your jacket takes the chair again
Same as it did at ten
I pour the second cup too slow
So you can start again

[Pre-Chorus]
No parade
No aftertalk
Just this hour
And we don't walk

[Chorus]
Late glow
The lamp still holds
Late glow
The room still gold
Don't turn it down
Don't make a speech
Late glow
Stay in reach

[Bridge]
I don't need a louder kind
Or a street to prove it
This light is still the kind
We both refuse to lose it

[Final Chorus]
Late glow
The lamp still holds
Late glow
The room still gold
Don't turn it down
Don't make a speech
Late glow
Stay in reach

[End]`;
  const style = "contemporary R&B, midtempo, forward smooth male vocal, warm Rhodes, clean soft drums, amber indoor mix, little guitar, present-tense stay";
  const exclude = "daylight guitar chops, whispered bedroom vocal, dark trap, choir, regret ballad, showy bright lead";
  const title = "Late Glow";
  const submit = false;

  await page.evaluate(() => {
    const n = document.getElementById("redeviation-bs-sidebar");
    if (n) n.style.display = "none";
    const write = [...document.querySelectorAll("[role=radio]")].find((el) => el.innerText.trim() === "Write");
    if (write && write.getAttribute("aria-checked") !== "true") write.click();
  });
  await page.waitForTimeout(600);

  const lyricsBox = page.locator('[aria-label="Lyrics editor"]');
  await lyricsBox.click();
  await lyricsBox.fill(lyrics);

  const styleBox = page.locator('textarea').nth(1);
  await styleBox.fill(style);

  await page.locator('input[placeholder="Exclude styles"]').fill(exclude);
  await page.locator('input[placeholder="Song Title (Optional)"]').first().fill(title);

  await page.evaluate(() => {
    const male = [...document.querySelectorAll("button")].find((el) => el.innerText.trim() === "Male");
    if (male) male.click();
    const custom = [...document.querySelectorAll("button")].find((el) => el.innerText.trim() === "Custom");
    if (custom) custom.click();
  });
  await page.waitForTimeout(300);
  const dur = page.locator('input[type="number"][placeholder="Auto"]');
  if (await dur.count()) {
    await dur.fill("195");
  }

  const wBox = await page.locator('[role="slider"][aria-label="Weirdness"]').boundingBox();
  if (wBox) await page.mouse.click(wBox.x + wBox.width * 0.5, wBox.y + wBox.height / 2);
  const sBox = await page.locator('[role="slider"][aria-label="Style Influence"]').boundingBox();
  if (sBox) await page.mouse.click(sBox.x + sBox.width * 0.78, sBox.y + sBox.height / 2);

  await page.waitForTimeout(400);
  const state = await page.evaluate(() => {
    const editor = document.querySelector('[aria-label="Lyrics editor"]');
    const styleTa = [...document.querySelectorAll("textarea")][1];
    const excludeInp = document.querySelector('input[placeholder="Exclude styles"]');
    const titleInp = document.querySelector('input[placeholder="Song Title (Optional)"]');
    const durInp = document.querySelector('input[type=number][placeholder=Auto]');
    const create = document.querySelector('button[aria-label="Create song"]');
    const weird = document.querySelector('[role=slider][aria-label=Weirdness]');
    const si = document.querySelector('[role=slider][aria-label="Style Influence"]');
    return {
      href: location.href,
      lyricsLen: (editor?.innerText || "").length,
      lyricsHead: (editor?.innerText || "").slice(0, 40),
      styleVal: (styleTa?.value || "").slice(0, 90),
      excludeVal: excludeInp?.value || "",
      titleVal: titleInp?.value || "",
      durationVal: durInp?.value || "",
      weird: weird?.getAttribute("aria-valuenow"),
      si: si?.getAttribute("aria-valuenow"),
      createDisabled: !!(create?.disabled || create?.getAttribute("aria-disabled") === "true"),
      createText: create?.innerText,
      credits: document.querySelector('button[aria-label*="Credits"]')?.getAttribute("aria-label"),
    };
  });

  if (!submit) return { ok: true, submitted: false, state };
  if (!state.href.includes("run=D1")) return { ok: false, error: "tab drifted", state };
  if (state.createDisabled) return { ok: false, error: "create disabled", state };

  await page.evaluate(() => document.querySelector('button[aria-label="Create song"]').click());
  await page.waitForTimeout(4000);
  const after = await page.evaluate(() => ({
    href: location.href,
    credits: document.querySelector('button[aria-label*="Credits"]')?.getAttribute("aria-label"),
    createText: document.querySelector('button[aria-label="Create song"]')?.innerText,
    toast: [...document.querySelectorAll("[role=status], [role=alert]")]
      .map((e) => e.innerText.slice(0, 160))
      .slice(0, 6),
  }));
  return { ok: true, submitted: true, state, after };
}
