"use client";

import { useEffect, useRef } from "react";
import { animateSurface, prepareSurface } from "./animate-surface";

type Brush = CanvasRenderingContext2D;
type Motion = (ctx: Brush, seconds: number, variation: number) => void;
type Wind = Readonly<{
  color: [number, number, number];
  paint: (ctx: Brush, seconds: number, cloud: HTMLCanvasElement) => void;
}>;
const tau = 2 * Math.PI;
const ramp = (v: number) => Math.max(0, Math.min(1, v));

// The birds bank, glide and flap in short runs. The wrist leads the tips on each
// stroke. Project the near and far wings separately as they turn into the wind.
function bird(ctx: Brush, t: number, id: number) {
  const beat = t * (3.2 + id * 0.24) * tau + id * 2.7;
  const effort = ramp(0.5 + 1.8 * Math.sin(t * 2.35 + id * 1.62));
  const bank = 0.17 * Math.sin(t * 1.48 + id) + 0.09 * Math.cos(t * 0.8);
  const lift = effort * Math.sin(beat);
  const tip = effort * Math.sin(beat - 0.74);
  const yaw = 0.64 + 0.14 * Math.sin(t * 0.9 + id);
  ctx.beginPath();
  for (const side of [-1, 1]) {
    const span = side * (1 - yaw * 0.35);
    const wristX = 0.75 + 4.6 * span;
    const wristY = -1.3 - lift * 2.2 + bank * span * 4.6;
    const endX = -1.6 + (10.7 - 2 * lift * lift) * span;
    const endY = wristY - 0.5 - tip * 3.6 + bank * span * 5.7;
    ctx.moveTo(0.6, 0);
    ctx.quadraticCurveTo(wristX * 0.58, wristY - 0.36, wristX, wristY - 0.42);
    ctx.quadraticCurveTo((wristX + endX) / 2 + 0.7, (wristY + endY) / 2 - 0.57, endX, endY);
    ctx.quadraticCurveTo(wristX, wristY + 1.17, -1.1, 0.67);
    ctx.closePath();
  }
  ctx.moveTo(-4, 1.15);
  ctx.lineTo(-1, -0.42);
  ctx.quadraticCurveTo(1.6, -1, 2.7, -0.45);
  ctx.lineTo(3.65, -0.1);
  ctx.quadraticCurveTo(1.08, 0.85, -1.05, 0.6);
  ctx.lineTo(-3, 1.41);
  ctx.lineTo(-2.69, 0.87);
  ctx.closePath();
  ctx.fill();
}

function flock(ctx: Brush, t: number) {
  const pass = (t + 4.1) / 14.6;
  const reverse = Math.floor(pass) % 2 === 1;
  const progress = pass % 1;
  const head = reverse ? 860 - progress * 482 : 412 + progress * 482;
  ctx.fillStyle = "#211e24";
  for (let i = 0; i < 5; i++) {
    const x = head + (reverse ? 1 : -1) * (i * 19 + 7 * Math.sin(t * 0.7 + i * 3));
    const y =
      137 -
      0.17 * (x - 449) -
      29 * Math.sin((x - 450) / 111) +
      7 * Math.sin(t * 0.82 + i * 0.7) +
      13 * Math.sin(i * 4.7) +
      (reverse ? -7 : 0);
    const size = (0.95 - 0.092 * i) * (0.81 + 0.2 * Math.cos(t * 0.55 + i));
    ctx.save();
    ctx.globalAlpha =
      (0.9 - i * 0.07) * ramp((x - 451) / 60) * ramp((850 - x) / 63) * ramp((1 - progress) * 13);
    ctx.translate(x, y);
    ctx.rotate(-0.12 * Math.cos(t * 0.78 + i));
    ctx.scale(reverse ? -size : size, size);
    bird(ctx, t, i);
    ctx.restore();
  }
}

