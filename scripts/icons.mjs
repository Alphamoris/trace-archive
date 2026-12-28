import { readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";

// Convert the owner's original artwork without redrawing or distorting the logo.
// The square viewport removes excess background, keeping both wings and the tail.
// Embed the source so the SVG also works as a standalone browser favicon.
const source = await readFile("public/pegasus1.jpg");
const background = await sharp(source).extract({ left: 0, top: 0, width: 1, height: 1 }).raw().toBuffer();
const fill = `#${background.subarray(0, 3).toString("hex")}`;
// Remove JPEG noise and reinforce fine details before reducing the artwork.
const mask = await sharp(source).grayscale().threshold(110).erode(3).png().toBuffer();
const clean = await sharp({ create: { width: 736, height: 552, channels: 3, background: "#ffffff" } })
  .joinChannel(await sharp(mask).grayscale().raw().toBuffer(), { raw: { width: 736, height: 552, channels: 1 } })
  .png().toBuffer();
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="80 0 580 580"><rect x="80" y="0" width="580" height="580" fill="${fill}"/><image x="0" y="0" width="736" height="552" href="data:image/png;base64,${clean.toString("base64")}"/></svg>\n`;
await writeFile("src/app/icon.svg", svg);
const render = (size) => sharp("src/app/icon.svg", { density: 360 }).resize(size, size).png().toBuffer();
const sizes = [16, 32, 48, 64];
const images = await Promise.all(sizes.map(render));
const directory = Buffer.alloc(6 + 16 * sizes.length);
directory.writeUInt16LE(1, 2);
directory.writeUInt16LE(sizes.length, 4);
let offset = directory.length;
for (const [i, png] of images.entries()) {
  const entry = 6 + i * 16;
  directory[entry] = directory[entry + 1] = sizes[i];
  directory.writeUInt16LE(1, entry + 4);
  directory.writeUInt16LE(32, entry + 6);
  directory.writeUInt32LE(png.length, entry + 8);
  directory.writeUInt32LE(offset, entry + 12);
  offset += png.length;
}
await writeFile("src/app/favicon.ico", Buffer.concat([directory, ...images]));
// iOS applies its own corner mask.
await sharp(await render(180))
  .flatten({ background: fill })
  .png()
  .toFile("src/app/apple-icon.png");
