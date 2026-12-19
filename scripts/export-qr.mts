/**
 * Exports the portfolio QR code as a 2048×2048 PNG and an SVG into public/downloads/,
 * then proves both are genuine by decoding them back with jsQR (an independent decoder).
 * Exits with code 1 if anything does not decode to exactly PORTFOLIO_URL.
 *
 *   npm run qr:export          write + verify
 *   npm run qr:verify          verify the committed files only (no writes)
 *
 * Runs with Node 22.18+ / 24 type stripping: `node scripts/export-qr.mts`.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import jsQR from "jsqr";
import { PNG } from "pngjs";
import {
  PORTFOLIO_URL,
  QR_PNG_PATH,
  QR_PNG_SIZE,
  QR_SVG_PATH,
  createPortfolioQr,
  qrRasterRGBA,
  qrSvgDocument,
  totalModules,
} from "../src/lib/qr.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const pngFile = join(root, "public", QR_PNG_PATH);
const svgFile = join(root, "public", QR_SVG_PATH);
const verifyOnly = process.argv.includes("--verify");

function decode(rgba: Uint8Array | Uint8ClampedArray, width: number, height: number, label: string) {
  const clamped = new Uint8ClampedArray(rgba.buffer, rgba.byteOffset, rgba.byteLength);
  const result = jsQR(clamped, width, height, { inversionAttempts: "dontInvert" });
  if (!result) throw new Error(`${label}: no QR code found`);
  if (result.data !== PORTFOLIO_URL) throw new Error(`${label}: decoded "${result.data}", expected "${PORTFOLIO_URL}"`);
  console.log(`  ✓ ${label} decodes to ${result.data} (version ${result.version})`);
}

/** The SVG is a rect + path in module units; rasterize it by reading the path back. */
function rasterizeSvg(svg: string, scale = 12) {
  const n = Number(/viewBox="0 0 (\d+) \1"/.exec(svg)?.[1]);
  const d = /<path[^>]* d="([^"]+)"/.exec(svg)?.[1];
  if (!n || !d) throw new Error("SVG: unexpected structure");
  const side = n * scale;
  const out = new Uint8Array(side * side * 4).fill(255);
  for (const [, x, y, w] of d.matchAll(/M(\d+) (\d+)h(\d+)v1h-\d+z/g)) {
    for (let py = Number(y) * scale; py < (Number(y) + 1) * scale; py++) {
      for (let px = Number(x) * scale; px < (Number(x) + Number(w)) * scale; px++) {
        const i = (py * side + px) * 4;
        out[i] = out[i + 1] = out[i + 2] = 0;
      }
    }
  }
  return { data: out, side };
}

const matrix = createPortfolioQr();
console.log(
  `QR for ${PORTFOLIO_URL}: version ${matrix.version}, ${matrix.size}×${matrix.size} modules, ` +
    `error correction H, ${totalModules(matrix)}×${totalModules(matrix)} with quiet zone`,
);

if (!verifyOnly) {
  mkdirSync(dirname(pngFile), { recursive: true });
  const raster = qrRasterRGBA(matrix, QR_PNG_SIZE);
  const png = new PNG({ width: raster.width, height: raster.height });
  png.data = Buffer.from(raster.data);
  writeFileSync(pngFile, PNG.sync.write(png));
  writeFileSync(svgFile, qrSvgDocument(matrix));
  console.log(`  wrote ${QR_PNG_PATH} (${raster.width}×${raster.height}, ${raster.scale}px per module) and ${QR_SVG_PATH}`);
}

try {
  const png = PNG.sync.read(readFileSync(pngFile));
  if (png.width !== QR_PNG_SIZE || png.height !== QR_PNG_SIZE) {
    throw new Error(`PNG: ${png.width}×${png.height}, expected ${QR_PNG_SIZE}×${QR_PNG_SIZE}`);
  }
  decode(png.data, png.width, png.height, `PNG ${png.width}×${png.height}`);
  // Also prove it scans when small, like a phone camera frame of a printed card.
  const small = PNG.sync.read(readFileSync(pngFile));
  const step = 8;
  const w = Math.floor(small.width / step);
  const down = new Uint8Array(w * w * 4);
  for (let y = 0; y < w; y++)
    for (let x = 0; x < w; x++)
      for (let c = 0; c < 4; c++) down[(y * w + x) * 4 + c] = small.data[(y * step * small.width + x * step) * 4 + c];
  decode(down, w, w, `PNG downscaled to ${w}×${w}`);

  const svg = readFileSync(svgFile, "utf8").replace(/\r\n/g, "\n"); // tolerate CRLF checkouts
  if (svg !== qrSvgDocument(matrix)) throw new Error("SVG: file is stale, run npm run qr:export");
  const r = rasterizeSvg(svg);
  decode(r.data, r.side, r.side, "SVG");
} catch (err) {
  console.error(`✗ ${(err as Error).message}`);
  process.exit(1);
}
console.log("QR export verified.");
