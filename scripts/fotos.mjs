// Gera versões leves (webp) de cada foto de public/midia. Roda sozinho antes do dev e do build.
import { mkdir, readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const WIDTHS = [320, 640, 1080, 1600]; // iguais às de next.config.ts
const from = "public/midia";
const to = "public/fotos";

for (const file of await readdir(from, { recursive: true })) {
  if (!/\.(jpe?g|png)$/i.test(file)) continue;
  const source = path.join(from, file);
  const { mtimeMs } = await stat(source);
  for (const width of WIDTHS) {
    const target = path.join(to, `${file.replace(/\.\w+$/, "")}-${width}.webp`);
    const done = await stat(target).catch(() => null);
    if (done && done.mtimeMs >= mtimeMs) continue;
    await mkdir(path.dirname(target), { recursive: true });
    await sharp(source).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: 76 }).toFile(target);
  }
}
