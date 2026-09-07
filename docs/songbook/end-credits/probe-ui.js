async (page) => {
  const info = await page.evaluate(() => {
    const modelBtn = [...document.querySelectorAll("button")].find((b) => /v\d/i.test((b.innerText || "").trim()) && (b.innerText || "").trim().length < 12)
    const files = [...document.querySelectorAll("input[type=file]")].map((el) => ({
      accept: el.accept,
      multiple: el.multiple,
      className: el.className.slice(0, 80),
      hidden: el.offsetParent === null,
    }))
    return {
      model: modelBtn ? modelBtn.innerText.trim() : null,
      files,
      href: location.href,
    }
  })
  return info
}