// Bake a soft, irregular wisp once per sky. Several scales of noise break up its edges.
function* vapor(color: [number, number, number]) {
  const cloud = document.createElement("canvas");
  cloud.width = 256;
  cloud.height = 96;
  const ctx = cloud.getContext("2d")!;
  const pixels = ctx.createImageData(cloud.width, cloud.height);
  const lattice = new Float32Array(128 * 128);
  for (let i = 0; i < lattice.length; i++) lattice[i] = Math.random() - 0.5;
  function noise(x: number, y: number) {
    const a = Math.floor(x),
      b = Math.floor(y);
    const u = x - a,
      v = y - b;
    const i = 128 * b + a;
    return (
      (lattice[i] * (1 - u) + lattice[i + 1] * u) * (1 - v) +
      (lattice[i + 128] * (1 - u) + lattice[i + 129] * u) * v
    );
  }
  for (let y = 0; y < 96; y++) {
    if (y % 8 === 0) yield;
    for (let x = 0; x < 256; x++) {
      const k = 4 * (y * 256 + x);
      const n =
        noise(x / 37, y / 29) * 0.69 +
        noise(x / 16, y / 14) * 0.38 +
        noise(x / 7, y / 6) * 0.23 +
        noise(x / 2.3, y / 2.4) * 0.115;
      const edge = ramp(1 - ((x - 128) / 126) ** 2 - ((y - 48) / 47) ** 2);
      pixels.data[k] = color[0];
      pixels.data[k + 1] = color[1];
      pixels.data[k + 2] = color[2];
      pixels.data[k + 3] = 255 * edge * ramp(0.64 * edge + n - 0.12);
    }
  }
  ctx.putImageData(pixels, 0, 0);
  return cloud;
}

function mist(ctx: Brush, t: number, cloud: HTMLCanvasElement) {
  for (let i = 0; i < 19; i++) {
    const age = (t / (11 + (i % 5)) + i * 0.618) % 1;
    const x = 362 + ((i * 121) % 530) + age * 69;
    const width = 158 + 98 * age + 37 * Math.cos(i);
    const y = 326 - (x - 360) * 0.178 - 48 * age + 20 * Math.sin(i * 4.2 + age * 3);
    ctx.save();
    ctx.globalAlpha = 0.56 * Math.sin(Math.PI * age);
    ctx.translate(x, y);
    ctx.rotate(-0.22 + 0.07 * Math.sin(t * 0.55 + i));
    ctx.drawImage(cloud, -width / 2, -29, width, 38 + age * 37);
    ctx.restore();
  }
}

function spindrift(ctx: Brush, t: number, cloud: HTMLCanvasElement) {
  // Snow lifts from the windward cornice, accelerates over the lip and settles in the lee.
  const gust = 0.8 + 0.16 * Math.sin(t * 2.1) + 0.07 * Math.cos(t * 3.7);
  for (let i = 0; i < 32; i++) {
    const age = (t / (1.96 + (i % 4) * 0.32) + i * 0.618) % 1;
    const spread = age * (0.8 + 0.2 * Math.cos(i));
    const x = 705 + spread * (58 + 46 * gust);
    const y = 114 - 33 * spread * gust + 18 * spread ** 2 + 11 * Math.sin(i * 14 + age * 4) * age;
    const w = 13 + 99 * age,
      h = 7 + age * 35;
    ctx.globalAlpha = 0.28 * (1 - age) ** 1.55 * gust;
    ctx.drawImage(cloud, x - w / 2, y - h / 2, w, h);
  }
  ctx.fillStyle = "#fff9de";
  for (let i = 0; i < 135; i++) {
    const age = (t / (1.1 + 0.28 * (i % 5)) + i * 0.618) % 1;
    const lip = i % 3 === 0 ? 25 + 9 * Math.sin(i * 3) : 4 * Math.sin(i);
    const x = 707 - lip + age * (55 + 34 * Math.cos(i * 9));
    const y =
      113 + Math.max(0, lip) * 1.1 - age * (38 + 20 * Math.sin(i * 2)) * gust + 27 * age * age;
    ctx.globalAlpha = (1 - age) * (0.58 + 0.37 * Math.sin(i * 73 + t * 6));
    ctx.fillRect(x, y, 0.55 + 0.41 * Math.cos(i), 0.58);
  }
}

