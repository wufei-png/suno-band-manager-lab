async (page) => {
  await page.evaluate(() => {
    const overlay = document.getElementById("redeviation-bs-sidebar");
    if (overlay) overlay.style.display = "none";
    document.querySelectorAll("bookmark-sidebar-520byzx2kcu,.immersive-translate-popup").forEach((e) => e.remove());
  });
  await page.waitForTimeout(300);
  const btn = page.locator('button[aria-label="Add audio - Browse, upload, or record audio"]').first();
  const box = await btn.boundingBox();
  if (box) {
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  } else {
    await btn.click({ force: true, timeout: 8000 });
  }
  await page.waitForTimeout(1000);
  const menu = await page.evaluate(() => {
    const texts = [...document.querySelectorAll("[role=menu], [role=menuitem], [role=dialog], [data-popup], button, a")]
      .map((el) => ({
        tag: el.tagName,
        role: el.getAttribute("role"),
        label: el.getAttribute("aria-label") || "",
        text: (el.innerText || "").trim().slice(0, 80),
      }))
      .filter((t) => /upload|browse|record|library|choose|inspo|cover|audio/i.test(t.label + " " + t.text))
      .slice(0, 40);
    const popups = [...document.querySelectorAll("[data-open], [data-popup], [role=menu]")]
      .map((el) => (el.innerText || "").slice(0, 300));
    return { texts, popups };
  });
  return { box, menu }
}