import { skyline } from "./skyline";

export type MountainJob = {
  image: ImageBitmap;
  palettes: readonly (readonly string[])[];
};

// Match the sRGB component-transfer stops used by the initial SVG print.
function inkTable(stops: readonly string[]) {
  const colors = stops.map((hex) => parseInt(hex.slice(1), 16));
  const table = new Uint8ClampedArray(256 * 3);
  for (let tone = 0; tone < 256; tone++) {
    const position = (tone / 255) * (colors.length - 1);
    const i = Math.min(Math.floor(position), colors.length - 2);
    for (let c = 0; c < 3; c++) {
      const shift = (2 - c) * 8;
      const a = (colors[i] >> shift) & 255;
      const b = (colors[i + 1] >> shift) & 255;
      table[tone * 3 + c] = a + (b - a) * (position - i);
    }
  }
  return table;
}

self.onmessage = ({ data: { image, palettes } }: MessageEvent<MountainJob>) => {
  const width = Math.min(image.width, 1840);
  const height = Math.round((width * 855) / 1840);
  const surface = new OffscreenCanvas(width, height);
  const ctx = surface.getContext("2d", { willReadFrequently: true })!;
  ctx.save();
  ctx.scale(width / 1840, height / 855);
  ctx.clip(new Path2D(skyline));
  ctx.drawImage(image, 0, 0, 1840, 855);
  ctx.restore();
  image.close();

  // Compute luminance and jacket coverage once. The alpha channel already
  // contains the anti-aliased skyline shared by the cover and the magnifier.
  const top = Math.floor(height * 0.26);
  const original = ctx.getImageData(0, top, width, height - top).data;
  const print = ctx.createImageData(width, height - top);
  const pixels = print.data;
  for (let i = 0; i < original.length; i += 4) {
    const r = original[i], g = original[i + 1], b = original[i + 2];
    original[i] = 0.24 * r + 0.72 * g + 0.1 * b - 0.012 * 255;
    original[i + 1] = 0;
    if (r - g > 26) {
      const x = ((i / 4) % width) / width;
      const y = (top + Math.floor(i / 4 / width)) / height;
      if (x >= 0.65 && x < 0.71 && y >= 0.71 && y < 0.85) {
        original[i + 1] = 2 * (r - g) - 0.21 * 255;
      }
    }
    pixels[i + 3] = original[i + 3];
  }

  for (const palette of palettes) {
    const table = inkTable(palette);
    for (let i = 0; i < pixels.length; i += 4) {
      if (!pixels[i + 3]) continue;
      const k = original[i] * 3;
      const spot = original[i + 1] / 255;
      pixels[i] = table[k] * (1 - spot) + 255 * spot;
      pixels[i + 1] = table[k + 1] * (1 - spot) + 79 * spot;
      pixels[i + 2] = table[k + 2] * (1 - spot) + 18 * spot;
    }
    ctx.putImageData(print, 0, top);
    const frame = surface.transferToImageBitmap();
    self.postMessage(frame, { transfer: [frame] });
  }
};
