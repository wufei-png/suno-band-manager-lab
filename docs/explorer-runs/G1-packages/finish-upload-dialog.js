async page => {
  await page.waitForTimeout(800)
  const fullSong = page.getByText("Full Song", { exact: true })
  if (await fullSong.count()) {
    const box = await fullSong.first().boundingBox()
    if (box) await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2)
  }
  await page.waitForTimeout(400)
  const cont = page.getByRole("button", { name: /continue/i })
  const cBox = await cont.first().boundingBox().catch(() => null)
  if (cBox) await page.mouse.click(cBox.x + cBox.width / 2, cBox.y + cBox.height / 2)
  await page.waitForTimeout(5000)
  return await page.evaluate(() => {
    const body = document.body.innerText
    return {
      existing: /existing recording/i.test(body),
      bodyHit:
        (body.match(/This audio matches[\s\S]{0,280}/i) ||
          body.match(/existing recording[\s\S]{0,220}/i) ||
          [null])[0],
      toast: [...document.querySelectorAll("[role=status], [role=alert]")]
        .map((e) => (e.innerText || "").slice(0, 300))
        .filter(Boolean)
        .slice(0, 8),
      hasCover: /\bCover\b/i.test(body),
      hasInspo: /Inspo \(Pro\)/i.test(body),
      condition: document.querySelector('button[aria-label*="Change condition type"]')?.getAttribute("aria-label") || null,
      influence: document.querySelector('[role=slider][aria-label="Audio Influence"]')?.getAttribute("aria-valuenow") || null,
    }
  })
}
