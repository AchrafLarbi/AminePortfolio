import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import sharp from "sharp";
import { drawnSizes, HERO_HEIGHT, LEFT, RIGHT } from "./src/data/hero.js";
import { headTags, seo } from "./src/data/seo.js";

// Client messages still waiting for permission never enter the published site,
// even when it is built on the computer that has them.
const withoutPrivateReviews = () => ({
  name: "without-private-reviews",
  apply: "build",
  enforce: "pre",
  load: (id) => (id.endsWith("/src/data/avis-prives.js") ? "export const avis = [];" : null),
});

// The first photos of the home page are requested while the site's code is still downloading.
async function heroPreloads(bundle) {
  const copies = (id) =>
    Promise.all(
      Object.values(bundle)
        .filter(({ type, fileName }) => type === "asset" && fileName.includes(`-${id}-`))
        .map(async ({ fileName, source }) => {
          const { width, height } = await sharp(source).metadata();
          return { width, height, url: `/${fileName}` };
        }),
    );
  const tag = async (id, frame, media) => {
    const files = (await copies(id)).sort((a, b) => a.width - b.width);
    if (files.length === 0) throw new Error(`Hero photo ${id} not found`);
    const srcset = files.map(({ url, width }) => `${url} ${width}w`).join(", ");
    const sizes = drawnSizes(frame, files.at(-1), HERO_HEIGHT);
    return `<link rel="preload" as="image" fetchpriority="high" media="${media}" imagesrcset="${srcset}" imagesizes="${sizes}" />`;
  };
  const tags = await Promise.all([
    tag(LEFT[0].id, "100vw", "(max-width: 680.98px)"),
    tag(LEFT[0].id, "50vw", "(min-width: 681px)"),
    tag(RIGHT[0].id, "50vw", "(min-width: 681px)"),
  ]);
  return tags.join("\n    ");
}

// Titles and sharing previews. WhatsApp and the others do not run the site's code,
// so the portfolio needs its own file with its own tags.
const pageHeads = () => ({
  name: "page-heads",
  enforce: "post",
  transformIndexHtml: {
    order: "pre",
    handler: (html) => html.replace("<!-- seo -->", () => headTags(seo.home)),
  },
  async generateBundle(_, bundle) {
    const html = bundle["index.html"].source;
    const source = html.replace(headTags(seo.home), () => headTags(seo.portfolio));
    if (source === html) this.error("Portfolio tags not written");
    this.emitFile({ type: "asset", fileName: "portfolio.html", source });
    bundle["index.html"].source = html.replace(
      "<title>",
      `${await heroPreloads(bundle)}\n    <title>`,
    );
  },
});

export default defineConfig({
  plugins: [react(), withoutPrivateReviews(), pageHeads()],
  assetsInclude: ["**/*.JPG"],
  build: {
    rollupOptions: {
      output: {
        manualChunks: undefined,
      },
    },
  },
  server: {
    historyApiFallback: true,
  },
});
