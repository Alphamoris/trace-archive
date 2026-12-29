import { postDate, postmarkPeaks, prints, stampFor, stampPath, type Print, type PublicNote } from "@/content/guestbook";

type Pen = CanvasRenderingContext2D;
const width = 1800;
const left = 822;
const lineWidth = 896;
const ink = "#18375a";
const red = "#a13314";

function wrap(pen: Pen, text: string, font: string) {
  pen.font = font;
  const fits = (value: string) => pen.measureText(value).width <= lineWidth;
  const lines: string[] = [];
  for (const paragraph of text.replace(/\t/g, "    ").split(/\r?\n/)) {
    let line = "";
    for (const token of paragraph.match(/\s+|\S+/gu) ?? []) {
      if (fits(line + token)) {
        line += token;
        continue;
      }
      if (line.trim()) lines.push(line.trimEnd());
      line = token.trimStart();
      if (fits(line)) continue;

      // Split long unbroken words without cutting an emoji or combining marks in half.
      const pieces = typeof Intl.Segmenter === "function"
        ? Array.from(new Intl.Segmenter().segment(line), (part) => part.segment)
        : Array.from(line);
      line = "";
      for (const piece of pieces) {
        if (line && !fits(line + piece)) {
          lines.push(line);
          line = "";
        }
        line += piece;
      }
    }
    lines.push(line.trimEnd());
  }
  return lines;
}

function paper(pen: Pen, height: number) {
  pen.fillStyle = "#fff9eb";
  pen.fillRect(0, 0, width, height);
  const fold = pen.createLinearGradient(677, 0, 810, 0);
  fold.addColorStop(0, "#fffdf6");
  fold.addColorStop(0.49, "#e6d9c0");
  fold.addColorStop(0.54, "#f4ecd8");
  fold.addColorStop(1, "#fff9eb");
  pen.fillStyle = fold;
  pen.fillRect(0, 0, 810, height);
  pen.save();
  pen.setLineDash([21, 12]);
  pen.strokeStyle = "#b9a88c";
  pen.lineWidth = 2;
  pen.beginPath();
  pen.moveTo(742, 38);
  pen.lineTo(742, height - 38);
  pen.stroke();
  pen.restore();

  for (const edge of [0, height - 14]) {
    for (let x = -60; x < width; x += 60) {
      pen.fillStyle = x % 120 ? ink : red;
      pen.fill(new Path2D("M" + x + " " + edge + "h33l-9 14h-33Z"));
    }
  }
}

function travelPrint(pen: Pen, art: HTMLImageElement, print: Print, y: number, mono: string) {
  pen.save();
  pen.translate(370, y);
  pen.rotate(-0.052);
  pen.shadowColor = "#492e1940";
  pen.shadowOffsetY = 12;
  pen.shadowBlur = 25;
  pen.fillStyle = "#fffef8";
  pen.fillRect(-301, -476, 602, 952);
  pen.shadowColor = "transparent";
  pen.drawImage(art, -277, -452, 554, 842);
  pen.fillStyle = ink;
  pen.font = mono;
  pen.fillText(prints[print].toUpperCase(), -276, 443);
  pen.fillStyle = red;
  for (const x of [218, 236, 254]) {
    pen.fill(new Path2D("M" + x + " 443l12-24h10l-12 24Z"));
  }
  pen.translate(0, -474);
  pen.rotate(0.13);
  pen.fillStyle = "#e1cb96c9";
  pen.fill(new Path2D("M-132-33H130l-4 12 5 8-4 15 6 13-5 18H-131l4-13-6-8 5-15-5-12 4-10Z"));
  pen.restore();
}

function cancelStamp(pen: Pen, sans: string) {
  pen.save();
  pen.translate(1634, 146);
  pen.rotate(0.12);
  pen.scale(1.69, 1.69);
  pen.fillStyle = pen.strokeStyle = red;
  pen.lineWidth = 1.8;
  for (const y of [-17, -6, 5, 16]) {
    pen.stroke(new Path2D("M-133 " + y + "q10-8 22 0t22 0t22 0t22 0"));
  }
  pen.stroke(new Path2D(postmarkPeaks));
  pen.beginPath();
  pen.arc(14, -15, 6, 0, Math.PI * 2);
  pen.fill();
  for (const r of [45, 39]) {
    if (r === 39) pen.setLineDash([1.5, 3.5]);
    pen.beginPath();
    pen.arc(0, 0, r, 0, Math.PI * 2);
    pen.stroke();
  }
  pen.textAlign = "center";
  pen.font = "700 11px " + sans;
  pen.fillText("ALPINE", 0, 23);
  pen.restore();
}

// Render locally. Only the selected illustration and the visible diary fields are drawn.
export async function postcardImage(note: PublicNote): Promise<Blob> {
  const print = stampFor(note.avatar_url, 0);
  const art = new Image();
  art.src = stampPath(print);
  await Promise.all([art.decode(), document.fonts.ready]);

  const canvas = document.createElement("canvas");
  const pen = canvas.getContext("2d");
  if (!pen) throw new Error("Canvas unavailable");
  const styles = getComputedStyle(document.documentElement);
  const sans = styles.getPropertyValue("--archivo").trim() || "sans-serif";
  const mono = "500 24px " + (styles.getPropertyValue("--plex").trim() || "monospace");
  const nameFont = "650 38px " + sans;
  const roleFont = "400 29px " + sans;
  const names = wrap(pen, note.name, nameFont);
  const roles = note.role ? wrap(pen, note.role, roleFont) : [];
  const signatureHeight = names.length * 47 + roles.length * 39 + 62;

  // Grow the paper for longer entries instead of clipping lines or the signature.
  let size = 54;
  const handwriting = () => "italic " + size + "px Georgia, 'Times New Roman', serif";
  let lines = wrap(pen, note.message, handwriting());
  while (size > 34 && lines.length * size * 1.5 + signatureHeight > 792) {
    size -= 2;
    lines = wrap(pen, note.message, handwriting());
  }
  const pitch = size * 1.5;
  const bodyHeight = lines.length * pitch + signatureHeight;
  const height = Math.max(1200, 408 + bodyHeight);
  // Bound the bitmap even for a note with hundreds of explicit line breaks.
  const scale = Math.min(1, 4096 / height);
  canvas.width = Math.ceil(width * scale);
  canvas.height = Math.ceil(height * scale);
  pen.scale(scale, scale);
  paper(pen, height);
  travelPrint(pen, art, print, height / 2, mono);
  cancelStamp(pen, sans);

  pen.fillStyle = red;
  pen.font = mono;
  pen.fillText(postDate.format(new Date(note.created_at)).toUpperCase(), left, 130);
  pen.fillText("TO DHANUSH KUMAR S", left, 174);
  pen.fillText("ALPHAMORIS.DEV", left, height - 75);

  let y = 252 + (height - 408 - bodyHeight) / 2;
  pen.font = handwriting();
  for (const line of lines) {
    y += pitch;
    pen.fillStyle = "#a8b4b9";
    pen.fillRect(left, y, lineWidth, 1.4);
    pen.fillStyle = ink;
    pen.fillText(line, left, y - size * 0.27, lineWidth);
  }
  y += 52;
  pen.fillStyle = red;
  pen.fillRect(left, y, 58, 4);
  pen.fillStyle = "#14151c";
  pen.font = nameFont;
  for (const line of names) pen.fillText(line, left, y += 47, lineWidth);
  pen.fillStyle = "#574d40";
  pen.font = roleFont;
  for (const line of roles) pen.fillText(line, left, y += 39, lineWidth);
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error("Couldn’t create postcard")), "image/png");
  });
}
