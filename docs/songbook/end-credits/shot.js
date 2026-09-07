async (page) => {
  const out = "/tmp/suno-create.png"
  await page.screenshot({ path: out, fullPage: false })
  const vp = await page.evaluate(() => ({ w: window.innerWidth, h: window.innerHeight, dpr: window.devicePixelRatio }))
  return { out, vp }
}