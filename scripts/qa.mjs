import { chromium, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { spawn } from "node:child_process";
import { readFile, mkdir, writeFile } from "node:fs/promises";
import { setTimeout as sleep } from "node:timers/promises";

const port = "3215";
const url = "http://127.0.0.1:" + port;
const output = ".next/qa";
const chapterIds = ["experience", "credentials", "beyond-code", "projects", "feedback", "contact"];
const vitals = await readFile("node_modules/web-vitals/dist/web-vitals.iife.js", "utf8");
const problems = [];
const measurements = [];
const server = spawn(
  process.execPath,
  ["node_modules/next/dist/bin/next", "start", "-p", port, "-H", "127.0.0.1"],
  { windowsHide: true, stdio: "inherit" },
);
let browser;

async function audit(page, label) {
  const result = await new AxeBuilder({ page }).analyze();
  for (const issue of result.violations) {
    console.error(
      label,
      issue.id,
      issue.nodes.length,
      issue.nodes[0].target,
      issue.nodes[0].failureSummary,
    );
    problems.push(label + " • " + issue.id);
  }
  await writeFile(output + "/" + label + ".json", JSON.stringify(result.violations, null, 2));
}

async function checkWidth(page, label) {
  const spill = await page.evaluate(() => {
    if (document.documentElement.scrollWidth <= innerWidth) return [];
    return [...document.querySelectorAll("main *:not(svg *)")]
      .filter(
        (node) => !node.closest(".cover") && node.getBoundingClientRect().right > innerWidth + 1,
      )
      .map((node) => [node.className, node.tagName, node.getBoundingClientRect().right])
      .slice(-8);
  });
  if (spill.length) problems.push(label + " overflow " + JSON.stringify(spill));
}

// Advance the page clock without waiting through multiple sky cycles.
async function checkLightCycle() {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  page.on("pageerror", (err) => problems.push(err.message));
  await page.clock.install();
  await page.goto(url);
  const scene = page.locator(".scene");
  const button = page.locator(".solar-disc");
  await expect(button).toBeInViewport();
  await expect(page.locator(".weather")).toBeVisible();
  await page.clock.pauseAt(new Date(await page.evaluate(() => Date.now() + 1000)));

  const advance = async (ms, phase) => {
    await page.clock.fastForward(ms);
    await expect(scene).toHaveAttribute("data-light", phase);
  };
  await advance(2_000, "Daylight");
  for (const phase of ["Golden hour", "Sunset", "Moonlight", "Dawn", "Daylight"]) {
    await advance(phase === "Golden hour" ? 3_100 : 5_000, phase);
    await expect(scene).toHaveAttribute("data-automatic", "true");
    await expect(scene.locator("[role=status]")).toBeEmpty();
  }
  await advance(3_000, "Daylight");
  await button.press("End");
  await expect(scene).not.toHaveAttribute("data-automatic");
  await advance(4_000, "Moonlight");
  await advance(1_000, "Dawn");

  await page.keyboard.press("Control+k");
  await expect(page.locator(".menu-dialog")).toBeVisible();
  await advance(16_000, "Dawn");
  await page.keyboard.press("Escape");
  await page.evaluate(() => window.scrollTo({ top: innerHeight * 2, behavior: "instant" }));
  await expect(button).not.toBeInViewport();
  await advance(18_000, "Dawn");
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await expect(button).toBeInViewport();
  await advance(4_000, "Dawn");
  await advance(1_000, "Daylight");

  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(".weather").last()).toBeHidden();
  await advance(25_000, "Daylight");
  await button.press("ArrowRight");
  await advance(25_000, "Golden hour");
  await button.press("ArrowLeft");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(page.locator(".weather")).toBeVisible();
  const day = await button.boundingBox();
  await page.mouse.move(day.x + day.width * 0.4, day.y + day.height * 0.27);
  await page.mouse.down();
  await advance(18_000, "Daylight");
  await page.mouse.up();
  await expect(scene).toHaveAttribute("data-light", "Golden hour");
  await advance(4_000, "Golden hour");
  await advance(1_000, "Sunset");
  await page.close();
  console.log("Checked automatic light cycle, manual override and pauses");
}

