// Tiny blurred preview of each gallery photo (about 150 bytes), written inside the site itself:
// it is on screen at once, while the real photo is downloading.
import fs from "node:fs";
import sharp from "sharp";

const folder = new URL("../src/assets/galerie/small/", import.meta.url);
const files = fs.readdirSync(folder).filter((file) => /\d{5}\.webp$/.test(file));

const entries = await Promise.all(
  files.map(async (file) => {
    const photo = await sharp(fs.readFileSync(new URL(file, folder)))
      .resize({ width: 20, height: 20, fit: "inside" })
      .blur(0.6)
      .webp({ quality: 35, effort: 6 })
      .toBuffer();
    return [file.match(/(\d{5})\.webp$/)[1], photo.toString("base64")];
  }),
);
fs.writeFileSync(
  new URL("../src/data/placeholders.json", import.meta.url),
  `${JSON.stringify(Object.fromEntries(entries), null, 1)}\n`,
);
console.log(`Blurred previews: ${entries.length}`);
