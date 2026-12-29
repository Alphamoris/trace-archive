import { skyline } from "./skyline";

export type MountainJob = {
  image: ImageBitmap;
  palettes: readonly { ink: readonly string[]; sky: string; name: string }[];
};

const clamp = (t: number) => Math.max(0, Math.min(1, t));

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

  // Keep the silhouette identical in every print. Store the distance haze in
  // blue, then mix it into the ink, never into the opacity of the mountain.
  // Otherwise two translucent ridges add up to a darker ridge mid-dissolve.
  const top = Math.floor(height * 0.26);
  const original = ctx.getImageData(0, top, width, height - top).data;
  const print = ctx.createImageData(width, height - top);
  const pixels = print.data;
  for (let i = 0; i < original.length; i += 4) {
    const r = original[i], g = original[i + 1], b = original[i + 2];
    original[i] = 0.24 * r + 0.72 * g + 0.1 * b - 0.012 * 255;
    original[i + 1] = 0;
    const x = ((i / 4) % width) / width;
    const y = (top + Math.floor(i / 4 / width)) / height;
    original[i + 2] = 255 * clamp((0.82 - y) / 0.16) * clamp((0.48 - x) / 0.08);
    if (r - g > 26) {
      if (x >= 0.65 && x < 0.71 && y >= 0.71 && y < 0.85) {
        original[i + 1] = 2 * (r - g) - 0.21 * 255;
      }
    }
    pixels[i + 3] = original[i + 3];
  }

  for (const { ink, sky, name } of palettes) {
    const table = inkTable(ink);
    const skyColor = parseInt(sky.slice(1), 16);
    const red = skyColor >> 16, green = (skyColor >> 8) & 255, blue = skyColor & 255;
    const night = name === "Moonlight";
    for (let i = 0; i < pixels.length; i += 4) {
      if (!pixels[i + 3]) continue;
      const k = original[i] * 3;
      const spot = original[i + 1] / 255;
      const distance = original[i + 2] / 255;
      // More atmospheric absorption at night, with the same foothills and
      // no separate shadow passing over the left edge of the scene.
      const haze = night ? 1 - (1 - distance) ** 3 : distance;
      const rock = 1 - spot - haze;
      pixels[i] = table[k] * rock + red * haze + 255 * spot;
      pixels[i + 1] = table[k + 1] * rock + green * haze + 79 * spot;
      pixels[i + 2] = table[k + 2] * rock + blue * haze + 18 * spot;
    }
    ctx.putImageData(print, 0, top);
    const frame = surface.transferToImageBitmap();
    self.postMessage(frame, { transfer: [frame] });
  }
};
