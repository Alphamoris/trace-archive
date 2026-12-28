"use client";

import { useEffect, useRef, useState } from "react";

// Analytic phantom, no patient or inference data. Each filter samples identical pixels.
const width = 300,
  height = 228;
function pixel(x: number, y: number) {
  const u = Math.abs(x - width / 2),
    v = y - 118;
  const ribs = Math.cos((y + u * u * 0.0035 - u * 0.3) * 0.335);
  const chest = ((u - 1) / 128) ** 4 + (v / 112) ** 4;
  const lung = ((u - 48 - 0.06 * v) / (38 + v * 0.15)) ** 2 + (v / 86) ** 2;
  const spine = 130 * Math.exp((-u * u) / 62);
  const bone = (26 + 22 * Math.sin(u / 8)) * Math.max(0, ribs);
  const heart = ((x - 169) / 38) ** 2 + ((v - 35) / 45) ** 2 < 1;
  const shade =
    chest > 1
      ? 13
      : 158 -
        50 * chest +
        spine +
        bone -
        (lung < 1 && !heart ? 96 - Math.sin(v * 0.22 + u * 0.5) * 7 : 0);
  return Math.max(0, Math.min(255, shade + Math.sin(x * 578 + y * 355) * 6));
}
const filters = [
  {
    name: "Source",
    weights: [0, 0, 0, 0, 1, 0, 0, 0, 0],
    description: "Each output pixel keeps the value at the centre of the window.",
  },
  {
    name: "Smooth",
    weights: [1, 1, 1, 1, 1, 1, 1, 1, 1],
    description: "A nine-pixel mean softens narrow bands. The sum is divided by nine.",
  },
  {
    name: "Edges",
    weights: [0, -1, 0, -1, 4, -1, 0, -1, 0],
    description: "Subtract the four neighbours from four times the centre. Flat areas go dark.",
  },
];
function preset(weights: number[]) {
  return filters.findIndex((filter) => filter.weights.every((n, i) => n === weights[i]));
}
function intensity(value: number, sum: number) {
  return Math.min(255, Math.abs(value) * (sum === 0 ? 3 : 1 / Math.abs(sum)));
}
function renderScan(
  canvas: HTMLCanvasElement,
  source: Float32Array,
  kernel: number[],
  sum: number,
) {
  const context = canvas.getContext("2d");
  if (!context) return;
  const image = context.createImageData(width, height);
  for (let y = 1; y < height - 1; y++)
    for (let x = 1; x < width - 1; x++) {
      const i = y * width + x;
      let value = 0;
      for (let j = 0; j < 9; j++)
        value += source[i + Math.floor(j / 3 - 1) * width + (j % 3) - 1] * kernel[j];
      const light = intensity(value, sum);
      image.data[i * 4] = light * 1.04;
      image.data[i * 4 + 1] = light;
      image.data[i * 4 + 2] = light * 0.92;
      image.data[i * 4 + 3] = 255;
    }
  context.putImageData(image, 0, 0);
}

export function Vision() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const source = useRef<Float32Array | null>(null);
  const [weights, setWeights] = useState(filters[0].weights);
  const index = preset(weights);
  const sum = weights.reduce((a, b) => a + b, 0);
  const [column, move] = useState(107);
  const row = height / 2;
  const windowValues = weights.map((_, i) =>
    Math.fround(pixel(column + (i % 3) - 1, row + Math.floor(i / 3) - 1)),
  );
  const weighted = weights.reduce((a, w, i) => a + w * windowValues[i], 0);
  const output = Math.round(intensity(weighted, sum));
  function edit(i: number) {
    const choices = i === 4 ? [0, 1, 4, -1] : [0, 1, -1];
    const next = choices[(choices.indexOf(weights[i]) + 1) % choices.length];
    setWeights(weights.map((n, j) => (j === i ? next : n)));
  }
  useEffect(() => {
    const node = canvas.current;
    if (!node) return;
    if (source.current) {
      renderScan(node, source.current, weights, sum);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        source.current = Float32Array.from({ length: width * height }, (_, i) =>
          pixel(i % width, Math.floor(i / width)),
        );
        renderScan(node, source.current, weights, sum);
      },
      { rootMargin: "640px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [weights, sum]);
  return (
    <div className="vision">
      <div className="machine-label meta">
        <span>02 / Convolution</span>Synthetic image
      </div>
      <div className="lightbox">
        <div className="scan">
          <canvas
            width={width}
            height={height}
            ref={canvas}
            role="img"
            aria-label={
              "Synthetic chest pattern with " +
              (filters[index]?.name.toLowerCase() ?? "custom") +
              " filter"
            }
          />
          <i aria-hidden="true" style={{ left: ((column + 0.5) / width) * 100 + "%" }} />
        </div>
        <div className="kernel" role="group" aria-label="Edit filter weights">
          <span className="meta">3 × 3</span>
          <div>
            {weights.map((n, i) => (
              <button
                type="button"
                key={i}
                data-active={n !== 0}
                data-negative={n < 0}
                onClick={() => edit(i)}
              >
                <span className="sr-only">
                  Change weight at row {Math.floor(i / 3) + 1}, column {(i % 3) + 1}. Weight and
                  brightness{" "}
                </span>
                <span>{n}</span> <small>{windowValues[i].toFixed(0)}</small>
              </button>
            ))}
          </div>
          <small>
            {index === 0
              ? "Identity"
              : sum === 0
                ? "Magnitude × 3"
                : "Magnitude ÷ " + Math.abs(sum)}
          </small>
        </div>
      </div>
      <div className="probe">
        <label className="meta">
          Column {column} · Row {row}
          <input
            type="range"
            min={1}
            max={width - 2}
            value={column}
            onChange={(e) => {
              const x = e.target.valueAsNumber;
              move(x);
            }}
          />
        </label>
        <div className="meta">
          Weighted sum {weighted.toFixed(1)} → <b>{output} / 255</b>
        </div>
      </div>
      <p className="filter-label">
        Move the marker to sample a new patch. Each square shows a weight above its source
        brightness, rounded for display. Tap to change a weight.
      </p>
      <div className="switch-bank">
        {filters.map(({ name }, i) => (
          <button
            key={name}
            aria-pressed={i === index}
            onClick={() => setWeights(filters[i].weights)}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="machine-result" role="status">
        {filters[index]?.description ??
          (weights.every((n) => !n)
            ? "All weights are zero. No signal survives."
            : sum === 0
              ? "The weights cancel on a flat surface. Only differences in brightness survive."
              : "Your filter mixes nearby pixels. Dividing by the absolute weight sum keeps flat areas at their original brightness.")}
      </div>
      <small>
        These example filters show how convolution works. No clinical predictions or trained model
        outputs.
      </small>
    </div>
  );
}
