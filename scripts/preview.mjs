import { chromium, expect } from "@playwright/test";
import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const browser = await chromium.launch();
const folder = ".next/preview";
await mkdir(folder, { recursive: true });
try {
  if (process.argv.includes("--social")) {
    const page = await browser.newPage({
      viewport: { width: 1200, height: 630 },
      reducedMotion: "reduce",
    });
    await page.goto("http://127.0.0.1:3214");
    await page.addStyleTag({
      content: `
      header.masthead:not(.scrolled) {padding:30px var(--gutter)}
      .contents,header .mast-middle,header .touch-link,header .menu-button {display:none!important}
      .cover{height:630px;min-height:0}
      .identity{top:23%}
      .identity h1{font-size:124px}
      .scene:after{display:none}
      .landscape{--span:105%}
    `,
    });
    await page.evaluate(() => document.fonts.ready);
    await page.locator(".landscape img").evaluate((el) => el.decode());
    await page.waitForTimeout(550);
    await page.screenshot({ path: "src/app/opengraph-image.jpg", quality: 92 });
    await page.close();
  }
  const sizes = process.argv.includes("--cover")
    ? [
        [1440, 900],
        [390, 844],
      ]
    : process.argv.includes("--social")
      ? []
      : [
          [1440, 900],
          [390, 844],
          [320, 568],
          [667, 375],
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
    await page.locator(".solar-disc").evaluate((n) => n.setAttribute("data-invite", ""));
    await snap("invite");
    const promptValid = await page.locator(".solar-note").evaluate((el) => {
      const { x, y, right, bottom } = el.getBoundingClientRect();
      const centers = [
        [x + 10, y + 10],
        [right - 10, y + 10],
        [x + 10, bottom - 9],
        [right - 10, bottom - 9],
      ];
      return centers.every(([u, v]) => el.contains(document.elementFromPoint(u, v)));
    });
    expect(promptValid, "Visible prompt at width " + width).toBe(true);
    if (width === 1440 && !process.argv.includes("--cover")) {
      await page.emulateMedia({ reducedMotion: "no-preference" });
      await page.locator("h1").hover({ position: { x: 170, y: 82 } });
      await page.waitForTimeout(550);
      await snap("ink");
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.mouse.move(5, 5);
    }
    if (process.argv.includes("--cover")) {
      for (let i = 0; i < 4; i++) {
        await page.locator(".solar-disc").press("Enter");
        await page.waitForTimeout(120);
        await snap("light" + i);
      }
      await page.close();
      continue;
    }
    if (width === 1440) {
      await page.keyboard.press("Tab");
      await expect(page.locator(".skip")).toBeFocused();
      await page.keyboard.press("Enter");
      await page.keyboard.press("Tab");
      await page.locator(".roles summary").first().focus();
      await page.keyboard.press("Space");
      await expect(page.locator(".roles details").first()).toHaveAttribute("open", "");
      await page.keyboard.press("Space");
      await page.keyboard.press("Control+k");
      await page.keyboard.press("Tab");
      await expect(page.locator(".menu-dialog .close")).toBeFocused();
      await page.keyboard.press("Tab");
      await page.keyboard.press("Enter");
      await expect(page.locator("#experience-title")).toBeInViewport();
    }
    if ([320, 390, 820, 1440].includes(width)) {
      const chapters = page.locator("main > section[id]:not(#origin)");
      for (const section of await chapters.all()) {
        await section.evaluate((node) => node.scrollIntoView());
        await page.waitForTimeout(200);
        const id = await section.getAttribute("id");
        if (id === "experience" || id === "feedback")
          await section
            .locator(".terrain img, #guestbook img")
            .first()
            .evaluate((img) => img.decode());
        await snap(id);
        if (id === "projects") {
          await page.locator(".preface").evaluate((n) => n.scrollIntoView({ behavior: "instant" }));
          await snap("spacing");
          if (width >= 1000) {
            const rects = await page
              .locator("#signal .project-copy, #signal .machine")
              .evaluateAll((nodes) => nodes.map((n) => n.getBoundingClientRect().top));
            expect(Math.abs(rects[0] - rects[1])).toBeLessThan(3);
          }
        }
        if (id === "feedback") {
          await page.getByRole("button", { name: "Next note" }).click();
          await expect(page.locator("#guestbook strong")).toHaveText("Mira");
          await page.locator("#guestbook img").evaluate((img) => img.decode());
          await snap("nextnote");
          await page.keyboard.press("ArrowRight");
          await expect(page.locator("#guestbook strong")).toHaveText("Arun");
          await page.getByRole("button", { name: "Read next postcard" }).click();
          await expect(page.locator("#guestbook strong")).toHaveText("Shivam");
          await page.locator(".signature > .action").click();
          await page
            .locator(".stamp-picker img")
            .evaluateAll((images) => Promise.all(images.map((el) => el.decode())));
          await snap("form");
          await page.keyboard.press("Escape");
        }
      }
    }
    if (width === 320 || width === 390 || width === 1440) {
      await page.locator(".table-felt").evaluate((el) => el.scrollIntoView({ block: "center" }));
      await page.locator(".card-face img").evaluate((el) => el.decode());
      const sizes = await page.evaluate(() => {
        const style = document.createElement("style");
        style.textContent = ".card-face { animation:none !important }";
        document.head.append(style);
        const face = document.querySelector(".card-face");
        const heading = face.querySelector("h4");
        const original = heading.textContent;
        const heights = [...document.querySelectorAll(".records-list strong")].map((item, i) => {
          heading.textContent = item.textContent;
          return {
            i,
            title: item.textContent,
            h: heading.offsetHeight,
            space:
              face.getBoundingClientRect().bottom -
              face.querySelector("a").getBoundingClientRect().bottom,
          };
        });
        heading.textContent = original;
        return heights.sort((a, b) => b.h - a.h)[0];
      });
      console.log("Longest card", width, sizes);
      expect(sizes.space).toBeGreaterThan(5);
    }
    if (width === 1440 || width === 390) {
      for (const id of ["signal", "lungs", "pipeline", "mail"]) {
        await page.locator("#" + id).evaluate((n) => n.scrollIntoView());
        await page.waitForTimeout(150);
        await snap(id);
      }
      await page.locator("header .brand").click();
      const prompt = page.locator(".solar-note");
      await expect(prompt).toHaveCSS("opacity", "1", { timeout: 7000 });
      await snap("return");
      if (width === 390) await prompt.tap({ timeout: 5000 });
      else await prompt.click({ timeout: 5000 });
      await expect(page.locator(".scene")).toHaveAttribute("data-light", "Golden hour");
      await page.locator(".solar-disc").press("End");
      await snap("night");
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
