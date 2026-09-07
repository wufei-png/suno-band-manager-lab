async (page) => {
  await page.evaluate(() => {
    const overlay = document.getElementById("redeviation-bs-sidebar")
    if (overlay) overlay.style.display = "none"
  })
  const cancel = [...(await page.locator("button").all())]
  const clicked = await page.evaluate(() => {
    const b = [...document.querySelectorAll("button")].find((el) => (el.innerText || "").trim() === "Cancel")
    if (b) {
      b.click()
      return true
    }
    return false
  })
  await page.waitForTimeout(1500)
  const after = await page.evaluate(() => ({
    uploading: /Uploading Clip/i.test(document.body.innerText),
    cancel: [...document.querySelectorAll("button")].some((b) => (b.innerText || "").trim() === "Cancel"),
  }))
  await page.screenshot({ path: "/tmp/suno-after-cancel.png" })
  return { clicked, after }
}