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
  await expect(by(".landscape img")).toBeVisible();
  await expect(field).toBeInViewport();
  const rect = await field.boundingBox();
  const position = { x: rect.width * 0.4, y: rect.height * 0.27 };
  if (!touch) {
    await by(".contents a").first().hover();
    await expect(cursor).toHaveCSS("display", "block");
    await expect(cursor).toHaveAttribute("data-mode", "jump");
    await by("h1").hover({ position: { x: 129, y: 65 } });
    await expect(cursor).toHaveAttribute("data-mode", "ink");
    await page.waitForTimeout(250);
    await expect(by(".pencil")).toBeVisible();
    await shot("ink");
    const rock = await by(".landscape img").boundingBox();
    await page.mouse.move(rock.x + rock.width * 0.68, rock.y + rock.height * 0.799);
    await expect(cursor).toHaveAttribute("data-mode", "lens");
    await page.waitForTimeout(300);
    await shot("lens");
    if (width === 1440) {
      await expect(by(".solar-note")).toHaveCSS("opacity", "1", { timeout: 6000 });
      await expect(by(".solar-note")).toContainText("Golden hour");
    }
    await field.hover({ position });
    await expect(cursor).toHaveAttribute("data-mode", "light");
    await page.waitForTimeout(360);
    await shot("cursor");
    await field.click({ position });
  } else await field.tap({ position });
  await expect(scene).toHaveAttribute("data-light", "Golden hour");
  await field.press("Enter");
  await expect(scene).toHaveAttribute("data-light", "Sunset");
  await expect(by(".solar-note")).toContainText("Moonlight");
  await field.press("End");
  await expect(by(".solar-note")).toContainText("Dawn");
  await expect(field).toHaveAccessibleName(/Moonlight.*Time for me to rise.*Dawn/);
  await expect(scene).toHaveAttribute("data-light", "Moonlight");
  await page.waitForTimeout(260);
  await shot("moonlight");
  if (width === 390) await audit(page, "night");
  await field.press("Home");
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
  await activate(by(".top-link"));
  await expect(by("h1")).toBeInViewport();
  await activate(by(".contents a").first());
  await expect(by("#experience-title")).toBeInViewport();
  await expect(by(".roles > li")).toHaveCount(9);
  await expect(by(".role-story li")).toHaveCount(18);
  await expect(by(".role-story a")).toHaveCount(0);
  const waypoints = by(".terrain button");
  await expect(waypoints).toHaveCount(9);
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
  const chips = by(".provider");
  await expect(chips).toHaveCount(9);
  await expect(chips.first()).toHaveAccessibleName("5 AWS credentials");
  const title = by(".card-face h4");
  await expect(title).toContainText("Solutions Architect");
  const stack = by(".stacked");
  await by(".table-felt").evaluate((el) => el.scrollIntoView({ block: "center" }));
  await by(".card-face img").evaluate((el) => el.decode());
  await shot("table");
  // The card must keep its own bounds even when tilt transforms are disabled.
  const face = await by(".card-face").boundingBox();
  expect(face.y + face.height).toBeLessThan((await by(".turn-card").boundingBox()).y);
  await swipeRight(await stack.boundingBox());
  await expect(by(".turn-card")).toContainText("5 / 5");
  const nextCard = by(".turn-card button").last();

  await activate(nextCard);
  await expect(title).toContainText("Solutions Architect");
  if (!touch) {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    const cue = async (target, mode) => {
      await target.hover();
      await expect(cursor).toHaveAttribute("data-mode", mode);
      await expect(cursor).toHaveCSS("display", "block");
    };
    await cue(chips.first(), "deal");
    await cue(by(".shuffle"), "shuffle");
    await cue(stack, "swipe");
    await expect(stack).toHaveCSS("cursor", "none");
    await cue(by(".card-face a"), "external");
    await cue(nextCard, "next");
    await page.emulateMedia({ reducedMotion: "reduce" });
  }
  const titles = new Set();
  for (const [i, chip] of (await chips.all()).entries()) {
    if (i) await activate(chip);
    await expect(chip).toHaveAttribute("aria-pressed", "true");
    const count = Number(await chip.locator("b").textContent());
    if (count === 1) await expect(nextCard).toBeDisabled();
    for (let n = 0; n < count; n++) {
      if (n) await activate(nextCard);
      const text = await title.innerText();
      titles.add(text);
      const extra = await by(".card-face").evaluate((el) => el.scrollHeight - el.clientHeight);
      if (extra > 1) problems.push(width + " card overflow " + text + " " + extra);
    }
  }
  expect(titles.size).toEqual(22);
  await activate(chips.nth(7));
  await expect(by(".card-face")).toContainText("unavailable");
  await activate(by(".shuffle"));
  await expect(chips.nth(7)).toHaveAttribute("aria-pressed", "false");
  await activate(by(".catalogue summary"));
  await expect(by(".records-list li")).toHaveCount(22);
  await expect(by(".records-list a")).toHaveCount(21);
  await by(".album").scrollIntoViewIfNeeded();
  await by(".album img").evaluateAll((nodes) => Promise.all(nodes.map((n) => n.decode())));
  await by(".album-photos").evaluate((el) => el.scrollIntoView({ block: "center" }));
  const photo = await by(".album-photos").boundingBox();
  const center = [photo.x + photo.width / 2, photo.y + photo.height / 2];
  if (touch) await page.touchscreen.tap(...center);
  else await page.mouse.click(...center);
  await expect(by(".album img").last()).toHaveAttribute("aria-hidden", "false");
  await activate(by(".album button"));
  await expect(by(".album img").first()).toHaveAttribute("aria-hidden", "false");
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
  await page.evaluate(() =>
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: async (value) => (window.testAddress = value) },
    }),
  );
  await by("#contact").evaluate((el) => el.scrollIntoView({ block: "end", behavior: "instant" }));
  await by(".refuge").evaluate((el) => el.decode());
  if (!touch) {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await by(".cabin").hover();
    await expect(cursor).toHaveAttribute("data-mode", "email");
    await page.waitForTimeout(450);
  }
  await shot("refuge");
  if (!touch) await page.emulateMedia({ reducedMotion: "reduce" });
  await activate(by(".copy-email"));
  await expect(by(".copy-email")).toContainText("Email copied");
  expect(await page.evaluate(() => window.testAddress)).toBe(
    await by(".reach a").last().textContent(),
  );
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
