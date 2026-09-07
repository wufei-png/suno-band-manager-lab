async (page) => {
  const logs = []
  for (let i = 0; i < 24; i++) {
    const s = await page.evaluate(() => {
      const credits = document.querySelector('button[aria-label*="Credits"]')?.getAttribute("aria-label")
      const body = document.body.innerText
      const titles = [...document.querySelectorAll("a, div, span")].map((e) => (e.innerText || "").trim()).filter((t) => t === "Last Frame" || t.startsWith("Last Frame"))
      const create = document.querySelector('button[aria-label="Create song"]')
      return {
        credits,
        hasLastFrame: /Last Frame/.test(body),
        createText: (create?.innerText || "").slice(0, 40),
        disabled: !!(create?.disabled || create?.getAttribute("aria-disabled") === "true"),
        captcha: /CAPTCHA|Turnstile|verify you/i.test(body),
      }
    })
    logs.push(s)
    if (s.hasLastFrame || (s.credits && s.credits !== "Credits remaining: 9,870")) {
      await page.screenshot({ path: "/tmp/suno-last-frame-landed.png" })
      return { landed: true, s, logs }
    }
    await page.waitForTimeout(4000)
  }
  await page.screenshot({ path: "/tmp/suno-last-frame-wait.png" })
  return { landed: false, logs }
}