function cirrus(ctx: Brush, t: number, cloud: HTMLCanvasElement) {
  for (let i = 0; i < 13; i++) {
    const phase = (i * 0.618 + t / (23 + (i % 4) * 4)) % 1;
    const x = 397 + phase * 550;
    const y = 66 + (i % 4) * 12 + 7 * Math.sin(i * 3.6 + phase * 5);
    const w = 171 + 67 * Math.sin(i * 0.82),
      h = 12 + 12 * (i % 3);
    ctx.globalAlpha = Math.sin(phase * Math.PI) * 0.31;
    ctx.drawImage(cloud, x - w / 2, y - h / 2, w, h);
  }
}

const meteorTimes = [
  [2.68, 0.94],
  [7.83, 0.71],
  [13.32, 0.76],
];
const meteorPaths = [
  [608, 9, 464, 164],
  [756, 13, 835, 112],
  [570, 14, 473, 136],
];

function night(ctx: Brush, t: number, variation = 0) {
  // Distant stars scintillate independently. Keep both the moon and mountain silhouette clear.
  for (let i = 0; i < 98; i++) {
    const x = 450 + 464 * ((i * 0.618) % 1),
      y = 8 + 151 * ((i * 0.4271) % 1);
    if ((x - 664) ** 2 + (y - 168) ** 2 < 121 ** 2 || (x > 700 && y > 119)) continue;
    ctx.globalAlpha = 0.28 + 0.23 * Math.sin(i * 2.94 + t * (1.4 + Math.cos(i)));
    ctx.fillStyle = "#dbeaff";
    ctx.beginPath();
    ctx.arc(x, y, 0.31 + (0.32 * (i % 4)) / 3, 0, tau);
    ctx.fill();
  }
  const time = t % 21.8;
  const index = meteorTimes.findIndex(
    ([start, duration]) => time >= start && time < start + duration,
  );
  if (index < 0) return;
  const [start, duration] = meteorTimes[index];
  const [fromX, fromY, toX, toY] = meteorPaths[(index + variation) % meteorPaths.length];
  const age = (time - start) / duration;
  const dx = toX - fromX,
    dy = toY - fromY;
  ctx.translate(fromX + dx * age, fromY + dy * age);
  ctx.rotate(Math.atan2(dy, dx));
  ctx.globalAlpha = Math.sin(Math.PI * age) ** 1.35;
  const length = Math.min(83, Math.hypot(dx, dy) * age);
  const trail = ctx.createLinearGradient(-length, 0, 0, 0);
  trail.addColorStop(0, "#9bbcff00");
  trail.addColorStop(0.68, "#b3d8ff85");
  trail.addColorStop(1, "#fffef6");
  ctx.fillStyle = trail;
  ctx.shadowBlur = 6;
  ctx.shadowColor = "#82c6ff";
  ctx.beginPath();
  ctx.moveTo(-length, 0);
  ctx.lineTo(0, 0.72);
  ctx.lineTo(0, -0.72);
  ctx.fill();
  ctx.fillStyle = "#fff";
  ctx.beginPath();
  ctx.arc(0, 0, 1.03, 0, tau);
  ctx.fill();
}

function wind(paint: Wind["paint"], color: Wind["color"]): Wind {
  return { paint, color };
}

// Only repaint the patch of the 920 × 427.5 landscape that actually moves.
const effects = {
  Dawn: [260, 146, 660, 231, 24, wind(mist, [255, 226, 207])],
  Daylight: [435, 34, 440, 157, 48, flock],
  "Golden hour": [629, 42, 228, 164, 36, wind(spindrift, [255, 243, 198])],
  Sunset: [271, 19, 649, 137, 24, wind(cirrus, [137, 55, 70])],
  Moonlight: [435, 0, 485, 176, 48, night],
} as const;
const clouds = new Map<keyof typeof effects, HTMLCanvasElement>();
const cloudPhases = ["Golden hour", "Sunset", "Dawn"] as const;

function* cloudFor(phase: keyof typeof effects, color: Wind["color"]) {
  const cached = clouds.get(phase);
  if (cached) return cached;
  const cloud = yield* vapor(color);
  clouds.set(phase, cloud);
  return cloud;
}

