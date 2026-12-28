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
  page.setDefaultTimeout(6000);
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
      webVitals[name](v => window.sample[v.name]=v.value,{ reportAllChanges:true });
    }`,
  );
  await page.goto(url, { waitUntil: "load", timeout: 30000 });
  await page.evaluate(async () => {
    await document.fonts.ready;
    await document.querySelector(".landscape img").decode();
  });
  await page.waitForTimeout(850);
  const by = (selector) => page.locator(selector);
  const shot = (name) => page.screenshot({ path: output + "/" + name + width + ".png" });
  const activate = (loc) => (touch ? loc.tap() : loc.click());
  const toggle = by(".cover-controls button");
  await expect(by("h1")).toHaveAccessibleName("Alpha Moris");
  await expect(by("main h2")).toHaveCount(6);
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
  await activate(toggle);
  await expect(by("#specimens")).toBeVisible();
  await expect(by("#specimens .folds a")).toHaveCount(4);
  await page.waitForTimeout(reduce ? 60 : 850);
  await shot("folds");
  await activate(by("#specimens .folds a").first());
  await expect(by("#signal h3")).toBeInViewport();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await activate(by(".brand").first());
  await expect(by("h1")).toBeInViewport();
  if (!touch) {
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
    const pos = await toggle.boundingBox();
    await page.mouse.move(pos.x + 40, pos.y + 22);
    await page.mouse.down();
    await page.mouse.move(pos.x + 40, pos.y - 65, { steps: 12 });
    await page.mouse.up();
    await expect(by("#specimens")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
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
        resources.find((r) => r.name.includes("ascent"))?.encodedBodySize / 1024,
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
  for (const id of chapterIds) {
    await activate(menu);
    await activate(by(".menu-dialog nav a[href='#" + id + "']"));
    await expect(page).toHaveURL(url + "/#" + id);
    await expect(by("#" + id + "-title")).toBeInViewport();
  }
  await activate(by(".top-link"));
  await expect(by("h1")).toBeInViewport();
  await activate(by(".cover-controls a"));
  await expect(by("#experience-title")).toBeInViewport();
  await expect(by(".roles li")).toHaveCount(9);
  for (const item of await by(".weave button").all()) {
    await activate(item);
    await expect(item).toHaveAttribute("aria-pressed", "true");
  }
  await expect(by(".connection-caption b")).toHaveText("Mentoring");
  for (const item of await by("#experience summary").all()) await item.click();
  await expect(by(".role-story:visible")).toHaveCount(3);
  await activate(by(".seal-machine button").last());
  const wheel = by(".wheel");
  await expect(wheel).toHaveAttribute("aria-valuenow", "2");
  await wheel.focus();
  await page.keyboard.press("End");
  await expect(by(".credential-press li")).toContainText("unavailable");
  await page.keyboard.press("ArrowRight");
  await expect(wheel).toHaveAttribute("aria-valuenow", "1");
  await wheel.evaluate((el) => el.scrollIntoView({ block: "center" }));
  const bounds = await wheel.boundingBox();
  if (touch)
    await page.touchscreen.tap(bounds.x + bounds.width * 0.9, bounds.y + bounds.height * 0.5);
  else {
    await page.mouse.move(bounds.x + bounds.width * 0.5, bounds.y + bounds.height * 0.1);
    await page.mouse.down();
    await page.mouse.move(bounds.x + bounds.width * 0.88, bounds.y + bounds.height * 0.5, {
      steps: 10,
    });
    await page.mouse.up();
  }
  await expect(wheel).not.toHaveAttribute("aria-valuenow", "1");
  await activate(by(".catalogue summary"));
  const records = by(".catalogue details li");
  await expect(records).toHaveCount(22);
  await expect(by(".catalogue details a")).toHaveCount(21);
  await by("#issuer").selectOption({ label: "Postman" });
  await expect(records).toHaveCount(1);
  await expect(records).toContainText("unavailable");
  await by("#issuer").selectOption("");
  await expect(records).toHaveCount(22);
  await by("#beyond-code img").scrollIntoViewIfNeeded();
  await by("#beyond-code img").evaluate((node) => node.decode());
  await activate(by(".field-print button"));
  await expect(by(".verso")).toHaveAttribute("aria-hidden", "false");
  await activate(by(".field-print button"));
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
  await press(".service-strip button");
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
  await press(".stream button");
  await expect(by(".stream [role=status]")).toContainText("8 events");
  await press(".inbox .controls button");
  await expect(by(".inbox [role=status]")).toContainText("Service outage");
  await press(".inbox .switch-bank button:last-child");
  await expect(by(".inbox [role=status]")).toContainText("Release blocked");
  const notes = by("#projects summary");
  await expect(notes).toHaveCount(11);
  for (const note of await notes.all()) await note.click();
  await expect(by(".case-body:visible")).toHaveCount(11);
  for (const id of ["cross", "roster", "prompt", "trend", "postings", "commerce", "cycle"]) {
    await press("#" + id + " .minor button");
    await expect(by("#" + id + " .proof-link a")).toBeVisible();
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
  await expect(by(".print-list li")).toHaveCount(11);
  await press("#cross .controls button:last-child");
  await expect(by(".print-list li").last()).toContainText("Both up to date");
  const download = page.waitForEvent("download");
  await press(".print-options button");
  const svg = await readFile(await (await download).path(), "utf8");
  expect(svg.includes("Both up to date")).toBeTruthy();
  expect(svg.includes("1 -1 0 / -1 4 -1 / 0 -1 0")).toBeTruthy();
  expect(
    await page.evaluate(
      (s) => !new DOMParser().parseFromString(s, "image/svg+xml").querySelector("parsererror"),
      svg,
    ),
  ).toBe(true);
  await shot("edition");
  await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  await expect(by(".sun-print")).toBeInViewport();
  await shot("return");
  await activate(by(".sun-print"));
  await expect(by("#print")).toBeInViewport();
  await press("#cycle summary");
  await press('.print-list a[href="#cycle"]');
  await expect(by("#cycle output")).toBeVisible();
  await expect(by(".project-links a[href^='https://github.com/']")).toHaveCount(7);
  await expect(by(".project-links a[href^='https://eco-circuit.vercel.app']")).toHaveCount(1);
  await expect(by(".channels a")).toHaveCount(5);
  await expect(by(".reach a[href^='mailto:']")).toHaveCount(2);
  expect(
    await by("a[href^='#']").evaluateAll((links) =>
      links.every((a) => document.getElementById(a.hash.slice(1))),
    ),
  ).toBeTruthy();
  await checkWidth(page, width + " expanded");
  if (width === 1440 || width === 390) await audit(page, "expanded-" + width);
  await by(".feature").nth(1).scrollIntoViewIfNeeded();
  await shot("study");
  const sign = by(".signature>.action");
  await sign.click();
  const form = by(".letter");
  await expect(form).toBeVisible();
  await shot("form");
  await by("form button[type=submit]").click();
  await expect(by("form input").first()).toBeFocused();
  await form.getByLabel("Your name").fill("QA Visitor");
  await form.getByLabel("How we worked together").fill("Project partner");
  await by("textarea").fill("Worked on A & B.");
  await form.getByText("Save draft locally").click();
  await expect(form.getByRole("status")).toContainText("saved");
  if (width === 390) await audit(page, "guestbook");
  await page.reload();
  await sign.click();
  await expect(by("textarea")).toHaveValue("Worked on A & B.");
  await by("form button[type=submit]").click();
  await expect(by("form a")).toBeFocused();
  await expect(by("form blockquote")).toContainText("Worked on A & B.");
  const draft = new URL(await by("form a").getAttribute("href"));
  expect(draft.protocol).toEqual("mailto:");
  expect(draft.searchParams.get("body")).toEqual("Worked on A & B.\n\nQA Visitor\nProject partner");
  await form.getByText("Clear draft").click();
  await expect(by("textarea")).toHaveValue("");
  await page.keyboard.press("Escape");
  await expect(sign).toBeFocused();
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
