/**
 * Single source of truth for the portfolio QR code.
 *
 * The matrix comes from the `qrcode` library (a full ISO/IEC 18004 encoder), never hand-drawn.
 * It is shared by the /qr page (server-rendered SVG) and by scripts/export-qr.mts (PNG + SVG
 * downloads, decoded back with jsQR before they are written), so all outputs are identical.
 *
 * Keep this file free of path aliases and relative imports: scripts/export-qr.mts runs it
 * directly with Node's TypeScript type stripping.
 */
import QRCode from "qrcode";

/** Fixed, not read from env: the exported PNG/SVG files must always match the /qr page. */
export const PORTFOLIO_URL = "https://gasmi-ai.com";
/** Dark modules: near-black. */
export const QR_DARK = "#050811";
/** Light modules + quiet zone: matte off-white. */
export const QR_LIGHT = "#f8fafc";
/** Quiet zone in modules on every side. The spec minimum is 4; 6 gives scanners extra room. */
export const QR_QUIET_ZONE = 6;
/** Public paths of the exported files (written by `npm run qr:export`). */
export const QR_PNG_PATH = "/downloads/khalid-gasmi-portfolio-qr.png";
export const QR_SVG_PATH = "/downloads/khalid-gasmi-portfolio-qr.svg";
export const QR_PNG_SIZE = 2048;

export interface QrMatrix {
  /** Modules per side, without the quiet zone. */
  size: number;
  version: number;
  /** Row-major, true = dark module. */
  isDark: (x: number, y: number) => boolean;
}

export function createPortfolioQr(text: string = PORTFOLIO_URL): QrMatrix {
  // Level H restores up to ~30% damaged codewords.
  const qr = QRCode.create(text, { errorCorrectionLevel: "H" });
  const { size, data } = qr.modules;
  return {
    size,
    version: qr.version,
    isDark: (x, y) => data[y * size + x] === 1,
  };
}

/** Total side length in modules, quiet zone included. */
export function totalModules(matrix: QrMatrix, quiet = QR_QUIET_ZONE) {
  return matrix.size + quiet * 2;
}

/**
 * One SVG path for every dark module, with horizontal runs merged and coordinates offset by
 * the quiet zone. Units are modules, so the path is exact at any rendered size.
 */
export function qrPathData(matrix: QrMatrix, quiet = QR_QUIET_ZONE): string {
  const parts: string[] = [];
  for (let y = 0; y < matrix.size; y++) {
    let x = 0;
    while (x < matrix.size) {
      if (!matrix.isDark(x, y)) {
        x++;
        continue;
      }
      const start = x;
      while (x < matrix.size && matrix.isDark(x, y)) x++;
      parts.push(`M${start + quiet} ${y + quiet}h${x - start}v1h${start - x}z`);
    }
  }
  return parts.join("");
}

/** A complete, standalone SVG document (light plate + dark modules, crisp edges). */
export function qrSvgDocument(matrix: QrMatrix, quiet = QR_QUIET_ZONE, renderSize = 1024): string {
  const n = totalModules(matrix, quiet);
  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<svg xmlns="http://www.w3.org/2000/svg" width="${renderSize}" height="${renderSize}" viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges">`,
    `<title>${PORTFOLIO_URL}</title>`,
    `<rect width="${n}" height="${n}" fill="${QR_LIGHT}"/>`,
    `<path fill="${QR_DARK}" d="${qrPathData(matrix, quiet)}"/>`,
    `</svg>`,
    ``,
  ].join("\n");
}

function hexToRgb(hex: string): [number, number, number] {
  const v = Number.parseInt(hex.slice(1), 16);
  return [(v >> 16) & 255, (v >> 8) & 255, v & 255];
}

/**
 * Rasterizes the code to an RGBA buffer of `side × side` pixels. Every module is a whole number
 * of pixels (no anti-aliasing, no fractional edges); leftover pixels widen the quiet zone evenly.
 */
export function qrRasterRGBA(matrix: QrMatrix, side = QR_PNG_SIZE, quiet = QR_QUIET_ZONE) {
  const n = totalModules(matrix, quiet);
  const scale = Math.floor(side / n);
  if (scale < 1) throw new Error(`QR raster of ${side}px is too small for ${n} modules`);
  const offset = Math.floor((side - scale * n) / 2) + quiet * scale;
  const dark = hexToRgb(QR_DARK);
  const light = hexToRgb(QR_LIGHT);
  const data = new Uint8Array(side * side * 4);
  for (let py = 0; py < side; py++) {
    for (let px = 0; px < side; px++) {
      const mx = Math.floor((px - offset) / scale);
      const my = Math.floor((py - offset) / scale);
      const inCode = px >= offset && py >= offset && mx < matrix.size && my < matrix.size;
      const [r, g, b] = inCode && matrix.isDark(mx, my) ? dark : light;
      const i = (py * side + px) * 4;
      data[i] = r;
      data[i + 1] = g;
      data[i + 2] = b;
      data[i + 3] = 255;
    }
  }
  return { data, width: side, height: side, scale };
}
