import { mkdirSync, readFileSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const BRAND_DIR = path.join(ROOT, "assets", "brand");
const OUT_DIR = path.join(ROOT, "assets", "images");
const NAVY_BG = "#0B1F3A";

async function renderMarkBuffer(svgPath: string, size: number): Promise<Buffer> {
  const svg = readFileSync(svgPath);
  return sharp(svg, { density: 300 }).resize(size, size).png().toBuffer();
}

async function generateIcons(): Promise<void> {
  mkdirSync(OUT_DIR, { recursive: true });
  const whiteSvg = path.join(BRAND_DIR, "logo-white.svg");
  const markSvg = path.join(BRAND_DIR, "logo-mark.svg");

  // 1024x1024 solid navy icon with no alpha channel.
  const iconMark = await renderMarkBuffer(whiteSvg, 680);
  await sharp({
    create: {
      width: 1024,
      height: 1024,
      channels: 4,
      background: NAVY_BG,
    },
  })
    .composite([{ input: iconMark, gravity: "center" }])
    .flatten({ background: NAVY_BG })
    .removeAlpha()
    .png()
    .toFile(path.join(OUT_DIR, "icon.png"));

  // 1024x1024 transparent foreground kept within Android's central 66% safe zone (~600px).
  const adaptiveMark = await renderMarkBuffer(whiteSvg, 600);
  await sharp({
    create: {
      width: 1024,
      height: 1024,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite([{ input: adaptiveMark, gravity: "center" }])
    .png()
    .toFile(path.join(OUT_DIR, "adaptive-icon.png"));

  // Splash icon rendered from the white mark on transparent canvas for #0B1F3A splash bg.
  const splashMark = await renderMarkBuffer(whiteSvg, 512);
  await sharp(splashMark).png().toFile(path.join(OUT_DIR, "splash-icon.png"));

  // 48x48 web favicon.
  const faviconMark = await renderMarkBuffer(markSvg, 48);
  await sharp(faviconMark).png().toFile(path.join(OUT_DIR, "favicon.png"));

  console.log("Generated icon.png, adaptive-icon.png, splash-icon.png, favicon.png");
}

void generateIcons();