async function run(width, height, reduce) {
  const touch = width < 900;
  const context = await browser.newContext({
    viewport: { width, height },
    hasTouch: touch,
    isMobile: touch,
    deviceScaleFactor: touch ? 2 : 1,
    reducedMotion: reduce ? "reduce" : "no-preference",
  });
  const page = await context.newPage();
  page.setDefaultTimeout(12000);
  page.on("pageerror", (err) => problems.push(err.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") problems.push(msg.text().slice(0, 300));
  });
  page.on("response", (res) => {
    if (res.status() >= 400) problems.push(res.status() + " " + res.url());
  });
  page.on("requestfailed", (req) => {
    if (req.failure()?.errorText !== "net::ERR_ABORTED") problems.push(req.url());
  });
  await page.addInitScript(
    vitals +
      `
    window.sample = {CLS:0};
    for (const name of ["onLCP","onCLS","onINP","onFCP"]) {
      webVitals[name](v => {
        window.sample[v.name]=v.value;
        if (v.name==="INP") {
          const entry = v.entries[0];
          window.sample.interaction = entry?.target?.className?.toString() || entry?.name;
        }
      },{ reportAllChanges:true });
    }`,
  );
  await page.goto(url, { waitUntil: "load", timeout: 30000 });
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(
      [...document.images]
        .filter((image) => image.loading !== "lazy")
        .map((image) => image.decode()),
    );
  });
  await page.waitForTimeout(850);
  const by = (selector) => page.locator(selector);
  const shot = (name) => page.screenshot({ path: output + "/" + name + width + ".png" });
  const activate = (loc) => (touch ? loc.tap() : loc.click());
  await expect(by("h1")).toHaveAccessibleName("Dhanush Kumar S");
  await expect(by("header .brand")).toHaveText("Alphamoris");
  await expect(by("main h2")).toHaveCount(6);
  if (!touch) {
    for (const file of ["favicon.ico", "icon.svg", "apple-icon.png"]) {
      const icon = by(`head link[rel$="icon"][href^="/${file}"]`);
      const href = await icon.getAttribute("href");
      const response = await page.request.get(new URL(href, url).href);
      expect(response.ok()).toBe(true);
      expect((await response.body()).equals(await readFile("src/app/" + file))).toBe(true);
    }
  }
  expect(await by("main > section[id]").evaluateAll((nodes) => nodes.map((n) => n.id))).toEqual([
    "origin",
    ...chapterIds,
  ]);
  await checkWidth(page, width);
  if (reduce)
    expect(
      await by("h1 span")
        .first()
        .evaluate((node) => getComputedStyle(node).animationName),
    ).toEqual("none");
  await shot("cover");
  await expect(by(".contents a")).toHaveCount(6);
  const field = by(".solar-disc");
  const swipeRight = async (rect) => {
    const gesture = [0.25, 0.36, 0.48, 0.6, 0.72, 0.81, 0.84, 0.85, 0.85].map((x) => ({
      x: rect.x + x * rect.width,
      y: rect.y + rect.height * 0.29,
    }));
    if (touch) {
      const session = await context.newCDPSession(page);
      // Slow the last samples before release. A zero-duration fling consumes the next tap in Chromium.
      for (const [i, p] of gesture.entries()) {
        await page.waitForTimeout(38);
        await session.send("Input.dispatchTouchEvent", {
          type: i ? "touchMove" : "touchStart",
          touchPoints: [p],
        });
      }
      await session.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
      await session.detach();
    } else {
      for (const [i, p] of gesture.entries()) {
        await page.mouse.move(p.x, p.y);
        if (!i) await page.mouse.down();
      }
      await page.mouse.up();
    }
  };
  const cursor = by(".precision");
  const scene = by(".scene");
  await expect(by(".cover input")).toHaveCount(0);
  await expect(scene).toHaveAttribute("data-light", "Daylight");
  const landscapeFilters = () =>
    by(".terrain img, .refuge").evaluateAll((nodes) =>
      nodes.map((el) => getComputedStyle(el).filter),
    );
  const lighting = [await landscapeFilters()];
  await expect(by(".landscape > img")).toBeVisible();
  await expect(field).toBeInViewport();
  await expect(by(".weather")).toHaveCSS("pointer-events", "none");
  await expect(by(".weather")).toHaveCSS("display", reduce ? "none" : "block");
  await expect(by(".landscape .lightning")).toHaveCount(0);
  await expect(by("#contact .bolt")).toHaveCount(0);
  const sun = by(".solar-orb"),
    moon = by(".lunar-orb");
  const topOf = async (el) => (await el.boundingBox()).y;
  const dayY = await topOf(sun);
  const belowRidge = await topOf(moon);
  expect(belowRidge).toBeGreaterThan(dayY);
  await expect(moon).toHaveCSS("opacity", "0");
  await expect(by(".solar-note, header .local-time, #contact footer")).toHaveCount(0);
  await expect(by("header")).not.toContainText(/\bIST\b/);
  await expect(by("#projects")).not.toContainText(
    /Interactive illustrations use sample data|project-reported/i,
  );
  await expect(by("#contact")).not.toContainText(/©|back to top/i);
  const rect = await field.boundingBox();
  const position = { x: rect.width * 0.4, y: rect.height * 0.27 };
  if (!touch) {
    await by(".contents a").first().hover();
    await expect(cursor).toHaveCSS("display", "block");
    await expect(cursor).toHaveAttribute("data-mode", "jump");
    const name = by(".identity h1");
    const period = name.locator("i");
    const bounds = await name.boundingBox();
    await name.hover({ position: { x: 129, y: 65 } });
    await expect(cursor).toHaveAttribute("data-mode", "point");
    await expect(name).toHaveCSS("background-clip", "text");
    await expect(period).toHaveCSS("border-radius", "50%");
    const positionX = () => name.evaluate((el) => getComputedStyle(el).backgroundPositionX);
    const first = await positionX();
    await name.hover({ position: { x: 390, y: 90 } });
    await expect.poll(positionX).not.toBe(first);
    await page.waitForTimeout(350);
    expect(await name.boundingBox()).toEqual(bounds);
    await shot("sunlight");
    const rock = await by(".landscape > img").boundingBox();
    await page.mouse.move(rock.x + rock.width * 0.68, rock.y + rock.height * 0.799);
    await expect(cursor).toHaveAttribute("data-mode", "lens");
    await expect(period).toHaveCSS("border-radius", "0px");
    await page.waitForTimeout(300);
    await shot("lens");
    await field.hover({ position });
    await expect(cursor).toHaveAttribute("data-mode", "light");
    await expect(cursor.locator(".cue span")).toHaveText("Click me");
    expect(await field.evaluate((el) => getComputedStyle(el, "::after").content)).toBe("none");
    await page.waitForTimeout(360);
    await shot("cursor");
    await field.click({ position });
  } else await field.tap({ position });
  await expect(scene).toHaveAttribute("data-light", "Golden hour");
  lighting.push(await landscapeFilters());
  await field.press("Enter");
  await expect(scene).toHaveAttribute("data-light", "Sunset");
  await expect(by(".landscape .lightning")).toHaveCSS("pointer-events", "none");
  await expect(by(".landscape .bolt")).toHaveCount(reduce ? 0 : 1);
  lighting.push(await landscapeFilters());
  await field.press("End");
  await expect(field).toHaveAccessibleName("Change mountain light, currently Moonlight.");
  await expect(scene).toHaveAttribute("data-light", "Moonlight");
  await expect(by(".landscape .lightning")).toHaveCount(0);
  if (!reduce) {
    await expect.poll(() => topOf(sun)).toBeGreaterThan(dayY + rect.height * 0.25);
    await expect.poll(() => topOf(moon)).toBeLessThan(belowRidge - rect.height * 0.1);
  }
  await expect(sun).toHaveCSS("opacity", "0");
  await expect(moon).toHaveCSS("opacity", "1");
  await expect.poll(() => topOf(moon)).toBeCloseTo(dayY, 0);
  expect(await topOf(sun)).toBeGreaterThan(dayY + rect.height * 0.7);
  if (!reduce) await page.waitForTimeout(350);
  await shot("moonlight");
  lighting.push(await landscapeFilters());
  if (width === 390) await audit(page, "night");
  await field.press("Home");
  await expect(scene).toHaveAttribute("data-light", "Dawn");
  lighting.push(await landscapeFilters());
  for (const index of [0, 1]) expect(new Set(lighting.map((pair) => pair[index])).size).toBe(5);
  await field.press("ArrowRight");
  await expect(scene).toHaveAttribute("data-light", "Daylight");
  await swipeRight(await field.boundingBox());
  await expect(scene).toHaveAttribute("data-light", /Sunset|Moonlight/);
  await field.press("Home");
  await field.press("ArrowRight");
  await expect(cursor).toHaveCSS("display", "none");
  if (!touch) {
    const firstRole = by(".roles summary").first();
    await firstRole.hover();
    await expect(cursor).toHaveAttribute("data-mode", "open");
    await firstRole.click();
    await expect(cursor).toHaveAttribute("data-mode", "close");
    await firstRole.click();
    await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  }
  const menu = by("header button");
  await activate(menu);
  await expect(by(".menu-dialog")).toBeVisible();
  await page.waitForTimeout(450);
  await shot("menu");
  await page.keyboard.press("Escape");
  if (!touch) await expect(menu).toBeFocused();
  await page.waitForTimeout(1100);
  const sample = await page.evaluate(() => {
    const resources = performance.getEntriesByType("resource");
    return {
      ...window.sample,
      jsKiB: Math.round(
        resources.filter((r) => r.name.includes(".js")).reduce((t, r) => t + r.encodedBodySize, 0) /
          1024,
      ),
      coverKiB: Math.round(
        resources
          .filter((r) => /pegasus1|ascent|grain/.test(r.name))
          .reduce((n, r) => n + r.encodedBodySize, 0) / 1024,
      ),
    };
  });
  measurements.push({ width, height, reduce, ...sample });
  console.log("Local sample", measurements.at(-1));
  await page.keyboard.press("Control+k");
  await expect(by(".menu-dialog")).toBeVisible();
  if (width === 1440) await audit(page, "menu");
  await page.keyboard.press("Escape");
  const tree = await by("main").ariaSnapshot();
  await writeFile(output + "/reading-" + width + ".txt", tree);
  if (width === 1440 || width === 390) await audit(page, "initial-" + width);
  await page.emulateMedia({ reducedMotion: "reduce" });
  if (!touch) {
    await field.hover({ position });
    await expect(cursor).toHaveCSS("display", "none");
  }
  for (const id of chapterIds) {
    await activate(menu);
    await activate(by(".menu-dialog nav a[href='#" + id + "']"));
    await expect(page).toHaveURL(url + "/#" + id);
    await expect(by("#" + id + "-title")).toBeInViewport();
  }
  await activate(by("header .brand"));
  await expect(by("h1")).toBeInViewport();
  await activate(by(".contents a").first());
  await expect(by("#experience-title")).toBeInViewport();
  await expect(by(".ascent")).toBeVisible();
  await expect(by(".ascent")).not.toHaveAttribute("aria-valuenow", "0");
  const earlyCarriage = await by(".carriage").getAttribute("transform");
  await expect(by(".roles > li")).toHaveCount(9);
  await expect(by(".role-story li")).toHaveCount(18);
  await expect(by(".role-story a")).toHaveCount(0);
  const waypoints = by(".terrain button");
  await expect(waypoints).toHaveCount(9);
  await expect(by(".terrain img")).toHaveAttribute("src", "/headwaters.webp");
  await by(".terrain").evaluate((el) =>
    el.scrollIntoView({ block: "center", behavior: "instant" }),
  );
  const foam = () =>
    by(".terrain canvas").evaluate((el) => {
      const pixels = el.getContext("2d").getImageData(0, 0, el.width, el.height).data;
      let sum = 0;
      for (let i = 3; i < pixels.length; i += 4) sum += pixels[i];
      return sum;
    });
  expect(await foam()).toBe(0);
  if (!touch) {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await expect.poll(foam).toBeGreaterThan(0);
    const frame = await foam();
    await expect.poll(foam).not.toBe(frame);
    // These probes use the waypoint grid. Check upstream, both bends, the pool and the rapids.
    const mask = await by(".terrain canvas").evaluate((el) => {
      const { width, height } = el;
      const pixels = el.getContext("2d").getImageData(0, 0, width, height).data;
      const alpha = ([x, y]) => pixels[4 * ((y - (width - height)) * width + x) + 3];
      return {
        rocks: [
          [126, 426],
          [146, 420],
          [182, 477],
          [349, 516],
          [209, 601],
          [373, 567],
        ].map(alpha),
        river: [
          [204, 322],
          [458, 365],
          [163, 443],
          [375, 480],
          [460, 494],
          [370, 532],
          [309, 576],
          [430, 520],
        ].map(alpha),
      };
    });
    expect(Math.max(...mask.rocks)).toBe(0);
    expect(Math.min(...mask.river)).toBeGreaterThan(100);
    await waypoints.nth(4).hover();
    await expect(by(".roles [data-current=true] h3")).toHaveText("SOLIEUM");
    await expect(by(".precision")).toHaveAttribute("data-river", "");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect.poll(foam).toBe(0);
  }
  for (let i = 8; i > 0; i--) {
    await expect(waypoints.nth(i)).toHaveAccessibleName(new RegExp("^" + (i + 1) + "[.] Show "));
    await activate(waypoints.nth(i));
    const row = by(".roles > li").nth(i);
    await expect(row.locator("details")).toHaveAttribute("open", "");
    await expect(waypoints.nth(i)).toHaveAttribute("aria-current", "true");
    await expect(by(".relief figcaption b")).toHaveText(await row.locator("h3").innerText());
    await activate(row.locator("summary"));
  }
  await activate(waypoints.first());
  await expect(by(".role-story").first()).toBeVisible();
  await by(".terrain img").evaluate((el) => el.decode());
  await shot("route");
  await activate(by(".roles summary").first());
  for (const item of await by(".roles summary").all()) {
    if (touch) await item.tap();
    else {
      await item.focus();
      await page.keyboard.press("Space");
    }
  }
  await expect(by(".role-story:visible")).toHaveCount(9);
  await expect(by(".roles")).not.toContainText("Draft");
  await activate(by(".roles summary").nth(1));
  await expect(by(".role-story:visible")).toHaveCount(8);
  await expect(by(".roles details").first()).toHaveAttribute("open", "");
  await shot("roles");
  await expect(by(".feature .outcome")).toHaveCount(4);
  for (const lead of await by(".feature .outcome").all()) {
    await expect(lead).toBeVisible();
    await expect(lead).toHaveText(/\.$/);
  }
  const brihat = by("#brihat details");
  const reference = by('#guestbook a[href="#brihat"]');
  for (let attempt = 0; attempt < 2; attempt++) {
    await activate(brihat.locator("summary"));
    await expect(brihat).not.toHaveAttribute("open", "");
    await activate(reference);
    await expect(brihat).toHaveAttribute("open", "");
    await expect(brihat.locator("summary")).toBeInViewport();
    await expect(waypoints.nth(3)).toHaveAttribute("aria-current", "true");
    await expect(by(".relief figcaption b")).toHaveText("BRIHAT INFO TECH");
  }
  await shot("recommendation");
  const chips = by(".provider");
  await expect(chips).toHaveCount(9);
  await expect(chips.first()).toHaveAccessibleName("5 AWS credentials");
  const title = by(".card-face h4");
  await expect(title).toHaveCount(5);
  await expect(title.first()).toContainText("Solutions Architect");
  await by(".table-felt").evaluate((el) => el.scrollIntoView({ block: "center" }));
  await by(".card-face img").evaluateAll((nodes) => Promise.all(nodes.map((el) => el.decode())));
  await shot("table");
  if (!touch) {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    const cue = async (target, mode) => {
      await target.hover();
      await expect(cursor).toHaveAttribute("data-mode", mode);
      await expect(cursor).toHaveCSS("display", "block");
    };
    await cue(chips.first(), "deal");
    await cue(by(".shuffle"), "shuffle");
    await cue(by(".card-face a").first(), "external");
    await page.emulateMedia({ reducedMotion: "reduce" });
  }
  const titles = new Set();
  for (const [i, chip] of (await chips.all()).entries()) {
    if (i) await activate(chip);
    await expect(chip).toHaveAttribute("aria-pressed", "true");
    const count = Number(await chip.locator("b").textContent());
    await expect(title).toHaveCount(count);
    for (const label of await title.all()) {
      await expect(label).toBeVisible();
      const text = await label.innerText();
      titles.add(text);
      const overflow = await label.evaluate((el) => el.scrollWidth - el.clientWidth);
      if (overflow > 1) problems.push(width + " title overflow " + text + " " + overflow);
    }
    await expect(by(".card-face .verify")).toHaveCount(i === 7 ? 0 : count);
    await checkWidth(page, width + " provider " + i);
  }
  expect(titles.size).toEqual(22);
  await activate(chips.nth(7));
  await expect(by(".card-face")).toContainText("unavailable");
  await activate(by(".shuffle"));
  await expect(chips.nth(7)).toHaveAttribute("aria-pressed", "false");
  await activate(by(".catalogue summary"));
  await expect(by(".records-list li")).toHaveCount(22);
  await expect(by(".records-list a")).toHaveCount(21);
  await by(".journal").evaluate((el) => el.scrollIntoView({ block: "center" }));
  await by(".album img").evaluateAll((nodes) => Promise.all(nodes.map((el) => el.decode())));
  await shot("album");
  const stories = by(".journal-entry");
  const thumbs = by(".filmstrip button");
  await expect(stories).toHaveCount(4);
  await expect(thumbs).toHaveCount(4);
  for (let i = 0; i < 4; i++) {
    if (i === 1) await activate(by(".album-photos"));
    else if (i === 2) await activate(thumbs.nth(i));
    else await activate(stories.nth(i));
    await expect(stories.nth(i)).toHaveAttribute("aria-expanded", "true");
    await expect(by(".journal-row p:visible")).toHaveCount(1);
    await expect(thumbs.nth(i)).toHaveAttribute("aria-pressed", "true");
    await expect(by(".album-photos img").nth(i)).toHaveAttribute("aria-hidden", "false");
  }
  await activate(by(".album-photos"));
  await expect(stories.first()).toHaveAttribute("aria-expanded", "true");
  if (!touch) {
    await by("#projects").evaluate((el) => el.scrollIntoView());
    await by(".project-index a").first().hover();
    await expect(by(".viewfinder use").first()).toHaveCSS("opacity", "1");
    await shot("signal-mark");
    const wave = by(".project-index .strand").first();
    await expect(wave).toHaveCSS("animation-name", "none");
    await page.emulateMedia({ reducedMotion: "no-preference" });
    const links = by(".project-index a");
    for (const [i, name] of ["modulate", "breathe", "lift-layer", "fold-mail"].entries()) {
      await links.nth(i).hover();
      await expect(links.nth(i).locator(".strand").first()).toHaveCSS("animation-name", name);
    }
    await page.emulateMedia({ reducedMotion: "reduce" });
  }
  await activate(by(".project-index a").first());
  await expect(by("#signal")).toBeInViewport();
  const press = async (selector) => activate(by(selector).first());
  if (!reduce) await page.emulateMedia({ reducedMotion: "no-preference" });
  await by("#signal").evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
  if (!touch) {
    const frames = await page.evaluate(async () => {
      const samples = [];
      let prev = await new Promise(requestAnimationFrame);
      for (let i = 0; i < 60; i++) {
        if (i % 15 === 0) document.querySelector(".service-strip button").click();
        const now = await new Promise(requestAnimationFrame);
        samples.push(now - prev);
        prev = now;
      }
      return {
        fps: Math.round((samples.length * 1000) / samples.reduce((a, b) => a + b, 0)),
        p95ms: Math.round(samples.sort((a, b) => a - b)[56]),
      };
    });
    console.log("Service interruption", frames);
  }
  await by(".latency input").press("End");
  await expect(by(".latency")).toContainText("1620 ms");
  await press(".service-strip button");
  await expect(by(".latency")).toContainText("0 ms completed");
  await expect(by(".voice [role=status]")).toContainText("No transcript");
  await press(".voice .controls button");
  await press(".voice .controls button");
  await expect(by(".voice [role=status]")).toContainText("Redis");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await by(".vision").evaluate((n) => n.scrollIntoView({ block: "center" }));
  await expect
    .poll(() =>
      by(".vision canvas").evaluate((n) => n.getContext("2d").getImageData(150, 100, 1, 1).data[3]),
    )
    .toBe(255);
  const raster = () => by(".vision canvas").evaluate((n) => n.toDataURL());
  const source = await raster();
  await by(".probe input").press("Home");
  await expect(by(".probe")).toContainText("Column 1 ");
  await expect(by(".probe b")).toHaveText("13 / 255");
  await by(".probe input").press("ArrowRight");
  await press(".vision .switch-bank button:last-child");
  expect((await raster()) === source).toBe(false);
  await expect(by(".kernel")).toContainText("Magnitude");
  const edged = await raster();
  await press(".kernel button");
  await expect(by(".vision [role=status]")).toContainText("Your filter");
  await expect.poll(raster).not.toBe(edged);
  await shot("kernel");
  await press(".stream button");
  await press(".stream button:last-child");
  await expect(by(".stream [role=status]")).toContainText("3 waiting");
  await by(".stream").getByText("Index one").click();
  await expect(by(".stream [role=status]")).toContainText("2 waiting");
  await expect(by(".payload")).toContainText("199 KB");
  await press(".stream button");
  await expect(by(".stream [role=status]")).toContainText("8 events");
  await press(".inbox .controls button");
  await expect(by(".inbox [role=status]")).toContainText("Service outage");
  await press(".inbox .switch-bank button:last-child");
  await expect(by(".inbox [role=status]")).toContainText("Release blocked");
  await activate(by(".envelopes").getByRole("button", { name: /Pin Weekly digest/ }));
  await expect(by(".inbox [role=status]")).toContainText("Weekly digest is pinned");
  const notes = by("#projects summary");
  await expect(notes).toHaveCount(11);
  for (const note of await notes.all()) await note.click();
  await expect(by(".case-body:visible")).toHaveCount(11);
  for (const id of ["cross", "roster", "prompt", "trend", "postings", "commerce", "cycle"]) {
    await press("#" + id + " .minor button");
  }
  await press("#roster .controls button:last-child");
  await expect(by("#roster .ticket")).toHaveText("P202504001");
  await press("#prompt button:last-child");
  await expect(by("#prompt .terminal")).toContainText("request_feedback()");
  await press("#prompt button");
  await expect(by("#prompt .terminal")).toContainText("session closed");
  await press("#trend button:last-child");
  await expect(by("#trend output")).toContainText("12:00");
  await expect(by("#postings .listings li")).toHaveCount(2);
  await press("#postings button");
  await expect(by("#postings .listings li")).toHaveCount(3);
  await press("#commerce button:last-child");
  await expect(by("#commerce button b")).toHaveText(["v2", "v1", "v2"]);
  await activate(by("#cycle button").nth(1));
  await activate(by("#cycle button").last());
  await expect(by("#cycle output")).toContainText("Monitor → Thu");
  await by("#cycle").evaluate((el) => el.scrollIntoView({ block: "center" }));
  await shot("compact");
  await press("#cross .controls button:last-child");
  await expect(by("#cross output")).toContainText("Both views show the latest revision.");
  await expect(by(".project-links a[href^='https://github.com/']")).toHaveCount(7);
  await expect(by(".project-links a[href^='https://eco-circuit.vercel.app']")).toHaveCount(1);
  await expect(by(".channels a")).toHaveCount(5);
  await by("#contact").evaluate((el) => el.scrollIntoView({ block: "end", behavior: "instant" }));
  await by(".refuge").evaluate((el) => el.decode());
  if (!touch) {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await expect(by("#contact .bolt")).toHaveCount(1);
    await expect(by(".landscape .bolt")).toHaveCount(0);
    await by(".cabin").hover();
    await expect(cursor).toHaveAttribute("data-mode", "email");
    await page.waitForTimeout(450);
  }
  await expect(by(".ascent")).toHaveAttribute("aria-valuenow", "100");
  await expect(by(".carriage")).not.toHaveAttribute("transform", earlyCarriage);
  await expect(by(".refuge-stars")).toBeInViewport();
  await expect(by(".refuge-stars canvas")).toHaveCount(2);
  await shot("refuge");
  if (!touch) await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(by(".discharge")).toHaveCount(0);
  await expect(by("#contact")).not.toContainText(/copy email/i);
  const emailLinks = by(".reach a[href^='mailto:']");
  await expect(emailLinks).toHaveCount(2);
  const address = await emailLinks.last().innerText();
  expect(address).toContain("@");
  for (const link of await emailLinks.all())
    await expect(link).toHaveAttribute("href", "mailto:" + address);
  expect(
    await by("a[href^='#']").evaluateAll((links) =>
      links.every((a) => document.getElementById(a.hash.slice(1))),
    ),
  ).toBeTruthy();
  await checkWidth(page, width + " expanded");
  if (width === 1440 || width === 390) await audit(page, "expanded-" + width);
  await by(".feature").nth(1).scrollIntoViewIfNeeded();
  await shot("study");
  await expect(by("#guestbook blockquote")).toHaveCount(1);
  await expect(by("#guestbook")).not.toContainText(/draft|preview|Mira|Arun/i);
  await expect(by("#guestbook .mail-nav")).toHaveCount(0);
  const sign = by(".signature>.action");
  await sign.click();
  const form = by(".letter");
  await expect(form).toBeVisible();
  await shot("form");
  await form.getByRole("button", { name: "Night train" }).click();
  await by("form button[type=submit]").click();
  await expect(by("form input").first()).toBeFocused();
  await form.getByLabel("Your name").fill("QA Visitor");
  await form.getByLabel("How we worked together").fill("Project partner");
  await by("textarea").fill("Worked on A & B.");
  await form.getByText("Save on this device").click();
  await expect(form.getByRole("status")).toContainText("saved");
  if (width === 390) await audit(page, "guestbook");
  await page.reload();
  await sign.click();
  await expect(by("textarea")).toHaveValue("Worked on A & B.");
  await by("form button[type=submit]").click();
  await expect(by("form a")).toBeFocused();
  await expect(by("form blockquote")).toContainText("Worked on A & B.");
  const draft = new URL(await by("form a").getAttribute("href"));
  expect(draft.searchParams.get("subject")).toContain("Night train");
  expect(draft.protocol).toEqual("mailto:");
  expect(draft.searchParams.get("body")).toEqual("Worked on A & B.\n\nQA Visitor\nProject partner");
  await form.getByText("Clear note").click();
  await expect(by("textarea")).toHaveValue("");
  await page.keyboard.press("Escape");
  await expect(sign).toBeFocused();
  await activate(reference);
  await expect(page).toHaveURL(url + "/#brihat");
  await page.reload();
  await expect(brihat).toHaveAttribute("open", "");
  await expect(brihat.locator("summary")).toBeInViewport();
  await expect(waypoints.nth(3)).toHaveAttribute("aria-current", "true");
  await context.close();
  console.log("Checked", width);
}

try {
  await mkdir(output, { recursive: true });
  for (let i = 0; i < 80; i++) {
    if (server.exitCode !== null) throw Error("Next server exited");
    if (
      await fetch(url)
        .then((res) => res.ok)
        .catch(() => false)
    )
      break;
    await sleep(250);
  }
  browser = await chromium.launch();
  console.log("Chromium", browser.version());
  await checkLightCycle();
  for (const dimensions of [
    [1440, 900, false],
    [390, 844, false],
    [820, 1180, true],
  ])
    await run(...dimensions);
  await writeFile(output + "/metrics.json", JSON.stringify(measurements, null, 2));
  expect(problems).toEqual([]);
} finally {
  if (problems.length) console.log(problems.slice(0, 12));
  server.kill();
  await browser?.close();
}
