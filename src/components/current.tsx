"use client";

import { useEffect, useRef } from "react";
import { animateSurface, prepareSurface } from "./animate-surface";

const width = 640,
  height = 360,
  top = 280;
const size = width * height;
const clamp = (v: number) => Math.max(0, Math.min(1, v));

// Streamlines, influence radius and speed on the same 640-unit grid as the waypoints.
// The inside and outside of each bend have different radii, depths and projected speeds.
const channels: [string, number, number][] = [
  ["M358 280 C318 293 374 292 341 299 S247 301 219 311", 6, 16],
  ["M238 308 C166 319 189 329 277 337 L365 344", 11, 29],
  ["M338 341 C493 350 523 370 395 388 L307 396", 16, 37],
  ["M343 391 C258 403 240 396 150 422", 15, 34],
  // Two channels around the pair of rocks on the left.
  ["M201 407 Q142 409 94 429 C79 441 119 452 151 457", 10, 29],
  ["M210 410 C135 431 118 433 166 450 S230 464 291 475", 17, 48],
  ["M151 426 C157 435 108 436 130 451 Q153 460 183 462", 7, 33],
  // Water slows and fans out in the wide pool.
  ["M151 447 C232 468 415 458 488 487 Q538 500 468 521", 23, 32],
  ["M169 455 C254 467 382 468 445 492 Q476 507 428 527", 28, 25],
  ["M194 465 C249 477 323 475 369 507 Q392 522 360 536", 17, 39],
  ["M505 498 C463 533 413 509 305 568 Q249 602 119 645", 30, 48],
  ["M464 520 C424 556 421 546 388 572 Q319 593 257 621 L208 645", 22, 58],
  // A diverging jet and the slower shallows below the foreground boulders.
  ["M420 536 C383 563 368 548 329 571 L240 617", 15, 54],
  ["M352 535 C266 558 197 580 146 610 L81 645", 24, 22],
  ["M341 548 Q277 571 235 596 Q218 610 176 612", 19, 36],
  ["M429 573 Q402 595 352 601 L284 637", 23, 30],
];

// Centres and radii of exposed rocks. Redirect the local stream along their edges
// using potential flow around a cylinder, scaled to each rock's footprint.
const rocks = [
  [124, 426, 12, 6],
  [145, 422, 10, 6],
  [346, 516, 14, 7],
  [376, 566, 15, 8],
  [212, 600, 16, 10],
  [157, 592, 21, 12],
];
function* velocity() {
  const u = new Float32Array(size),
    v = new Float32Array(size),
    weight = new Float32Array(size);
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  for (const [course, radius, speed] of channels) {
    path.setAttribute("d", course);
    const length = path.getTotalLength();
    let a = path.getPointAtLength(0);
    for (let s = 1; s < length; s += 2) {
      const b = path.getPointAtLength(s + 1);
      const x = (a.x + b.x) / 2,
        y = (a.y + b.y) / 2 - top;
      const vx = (b.x - a.x) * speed * 0.5;
      const vy = (b.y - a.y) * speed * 0.5;
      a = b;
      for (
        let j = Math.max(0, Math.floor(y - radius));
        j <= Math.min(height - 1, y + radius);
        j++
      ) {
        for (let i = Math.floor(x - radius); i <= x + radius; i++) {
          const falloff = 1 - ((i - x) ** 2 + (j - y) ** 2) / (radius * radius);
          if (falloff <= 0) continue;
          const w = falloff ** 2 / radius;
          const k = j * width + i;
          u[k] += vx * w;
          v[k] += vy * w;
          weight[k] += w;
        }
      }
      if ((s - 1) % 48 === 0) yield;
    }
  }
  for (let i = 0; i < size; i++) {
    // Slow down near the banks and at the edges of the mapped stream.
    const depth = Math.max(0.62, weight[i]);
    u[i] /= depth;
    v[i] /= depth;
    if ((i & 16383) === 0) yield;
  }
  for (const [cx, cy, rx, ry] of rocks) {
    yield;
    for (let y = cy - 3 * ry; y <= cy + 3 * ry; y++) {
      for (let x = cx - 3 * rx; x <= cx + 3 * rx; x++) {
        const k = (y - top) * width + x;
        if (!weight[k]) continue;
        const dx = (x - cx) / rx,
          dy = (y - cy) / ry;
        const r2 = dx * dx + dy * dy;
        if (r2 >= 9) continue;
        const factor = clamp((9 - r2) / 5) / Math.max(1, r2);
        const along = ((u[k] * dx) / rx + (v[k] * dy) / ry) / Math.max(0.001, r2);
        // The upstream face slows the water, the flanks accelerate it into two jets.
        u[k] += factor * (u[k] - 2 * along * dx * rx);
        v[k] += factor * (v[k] - 2 * along * dy * ry);
      }
    }
  }
  return { u, v, weight };
}

