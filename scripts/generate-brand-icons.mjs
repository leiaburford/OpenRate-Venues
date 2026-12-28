import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const markSvg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <rect width="512" height="512" fill="#2B2824"/>
  <path fill="#C4A574" d="M48 472V236A208 208 0 0 1 464 236V472H368V248A112 112 0 0 0 144 248V472Z"/>
  <path fill="#F6F1E8" d="M168 472V256A88 88 0 0 1 344 256V472Z"/>
  <rect x="208" y="292" width="96" height="36" rx="18" fill="#6F7F68"/>
  <rect x="220" y="352" width="72" height="28" rx="14" fill="#9C7D4E"/>
</svg>`;

async function png(size) {
  return sharp(Buffer.from(markSvg)).resize(size, size).png({ compressionLevel: 9 }).toBuffer();
}

function icoFromPngs(images) {
  const count = images.length;
  const headerSize = 6 + count * 16;
  let offset = headerSize;
  const entries = images.map(({ size, buffer }) => {
    const entry = { size, buffer, offset };
    offset += buffer.length;
    return entry;
  });

  const out = Buffer.alloc(offset);
  out.writeUInt16LE(0, 0);
  out.writeUInt16LE(1, 2);
  out.writeUInt16LE(count, 4);

  entries.forEach((entry, index) => {
    const start = 6 + index * 16;
    out.writeUInt8(entry.size >= 256 ? 0 : entry.size, start);
    out.writeUInt8(entry.size >= 256 ? 0 : entry.size, start + 1);
    out.writeUInt8(0, start + 2);
    out.writeUInt8(0, start + 3);
    out.writeUInt16LE(1, start + 4);
    out.writeUInt16LE(32, start + 6);
    out.writeUInt32LE(entry.buffer.length, start + 8);
    out.writeUInt32LE(entry.offset, start + 12);
    entry.buffer.copy(out, entry.offset);
  });

  return out;
}

const icon512 = await png(512);
const icon192 = await png(192);
const apple180 = await png(180);
// Put 48px first so Next.js reports sizes="48x48" instead of the stale 16x16 ICO default.
const favicon48 = await png(48);
const favicon32 = await png(32);
const favicon16 = await png(16);

await mkdir(path.join(root, "public"), { recursive: true });
await mkdir(path.join(root, "src/app"), { recursive: true });

await writeFile(path.join(root, "src/app/icon.png"), icon512);
await writeFile(path.join(root, "src/app/apple-icon.png"), apple180);
await writeFile(
  path.join(root, "src/app/favicon.ico"),
  icoFromPngs([
    { size: 48, buffer: favicon48 },
    { size: 32, buffer: favicon32 },
    { size: 16, buffer: favicon16 },
  ]),
);
await writeFile(path.join(root, "public/icon-192.png"), icon192);
await writeFile(path.join(root, "public/icon-512.png"), icon512);
await writeFile(path.join(root, "public/brand-mark.svg"), markSvg);

console.log("Wrote favicon.ico (48/32/16), icon.png, apple-icon.png, icon-192.png, icon-512.png");
