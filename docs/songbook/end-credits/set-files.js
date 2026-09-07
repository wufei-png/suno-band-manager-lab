async (page) => {
  const audio = "/Users/wufei2/Music/ai_music-reference-corpus/media/2661826481/source.mp3"
  await page.evaluate(() => {
    const overlay = document.getElementById("redeviation-bs-sidebar")
    if (overlay) overlay.style.display = "none"
  })
  const inputs = page.locator('input[type=file]')
  const n = await inputs.count()
  await inputs.first().setInputFiles(audio)
  await page.waitForTimeout(5000)
  const after = await page.evaluate(() => {
    const body = document.body.innerText
    return {
      existing: /existing recording/i.test(body),
      bodyHit: (body.match(/This audio matches[\s\S]{0,280}/i) || body.match(/existing recording[\s\S]{0,240}/i) || [null])[0],
      toast: [...document.querySelectorAll("[role=status], [role=alert], [class*=toast], [class*=Toast]")]
        .map((e) => (e.innerText || "").slice(0, 400))
        .filter(Boolean),
      coverOrInspo: [...document.querySelectorAll("button, [role=radio], label, [role=tab]")]
        .map((el) => (el.innerText || "").trim())
        .filter((t) => /cover|inspo|influence|remove|replace/i.test(t))
        .slice(0, 30),
    }
  })
  await page.screenshot({ path: "/tmp/suno-after-setfiles.png" })
  return { n, after }
}