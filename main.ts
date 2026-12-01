// Cutest Cat Picture Showdown — v2 entry.
// Ships assets/cat2.png (a fluffy cream kitten asleep inside a knitted sock)
// and writes it out as $MAKEFUN_OUTPUT_DIR/entry.png.
// Deterministic: the output is byte-identical on every run.
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1048576;
const MAX_SIDE = 1024;

const scriptDir = dirname(fileURLToPath(import.meta.url));
const source = join(scriptDir, "assets", "cat2.png");

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const buf = readFileSync(source);
if (buf.length > MAX_BYTES) {
  throw new Error(`cat2.png is ${buf.length} bytes, over the ${MAX_BYTES} limit`);
}
// PNG signature check, then IHDR width/height (bytes 16-19 / 20-23).
if (
  buf.length < 33 ||
  buf[0] !== 0x89 ||
  buf[1] !== 0x50 ||
  buf[2] !== 0x4e ||
  buf[3] !== 0x47
) {
  throw new Error("cat2.png is not a PNG file");
}
const width = buf.readUInt32BE(16);
const height = buf.readUInt32BE(20);
if (width > MAX_SIDE || height > MAX_SIDE) {
  throw new Error(`cat2.png is ${width}x${height}, over the ${MAX_SIDE}x${MAX_SIDE} limit`);
}

mkdirSync(outDir, { recursive: true });
const dest = join(outDir, "entry.png");
copyFileSync(source, dest);
// Verify the copy landed intact: same byte length as the source asset.
const written = statSync(dest).size;
if (written !== buf.length) {
  throw new Error(`entry.png is ${written} bytes, expected ${buf.length}`);
}
console.log(`entry.png written: ${width}x${height}, ${written} bytes`);