// Cache the light along short trajectories. Sampling the actual water keeps its small
// reflections and crests. The teal mask blocks both sampling and drawing on dry rock.
const steps = 24;
const rate = 1.25;
function* trace(image: HTMLImageElement) {
  const source = document.createElement("canvas");
  source.width = width;
  source.height = height;
  const ctx = source.getContext("2d", { willReadFrequently: true })!;
  ctx.drawImage(image, 0, -top, width, width);
  const pixels = ctx.getImageData(0, 0, width, height).data;
  yield;
  const { u, v, weight } = yield* velocity();
  const water = new Float32Array(size),
    light = new Float32Array(size);
  const wet: number[] = [];
  for (let i = 0; i < size; i++) {
    if ((i & 8191) === 0) yield;
    const r = pixels[i * 4],
      g = pixels[i * 4 + 1],
      b = pixels[i * 4 + 2];
    water[i] = clamp((Math.min(g, b) - r - 11) / 12) * clamp(weight[i] * 3);
    if (!water[i]) continue;
    wet.push(i);
    // Small ripples catch light on foam. Deeper blue pools have less surface contrast.
    light[i] = g + (Math.random() - 0.5) * (7 + 0.065 * g);
  }

  const samples = new Float32Array(wet.length * (steps + 1));
  const phase = new Float32Array(wet.length);
  for (let p = 0; p < wet.length; p++) {
    if ((p & 511) === 0) yield;
    const i = wet[p],
      x = i % width,
      y = Math.floor(i / width);
    const mid = p * (steps + 1) + steps / 2;
    samples[mid] = light[i];
    phase[p] = 0.5 + 0.21 * Math.sin(x * 0.052 + y * 0.074) + 0.16 * Math.cos(x * 0.077 - y * 0.12);
    for (const direction of [-1, 1]) {
      const timeStep = direction / (steps * rate);
      let fx = x,
        fy = y,
        k = i;
      for (let j = 1; j <= steps / 2; j++) {
        fx -= u[k] * timeStep;
        fy -= v[k] * timeStep;
        const a = Math.floor(fx),
          b = Math.floor(fy);
        k = b * width + a;
        if (
          b < 0 ||
          b >= height - 1 ||
          !water[k] ||
          !water[k + 1] ||
          !water[k + width] ||
          !water[k + width + 1]
        ) {
          // Fade back into the standing wave at the bank, never pull a rock into the current.
          const last = samples[mid + (j - 1) * direction];
          for (let n = j; n <= steps / 2; n++) {
            samples[mid + n * direction] =
              light[i] + (last - light[i]) * clamp(1 - (n - j + 1) / 5);
          }
          break;
        }
        const dx = fx - a,
          dy = fy - b;
        const row1 = light[k] * (1 - dx) + light[k + 1] * dx;
        const row2 = light[k + width] * (1 - dx) + light[k + width + 1] * dx;
        samples[mid + j * direction] = row1 * (1 - dy) + row2 * dy;
      }
    }
  }
  const frame = ctx.createImageData(width, height);
  const out = frame.data;
  return (context: CanvasRenderingContext2D, seconds: number) => {
    // A bounded swell keeps adjacent patches in step even after a long visit.
    const swell = Math.sin(seconds * 2.7) * 0.18;
    const cycle = seconds * rate + Math.sin(seconds * 1.9) * 0.047;
    for (let p = 0; p < wet.length; p++) {
      const i = wet[p],
        dst = i * 4;
      // Crossfade two moving patches half a cycle apart. They never reverse or snap back.
      const t = (phase[p] * (1 + swell) + cycle) % 1;
      const pos = t * steps,
        idx = Math.floor(pos),
        f = pos - idx;
      const a = p * (steps + 1) + idx,
        b = a + (t < 0.5 ? steps / 2 : -steps / 2);
      const blend = 4 * t * (1 - t);
      const first = samples[a] * (1 - f) + samples[a + 1] * f;
      const second = samples[b] * (1 - f) + samples[b + 1] * f;
      const delta = first * blend + second * (1 - blend) - pixels[dst + 1];
      out[dst] = pixels[dst] + delta * 1.18;
      out[dst + 1] = pixels[dst + 1] + delta;
      out[dst + 2] = pixels[dst + 2] + delta * 0.92;
      out[dst + 3] = water[i] * (183 + Math.min(55, Math.abs(delta)));
    }
    context.putImageData(frame, 0, 0);
  };
}

export function Current() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const surface = canvas.current!;
    const image = surface.parentElement!.querySelector<HTMLImageElement>(":scope > img")!;
    function* prepareRiver() {
      const paint = yield* trace(image);
      return animateSurface(surface, 30, paint);
    }
    return prepareSurface(surface, prepareRiver(), image);
  }, []);
  return <canvas ref={canvas} width={width} height={height} aria-hidden="true" />;
}
