// Cutest Cat Picture Showdown — make.fun entry
// Reads the shipped AI-generated cat picture (assets/cat.png) and writes it
// out as entry.png into $MAKEFUN_OUTPUT_DIR. No network, deterministic.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1_048_576;
const MAX_DIM = 1024;

function pngDimensions(buf: Buffer): { width: number; height: number } {
  // Minimal PNG header parse: signature (8) + IHDR chunk (length 4, type 4,
  // width 4 BE, height 4 BE).
  if (buf.length < 24 || buf.readUInt32BE(0) !== 0x89504e47) {
    throw new Error("assets/cat.png is not a PNG file");
  }
  if (buf.toString("ascii", 12, 16) !== "IHDR") {
    throw new Error("assets/cat.png has no IHDR chunk");
  }
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

const scriptDir = dirname(fileURLToPath(import.meta.url));
const srcPath = join(scriptDir, "assets", "cat.png");

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir || outDir.trim() === "") {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const data = readFileSync(srcPath);
if (data.length > MAX_BYTES) {
  throw new Error(`assets/cat.png is ${data.length} bytes, over the 1 MiB limit`);
}
const { width, height } = pngDimensions(data);
if (width > MAX_DIM || height > MAX_DIM) {
  throw new Error(`assets/cat.png is ${width}x${height}, over the 1024x1024 limit`);
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.png");
copyFileSync(srcPath, outPath);

// Verify the written output matches the shipped asset byte-for-byte.
const written = readFileSync(outPath);
if (!written.equals(data)) {
  throw new Error("entry.png does not match assets/cat.png byte-for-byte");
}
console.log(`Wrote ${outPath} (${data.length} bytes, ${width}x${height})`);
