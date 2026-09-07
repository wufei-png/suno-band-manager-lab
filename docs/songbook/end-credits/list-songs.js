async (page) => {
  const rows = await page.evaluate(() => {
    const links = [...document.querySelectorAll("a[href*='/song/']")].map((a) => ({
      href: a.href,
      text: (a.innerText || "").trim().slice(0, 80),
    }))
    const groups = [...document.querySelectorAll("[class*='song'], [class*='clip'], tr, [role=row]")].map((el) => (el.innerText || "").trim().slice(0, 120)).filter(Boolean).slice(0, 12)
    return { links: links.slice(0, 12), groups }
  })
  return rows
}