async page => {
  const audio = "/Users/wufei2/Music/ai_music-reference-corpus/media/1352968308/source.m4a";
  await page.evaluate(() => {
    const overlay = document.getElementById("redeviation-bs-sidebar");
    if (overlay) overlay.style.display = "none";
    document.querySelectorAll("bookmark-sidebar-520byzx2kcu,.immersive-translate-popup").forEach((e) => e.remove());
  });
  const audioBtn = page.locator('button[aria-label="Add audio - Browse, upload, or record audio"]').first();
  const aBox = await audioBtn.boundingBox();
  if (!aBox) return { ok: false, error: "no audio button" };
  await page.mouse.click(aBox.x + aBox.width / 2, aBox.y + aBox.height / 2);
  await page.waitForTimeout(900);

  const menu = await page.evaluate(() => {
    const texts = [...document.querySelectorAll("button, [role=menuitem], [role=option]")]
      .map((el) => ({
        t: ((el.innerText || el.getAttribute("aria-label") || "") + "").trim().slice(0, 80),
        al: el.getAttribute("aria-label"),
      }))
      .filter((x) => /upload|browse|record|library|file/i.test(x.t + (x.al || "")));
    return { bodyHasUpload: /upload/i.test(document.body.innerText), texts: texts.slice(0, 20) };
  });

  const chooserPromise = page.waitForEvent("filechooser", { timeout: 20000 }).catch(() => null);
  const uploadItem = page.getByText(/^Upload$/i).first();
  if (await uploadItem.count()) {
    const box = await uploadItem.boundingBox();
    if (box) await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  } else if (aBox) {
    await page.mouse.click(aBox.x + 40, aBox.y + aBox.height + 48);
  }
  const chooser = await chooserPromise;
  if (!chooser) {
    return { ok: false, error: "no filechooser", menu };
  }
  await chooser.setFiles(audio);
  await page.waitForTimeout(5000);

  const after = await page.evaluate(() => {
    const body = document.body.innerText;
    return {
      existing: /existing recording/i.test(body),
      bodyHit:
        (body.match(/This audio matches[\s\S]{0,260}/i) ||
          body.match(/existing recording[\s\S]{0,220}/i) ||
          [null])[0],
      toast: [...document.querySelectorAll("[role=status], [role=alert]")]
        .map((e) => (e.innerText || "").slice(0, 300))
        .filter(Boolean)
        .slice(0, 8),
      hasContinue: /Continue/i.test(body),
      hasCover: /\bCover\b/i.test(body),
      hasInspo: /Inspo/i.test(body),
      condition: document.querySelector('button[aria-label*="Change condition type"]')?.getAttribute("aria-label") || null,
    };
  });
  return { ok: true, menu, after };
}
