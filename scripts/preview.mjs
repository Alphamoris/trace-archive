import { chromium, expect } from "@playwright/test";
import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const browser = await chromium.launch();
const folder = ".next/preview";
await mkdir(folder, { recursive: true });
try {
  if (process.argv.includes("--cycle")) {
    const viewport = { width: 1280, height: 800 };
    const page = await browser.newPage({
      viewport,
      recordVideo: { dir: folder, size: viewport },
      reducedMotion: "no-preference",
    });
    await page.goto("http://127.0.0.1:3214");
    const scene = page.locator(".scene");
    await expect(scene).toHaveAttribute("data-light", "Daylight");
    for (const phase of ["Golden hour", "Sunset", "Moonlight", "Dawn", "Daylight"]) {
      await expect(scene).toHaveAttribute("data-light", phase, { timeout: 20_000 });
      await expect(scene).toHaveAttribute("data-automatic", "true");
      await page.waitForTimeout(1900);
      await expect(page.locator(".weather")).toHaveCount(1);
      await expect(page.locator(".range-previous")).toHaveCount(0);
      const orb = page.locator(phase === "Moonlight" ? ".lunar-orb" : ".solar-orb");
      const point = await orb.evaluate((el) => {
        const box = el.getBoundingClientRect();
        const x = box.x + box.width * 0.36;
        const y = box.y + box.height * 0.13;
        return document.elementFromPoint(x, y) === el ? { x, y } : null;
      });
      expect(point, phase + " above the ridge").not.toBeNull();
      if (phase === "Daylight") {
        await page.mouse.move(point.x, point.y);
        await expect(page.locator(".precision .cue")).toHaveText("Click me");
        await page.waitForTimeout(1100);
        await page.mouse.click(point.x, point.y);
        await expect(scene).toHaveAttribute("data-light", "Golden hour");
        await expect(scene).not.toHaveAttribute("data-automatic");
        await page.mouse.move(4, 4);
        await page.waitForTimeout(2400);
      }
      console.log("Checked", phase);
    }
    const video = page.video();
    await page.close();
    await video.saveAs(folder + "/cycle.webm");
    await video.delete();
  }
  if (process.argv.includes("--film")) {
    const viewport = { width: 1440, height: 900 };
    const page = await browser.newPage({
      viewport,
      recordVideo: { dir: folder, size: viewport },
      reducedMotion: "no-preference",
    });
    await page.goto("http://127.0.0.1:3214");
    await page.evaluate(() => document.fonts.ready);
    await page.locator(".landscape > img").evaluate((el) => el.decode());
    await page.waitForTimeout(550);
    const sun = page.locator(".solar-disc");
    const change = (key) =>
      sun.evaluate(
        (el, key) => el.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true })),
        key,
      );
    for (const [key, ms] of [
      ["Home", 3900],
      ["ArrowRight", 6700],
      ["ArrowRight", 3750],
      ["ArrowRight", 3800],
      ["End", 4800],
    ]) {
      await change(key);
      await page.waitForTimeout(ms);
    }
    await change("Home");
    await page.waitForTimeout(3100);
    await change("ArrowRight");
    await page.waitForTimeout(2200);
    const visit = async (selector, offset) =>
      page
        .locator(selector)
        .evaluate(
          (el, y) =>
            window.scrollBy({ top: el.getBoundingClientRect().top - y, behavior: "smooth" }),
          offset,
        );
    await visit(".terrain", 114);
    await page.locator(".terrain img").evaluate((el) => el.decode());
    await page.waitForTimeout(2450);
    await visit(".table-felt", 254);
    await page.waitForTimeout(3000);
    for (const i of [1, 2]) {
      await page
        .locator(".provider")
        .nth(i)
        .evaluate((el) => el.click());
      await page.waitForTimeout(1800);
    }
    await visit(".journal", 288);
    await page.waitForTimeout(2500);
    for (const i of [1, 2, 3]) {
      await page
        .locator(".journal-entry")
        .nth(i)
        .evaluate((el) => el.click());
      await page.waitForTimeout(1750);
    }
    await page
      .locator("#contact")
      .evaluate((el) => el.scrollIntoView({ block: "end", behavior: "smooth" }));
    await page.locator(".refuge").evaluate((el) => el.decode());
    await page.waitForTimeout(5200);
    const video = page.video();
    await page.close();
    await video.saveAs(folder + "/phases.webm");
    await video.delete();
  }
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
    await page.locator(".landscape > img").evaluate((el) => el.decode());
    await page.waitForTimeout(550);
    await page.screenshot({ path: "src/app/opengraph-image.jpg", quality: 92 });
    await page.close();
  }
  const sizes = process.argv.includes("--feature")
    ? [
        [1440, 900],
        [390, 844],
        [820, 1180],
        [320, 568],
        [1024, 768],
      ]
    : process.argv.includes("--cover")
      ? [
          [1440, 900],
          [390, 844],
        ]
      : process.argv.includes("--social") ||
          process.argv.includes("--film") ||
          process.argv.includes("--cycle")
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
    if (process.argv.includes("--feature")) {
      const disc = page.locator(".solar-disc");
      await snap("daylight");
      if (width === 1440) {
        await disc.press("End");
        await disc.blur();
        await snap("nightsky");
        await disc.press("Home");
        await disc.press("ArrowRight");
        await disc.blur();
      }
      const center = async (selector) =>
        page
          .locator(selector)
          .evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
      for (const [i, name] of [
        [0, "aws"],
        [1, "ms"],
        [2, "rubrik"],
        [3, "palantir"],
        [5, "meta"],
      ]) {
        await center(".table-felt");
        await page
          .locator(".provider")
          .nth(i)
          .evaluate((el) => el.click());
        await center(".table-felt");
        await page
          .locator(".card-face img")
          .evaluateAll((nodes) => Promise.all(nodes.map((el) => el.decode())));
        await page.waitForTimeout(90);
        await snap(name);
      }
      await center(".journal");
      await page
        .locator(".album img")
        .evaluateAll((nodes) => Promise.all(nodes.map((el) => el.decode())));
      await snap("album");
      const entries = page.locator(".journal-entry");
      for (let i = 1; i < (await entries.count()); i++) {
        await entries.nth(i).evaluate((el) => el.click());
        await snap("story" + i + "-");
      }
      await page.close();
      console.log("Checked", width);
      continue;
    }
    if (process.argv.includes("--weather")) {
      // Freeze only the lightning pulse at peak brightness. The sky and water run in real time.
      await page.addStyleTag({
        content:
          ".lightning :is(.discharge,.bolt){animation-play-state:paused; animation-delay:-115ms}",
      });
      await page.emulateMedia({ reducedMotion: "no-preference" });
      const sun = page.locator(".solar-disc");
      const sky = page.locator(".weather");
      const capture = async (name, key, delay) => {
        await sun.press(key);
        await sun.blur();
        await page.waitForTimeout(delay);
        if (name === "sunset") {
          await expect(page.locator(".landscape .discharge")).toHaveCSS("opacity", /^(1|0\.9)/);
        } else {
          await expect(page.locator(".landscape .lightning")).toHaveCount(0);
        }
        await snap(name);
        await sky.evaluate((el) => {
          el.previousFrame = el.toDataURL();
        });
        await expect
          .poll(() => sky.evaluate((el) => el.toDataURL() !== el.previousFrame))
          .toBe(true);
      };
      await capture("dawn", "Home", 2350);
      await capture("birds", "ArrowRight", 2360);
      await capture("snow", "ArrowRight", 2480);
      await capture("sunset", "ArrowRight", 2260);
      await capture("meteor", "End", 3160);
      await page
        .locator(".terrain")
        .evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
      await page.locator(".terrain img").evaluate((el) => el.decode());
      await page.waitForTimeout(350);
      if (width === 1440) {
        const canvas = page.locator(".terrain canvas");
        for (let i = 1; i <= 3; i++) {
          const png = await canvas.evaluate((el) => el.toDataURL());
          await sharp(Buffer.from(png.split(",")[1], "base64"))
            .png()
            .toFile(folder + "/flow" + i + ".png");
          await page.waitForTimeout(115);
        }
      }
      await snap("current");
      await page
        .locator("#contact")
        .evaluate((el) => el.scrollIntoView({ block: "end", behavior: "instant" }));
      await page.locator(".refuge").evaluate((el) => el.decode());
      await expect(page.locator("#contact .discharge")).toHaveCSS("opacity", /^(1|0\.9)/);
      await snap("bolt");
      if (width === 1440) {
        const channel = page.locator("#contact .bolt path").last();
        const first = await channel.getAttribute("d");
        await expect(channel).not.toHaveAttribute("d", first, { timeout: 10500 });
        await snap("bolt2-");
      }
      await page.emulateMedia({ reducedMotion: "reduce" });
      await expect(page.locator(".discharge")).toHaveCount(0);
      await expect(sky).toBeHidden();
      await page.close();
      console.log("Weather checked", width);
      continue;
    }
    await snap("hero");
    const visibleSun = await page.locator(".solar-orb").evaluate((el) => {
      const { left, top, width, height } = el.getBoundingClientRect();
      return document.elementFromPoint(left + width * 0.4, top + height * 0.27) === el;
    });
    expect(visibleSun, "Sun hit area at width " + width).toBe(true);
    const lightOnName = async (label) => {
      await page.emulateMedia({ reducedMotion: "no-preference" });
      await page.locator("h1").hover({ position: { x: 170, y: 82 } });
      await page.waitForTimeout(550);
      await snap(label);
      await page.emulateMedia({ reducedMotion: "reduce" });
      await expect(page.locator("h1 i")).toHaveCSS("border-radius", "0px");
      await page.mouse.move(5, 5);
    };
    if (width === 1440) await lightOnName("sunlight");
    if (process.argv.includes("--cover")) {
      for (let i = 0; i < 4; i++) {
        await page.locator(".solar-disc").press("Enter");
        await page.waitForTimeout(120);
        await snap("light" + i);
        if (width === 1440) await lightOnName("sunlight" + i + "-");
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
    if ([320, 390, 820, 1280, 1440].includes(width)) {
      const terrain = page.locator(".terrain");
      await terrain.scrollIntoViewIfNeeded();
      await terrain.locator("img").evaluate((img) => img.decode());
      await page.locator(".career").evaluate((n) => n.scrollIntoView({ behavior: "instant" }));
      await page.waitForTimeout(180);
      await snap("river");
      if (width === 1440) {
        const disc = page.locator(".solar-disc");
        for (const phase of ["golden", "sunset", "moon", "dawn", "day"]) {
          await disc.press("Enter");
          await page.locator(".career").evaluate((n) => n.scrollIntoView({ behavior: "instant" }));
          await page.waitForTimeout(120);
          await snap("river-" + phase);
          await page
            .locator("#contact")
            .evaluate((n) => n.scrollIntoView({ block: "end", behavior: "instant" }));
          await page.locator(".refuge").evaluate((n) => n.decode());
          await page.waitForTimeout(120);
          await snap("refuge-" + phase);
        }
      }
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
      await page
        .locator(".card-face img")
        .evaluateAll((nodes) => Promise.all(nodes.map((el) => el.decode())));
      await expect(page.locator(".card-face")).toHaveCount(5);
      await snap("deck");
    }
    if (width === 1440 || width === 390) {
      for (const id of ["signal", "lungs", "pipeline", "mail"]) {
        await page.locator("#" + id).evaluate((n) => n.scrollIntoView());
        await page.waitForTimeout(150);
        await snap(id);
      }
      await page.locator("header .brand").click();
      const sun = page.locator(".solar-orb");
      await expect(sun).toBeInViewport();
      await snap("return");
      const box = await sun.boundingBox();
      const position = { x: box.width * 0.4, y: box.height * 0.27 };
      if (width === 390) await sun.tap({ position });
      else await sun.click({ position });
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