// Use idle time during the opening scene so the first fade can start immediately.
function* warmClouds() {
  for (const name of cloudPhases) {
    yield* cloudFor(name, effects[name][5].color);
    yield;
  }
}

export function Sky({ phase }: { phase: keyof typeof effects }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [left, top, w, h, fps, effect]: readonly [
    number, number, number, number, number, Motion | Wind,
  ] = effects[phase];
  useEffect(() => {
    const canvas = ref.current!;
    // Keep the original detail ceiling, but skip pixels the display cannot show.
    const resize = new ResizeObserver(([{ contentRect }]) => {
      if (!contentRect.width || !contentRect.height) return;
      const width = Math.min(w * 2, Math.ceil(contentRect.width * window.devicePixelRatio));
      const height = Math.min(h * 2, Math.ceil(contentRect.height * window.devicePixelRatio));
      if (canvas.width !== width) canvas.width = width;
      if (canvas.height !== height) canvas.height = height;
    });
    resize.observe(canvas);
    // A short visit to moonlight can still show any of the three trajectories.
    const variation = Math.floor(Math.random() * meteorPaths.length);
    function play(cloud?: HTMLCanvasElement) {
      return animateSurface(canvas, fps, (ctx, t) => {
        const sx = canvas.width / w;
        const sy = canvas.height / h;
        ctx.save();
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.setTransform(sx, 0, 0, sy, -left * sx, -top * sy);
        if (typeof effect === "function") effect(ctx, t, variation);
        else if (cloud) effect.paint(ctx, t, cloud);
        ctx.restore();
      });
    }
    // A manual phase change may arrive before the idle work is finished.
    function* prepare(color: Wind["color"]) {
      const cloud = yield* cloudFor(phase, color);
      return play(cloud);
    }
    const stopWarmup =
      phase === "Daylight" && clouds.size < cloudPhases.length
        ? prepareSurface(canvas, warmClouds())
        : undefined;
    const cached = clouds.get(phase);
    const stop =
      typeof effect === "function" || cached
        ? play(cached)
        : prepareSurface(canvas, prepare(effect.color));
    return () => {
      resize.disconnect();
      stopWarmup?.();
      stop?.();
    };
  }, [effect, fps, h, left, phase, top, w]);
  return (
    <canvas
      key={phase}
      ref={ref}
      className="weather"
      aria-hidden="true"
      width={w * 2}
      height={h * 2}
      style={{
        left: left / 9.2 + "%",
        top: top / 4.275 + "%",
        width: w / 9.2 + "%",
        height: h / 4.275 + "%",
      }}
    />
  );
}

// A fixed seed keeps the lunar features and constellations in the same places on return visits.
function randomSequence(seed: number) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

export function Moon() {
  const disc = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const target = disc.current!;
    function* prepareMoon() {
      const surface = document.createElement("canvas");
      surface.width = surface.height = 480;
      const ctx = surface.getContext("2d", { willReadFrequently: true });
      if (!ctx) return;
      const rand = randomSequence(27);
      const maria = yield* vapor([108, 112, 122]);
      yield;
      for (const [x, y, r] of [
        [142, 93, 53],
        [81, 164, 49],
        [154, 149, 39],
        [253, 128, 33],
        [312, 100, 38],
        [359, 136, 18],
        [270, 194, 27],
        [196, 62, 15],
      ]) {
        yield;
        for (let i = 0; i < 23; i++) {
          const w = r * (0.5 + rand() * 1.9);
          ctx.globalAlpha = 0.13;
          ctx.drawImage(
            maria,
            x + (rand() - 0.5) * r * 1.7 - w / 2,
            y + (rand() - 0.5) * r * 1.5 - w / 2,
            w,
            w,
          );
        }
      }
      // Break up the lunar plains with smaller scales of relief along their shorelines.
      const relief = ctx.getImageData(0, 0, 480, 480);
      const pixels = relief.data;
      for (let i = 0; i < pixels.length; i += 4) {
        if ((i & 32767) === 0) yield;
        const density = pixels[i + 3] / 255;
        const terrain = ramp((density - 0.19) * 2.6 + (rand() - 0.5) * 0.45);
        pixels[i] = 90;
        pixels[i + 1] = 94;
        pixels[i + 2] = 108;
        pixels[i + 3] = 255 * (density * 0.46 + terrain * 0.27 + 0.09 * rand() ** 2);
      }
      ctx.putImageData(relief, 0, 0);
      for (let i = 0; i < 1100; i++) {
        if (i % 100 === 0) yield;
        const x = rand() * 480,
          y = rand() * 480,
          r = 0.45 + Math.pow(rand(), 7) * 6;
        const depth = Math.sqrt(ramp(1 - ((x - 240) / 240) ** 2 - ((y - 240) / 240) ** 2));
        ctx.globalAlpha = rand() * 0.14;
        ctx.beginPath();
        ctx.ellipse(
          x,
          y,
          r,
          Math.max(0.15, r * depth),
          Math.atan2(y - 240, x - 240) + Math.PI / 2,
          0,
          tau,
        );
        ctx.fillStyle = "#555970";
        ctx.fill();
        ctx.strokeStyle = "#fff";
        ctx.stroke();
      }
      target.getContext("2d")?.drawImage(surface, 0, 0);
    }
    return prepareSurface(target, prepareMoon());
  }, []);
  return <canvas className="lunar-orb" aria-hidden="true" ref={disc} width={480} height={480} />;
}

