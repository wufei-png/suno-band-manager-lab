async (page) => {
  await page.evaluate(() => {
    const overlay = document.getElementById("redeviation-bs-sidebar")
    if (overlay) overlay.style.display = "none"
  })
  const audioBtn = page.locator('button[aria-label="Add audio - Browse, upload, or record audio"]').first()
  const aBox = await audioBtn.boundingBox()
  if (aBox) await page.mouse.click(aBox.x + aBox.width / 2, aBox.y + aBox.height / 2)
  await page.waitForTimeout(800)
  const buttons = await page.evaluate(() => {
    return [...document.querySelectorAll("button")].map((el, i) => {
      const t = (el.innerText || "").trim()
      if (!t) return null
      const r = el.getBoundingClientRect()
      return { i, t: t.slice(0, 40), x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height), vis: r.width > 0 && r.height > 0 }
    }).filter((x) => x && /upload|browse|record/i.test(x.t))
  })
  return { aBox, buttons }
}