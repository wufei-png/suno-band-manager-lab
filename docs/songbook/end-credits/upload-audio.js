async (page) => {
  const audio = "/Users/wufei2/Music/ai_music-reference-corpus/media/2661826481/source.mp3"
  await page.evaluate(() => {
    const overlay = document.getElementById("redeviation-bs-sidebar")
    if (overlay) overlay.style.display = "none"
  })
  const audioBtn = page.locator('button[aria-label="Add audio - Browse, upload, or record audio"]').first()
  const aBox = await audioBtn.boundingBox()
  if (aBox) await page.mouse.click(aBox.x + aBox.width / 2, aBox.y + aBox.height / 2)
  await page.waitForTimeout(800)
  await page.screenshot({ path: "/tmp/suno-menu.png" })
  const hits = await page.evaluate(() => {
    const pts = []
    for (let y = 120; y <= 280; y += 16) {
      for (let x = 250; x <= 430; x += 20) {
        const el = document.elementFromPoint(x, y)
        const t = (el && (el.innerText || el.textContent) || "").trim()
        if (/upload/i.test(t)) pts.push({ x, y, t: t.slice(0, 20), tag: el.tagName })
      }
    }
    return pts
  })
  const chooserPromise = page.waitForEvent("filechooser", { timeout: 15000 })
  if (hits.length) {
    await page.mouse.click(hits[0].x, hits[0].y)
  } else if (aBox) {
    await page.mouse.click(aBox.x + 40, aBox.y + aBox.height + 50)
  }
  const chooser = await chooserPromise
  await chooser.setFiles(audio)
  await page.waitForTimeout(4000)
  const after = await page.evaluate(() => {
    const body = document.body.innerText
    return {
      existing: /existing recording/i.test(body),
      bodyHit: (body.match(/This audio matches[\s\S]{0,240}/i) || body.match(/existing recording[\s\S]{0,220}/i) || [null])[0],
      toast: [...document.querySelectorAll("[role=status], [role=alert]")].map((e) => (e.innerText || "").slice(0, 300)).filter(Boolean),
    }
  })
  await page.screenshot({ path: "/tmp/suno-after-upload.png" })
  return { aBox, hits, after }
}