export function RefugeStars() {
  const field = useRef<HTMLCanvasElement>(null);
  const galaxy = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = field.current!;
    const sky = galaxy.current!;
    function* prepareStars() {
      // Bake the faint band of distant stars once. Only the nearer points scintillate.
      const rand = randomSequence(81);
      const w = canvas.width,
        h = canvas.height;
      const brush = sky.getContext("2d");
      if (!brush) return;
      brush.clearRect(0, 0, w, h);
      const haze = yield* vapor([139, 166, 211]);
      for (let i = 0; i < 130; i++) {
        if (i % 16 === 0) yield;
        const u = rand();
        brush.globalAlpha = 0.035;
        brush.drawImage(haze, w * u - 140, h * (0.98 - 1.33 * u + rand() * 0.4) - 100, 320, 192);
      }
      for (let i = 0; i < 5400; i++) {
        if (i % 500 === 0) yield;
        const u = rand(),
          v = i < 1600 ? rand() : 1.19 - 1.33 * u + (rand() + rand() + rand() - 1.5) * 0.21;
        brush.globalAlpha = 0.07 + rand() ** 3 * 0.42;
        brush.fillStyle = i % 5 ? "#cdf" : "#ffedcc";
        const size = 0.35 + rand() ** 3 * 1.3;
        brush.fillRect(w * u, h * v, size, size);
      }

      const stars = Array.from({ length: 174 }, () => ({
        x: w * rand(),
        y: h * rand(),
        r: 0.68 + rand() ** 4 * 1.85,
        phase: rand() * tau,
        speed: 0.65 + rand() * 2.3,
        color: ["#fff4d9", "#d8ebff", "#a2ceff", "#f4faff"][Math.floor(rand() * 4)],
      }));
      return animateSurface(canvas, 18, (ctx, t) => {
        ctx.save();
        ctx.clearRect(0, 0, w, h);
        for (const star of stars) {
          const { x, y, r, speed, phase, color } = star;
          ctx.globalAlpha =
            0.59 + 0.18 * Math.sin(t * speed + phase) + 0.1 * Math.cos(t * 3.3 + phase);
          ctx.fillStyle = color;
          ctx.shadowBlur = r > 1.4 ? 8 : 0;
          ctx.shadowColor = color;
          ctx.beginPath();
          ctx.arc(x, y, r, 0, tau);
          ctx.fill();
          if (r > 1.95) {
            ctx.globalAlpha *= 0.45;
            ctx.fillRect(x - 0.55, y - 5, 0.95, 10);
            ctx.fillRect(x - 4, y - 0.55, 8, 0.95);
          }
        }
        ctx.restore();
      });
    }
    return prepareSurface(canvas, prepareStars());
  }, []);
  return (
    <div className="refuge-stars" aria-hidden="true">
      <canvas ref={galaxy} width={2100} height={840} />
      <canvas ref={field} width={2100} height={840} />
    </div>
  );
}
