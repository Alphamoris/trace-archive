import { chromium, expect } from "@playwright/test";
import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const browser = await chromium.launch();
const folder = ".next/preview";
await mkdir(folder, { recursive: true });
try {
  const sizes = [
    [320, 568],
    [667, 375],
    [1440, 900],
    [390, 844],
    [820, 1180],
    [1280, 720],
    [360, 740],
    [1024, 768],
    [1920, 1080],
    [768, 1024],
  ];
  for (const [width, height] of sizes) {
    const page = await browser.newPage({
      viewport: { width, height },
      isMobile: width < 900,
      hasTouch: width < 900,
      reducedMotion: "reduce",
    });
    page.on("pageerror", (err) => console.error(err.message.slice(0, 300)));
    page.on("console", (msg) => {
      if (msg.type() === "error") console.error(msg.text().slice(0, 400));
    });
    await page.goto("http://127.0.0.1:3214", { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    if (!(await page.locator("h1").count()))
      throw Error((await page.locator("body").innerText()).slice(0, 500));
    await page.waitForTimeout(400);
    const snap = async (name) => {
      const shot = await page.screenshot();
      await sharp(shot)
        .resize(Math.min(width, 1300))
        .png()
        .toFile(folder + "/" + name + width + ".png");
    };
    await snap("hero");
    if (width === 320 || width === 667) {
      await page.locator(".pull").tap();
      await expect(page.locator("#specimens")).toBeInViewport();
      await snap("sheet");
      await expect(page.locator("#specimens .sheet-end")).toBeInViewport({ ratio: 0.98 });
      await page.locator("#specimens .folds a").nth(1).tap();
      await expect(page.locator("#lungs h3")).toBeInViewport();
      await page.locator(".kernel button").first().tap();
      await page.locator("header .brand").tap();
      await expect(page.locator(".sun-print")).toBeInViewport();
      await snap("return");
      await page.locator(".sun-print").tap();
      await expect(page.locator("#print")).toBeInViewport();
    }
    if (width === 1440) {
      await page.keyboard.press("Tab");
      await expect(page.locator(".skip")).toBeFocused();
      await page.keyboard.press("Enter");
      await page.keyboard.press("Tab");
      await expect(page.locator(".weave button").first()).toBeFocused();
      await page.keyboard.press("Space");
      await expect(page.locator(".connection-caption b")).toHaveText("Next.js");
      await page.locator(".toolkit summary").focus();
      await page.keyboard.press("Space");
      await expect(page.locator(".toolkit")).toHaveAttribute("open", "");
      await page.keyboard.press("Space");
      await page.keyboard.press("Control+k");
      await page.keyboard.press("Tab");
      await expect(page.locator(".menu-dialog .close")).toBeFocused();
      await page.keyboard.press("Tab");
      await page.keyboard.press("Enter");
      await expect(page.locator("#experience-title")).toBeInViewport();
    }
    if (width === 1440 || width === 390 || width === 820) {
      const chapters = page.locator("main > section[id]:not(#origin)");
      for (const section of await chapters.all()) {
        await section.evaluate((node) => node.scrollIntoView());
        await page.waitForTimeout(200);
        await snap(await section.getAttribute("id"));
      }
    }
    if (width === 1440 || width === 390) {
      for (const id of ["signal", "lungs", "pipeline", "mail", "print"]) {
        await page.locator("#" + id).evaluate((n) => n.scrollIntoView());
        await page.waitForTimeout(150);
        await snap(id);
      }
      await page.locator(".pull").click();
      await page.evaluate(() => window.scrollTo(0, 0));
      await snap("sheet");
      await page.locator(".pull").click();
      await page.locator(".field-print button").click();
      await page.locator(".field-print").evaluate((n) => n.scrollIntoView({ block: "center" }));
      await snap("back");
    }
    await page.evaluate(() => {
      for (const panel of document.querySelectorAll("main details")) panel.open = true;
    });
    const actual = await page.evaluate(() => document.documentElement.scrollWidth);
    console.log(width, actual);
    expect(actual).toEqual(width);
    await page.close();
  }
} finally {
  await browser.close();
}
