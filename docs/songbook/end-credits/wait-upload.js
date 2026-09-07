async (page) => {
  const logs = []
  for (let i = 0; i < 40; i++) {
    const s = await page.evaluate(() => {
      const body = document.body.innerText
      return {
        existing: /existing recording/i.test(body),
        uploading: /Uploading Clip/i.test(body) || (/source/.test(body) && /Cancel/i.test(body)),
        bodyHit: (body.match(/This audio matches[\s\S]{0,260}/i) || body.match(/existing recording[\s\S]{0,220}/i) || [null])[0],
        audioLabel: [...document.querySelectorAll("button")].map((b) => (b.getAttribute("aria-label") || b.innerText || "").trim()).filter((t) => /audio|cover|inspo|remove|source/i.test(t)).slice(0, 20),
        sliders: [...document.querySelectorAll("[role=slider]")].map((el) => ({
          label: el.getAttribute("aria-label"),
          now: el.getAttribute("aria-valuenow"),
        })),
      }
    })
    logs.push({ i, existing: s.existing, uploading: s.uploading, hit: s.bodyHit, audioLabel: s.audioLabel })
    if (s.existing || (!s.uploading && i > 2)) {
      await page.screenshot({ path: "/tmp/suno-upload-settled.png" })
      return { settled: true, s, logs: logs.slice(-5) }
    }
    await page.waitForTimeout(3000)
  }
  await page.screenshot({ path: "/tmp/suno-upload-timeout.png" })
  return { settled: false, logs: logs.slice(-6) }
}