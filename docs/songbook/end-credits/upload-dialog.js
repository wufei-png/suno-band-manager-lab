async (page) => {
  await page.waitForTimeout(8000)
  const snap = await page.evaluate(() => {
    const body = document.body.innerText
    return {
      existing: /existing recording/i.test(body),
      uploading: /source/.test(body) && /cancel/i.test(body),
      continueDisabled: [...document.querySelectorAll("button")].some((b) => /continue/i.test(b.innerText) && (b.disabled || b.getAttribute("aria-disabled") === "true")),
      buttons: [...document.querySelectorAll("button")].map((b) => (b.innerText || "").trim()).filter(Boolean).slice(0, 40),
    }
  })
  const desc = page.locator("textarea, [contenteditable=true]").filter({ hasText: "" }).first()
  const boxes = await page.evaluate(() => {
    return [...document.querySelectorAll("textarea, [contenteditable=true]")].map((el) => ({
      tag: el.tagName,
      ph: el.getAttribute("placeholder") || "",
      val: (el.value || el.innerText || "").slice(0, 80),
    }))
  })
  return { snap, boxes }
}