async (page) => {
  const started = Date.now()
  let status = "waiting"
  for (let i = 0; i < 30; i++) {
    status = await page.evaluate(() => {
      const body = document.body.innerText
      if (/existing recording/i.test(body)) return "existing"
      if (/Cancel/i.test(body) && /source/i.test(body)) return "uploading"
      if (/Continue/i.test(body) && /Full Song/i.test(body)) return "ready"
      return "other"
    })
    if (status !== "uploading") break
    await page.waitForTimeout(2000)
  }
  const buttons = await page.evaluate(() =>
    [...document.querySelectorAll("button")].map((b) => (b.innerText || b.getAttribute("aria-label") || "").trim()).filter(Boolean)
  )
  const desc = page.locator('textarea[placeholder*="piano chord"], textarea[placeholder*="recorded on a phone"]')
  const n = await desc.count()
  if (n) {
    await desc.first().fill("dark synth-led electronic instrumental, midtempo driving pulse, bass-forward wall, two-hump form with mid-track breakdown")
  }
  const fullSong = page.getByText("Full Song", { exact: true })
  if (await fullSong.count()) {
    const box = await fullSong.first().boundingBox()
    if (box) await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2)
  }
  await page.waitForTimeout(400)
  const cont = page.getByRole("button", { name: /continue/i })
  const cBox = await cont.first().boundingBox().catch(() => null)
  if (cBox) await page.mouse.click(cBox.x + cBox.width / 2, cBox.y + cBox.height / 2)
  await page.waitForTimeout(4000)
  const after = await page.evaluate(() => {
    const body = document.body.innerText
    return {
      existing: /existing recording/i.test(body),
      bodyHit: (body.match(/This audio matches[\s\S]{0,260}/i) || body.match(/existing recording[\s\S]{0,220}/i) || [null])[0],
      hasCover: /cover/i.test(body),
      hasInspo: /inspo/i.test(body),
      hasInfluence: /audio influence/i.test(body),
    }
  })
  await page.screenshot({ path: "/tmp/suno-after-continue.png" })
  return { waitedMs: Date.now() - started, status, n, cBox, buttons: buttons.filter((t) => /continue|full song|cancel|back|cover|inspo/i.test(t)), after }
}