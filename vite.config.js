import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import sharp from "sharp";
import { drawnSizes, HERO_HEIGHT, LEFT, RIGHT } from "./src/data/hero.js";
import placeholders from "./src/data/placeholders.json";
import { headTags, seo } from "./src/data/seo.js";

// Client messages still waiting for permission never enter the published site,
// even when it is built on the computer that has them.
const withoutPrivateReviews = () => ({
  name: "without-private-reviews",
  apply: "build",
  enforce: "pre",
  load: (id) => (id.endsWith("/src/data/avis-prives.js") ? "export const avis = [];" : null),
});

// Opening screen of the home page, written in the page itself: visitors see it before the
// site's code has arrived. React then replaces it with the same thing (see AcceuilPage.jsx).
async function openingScreen(bundle) {
  const photo = async ({ id, focus, narrow }, side) => {
    const files = await Promise.all(
      Object.values(bundle)
        .filter(({ type, fileName }) => type === "asset" && fileName.includes(`-${id}-`))
        .map(async ({ fileName, source }) => {
          const { width, height } = await sharp(source).metadata();
          return { width, height, url: `/${fileName}` };
        }),
    );
    if (files.length === 0) throw new Error(`Opening photo ${id} not found`);
    files.sort((x, y) => x.width - y.width);
    const srcset = files.map(({ url, width }) => `${url} ${width}w`).join(", ");
    const size = files.at(-1);
    const half = drawnSizes("50vw", size, HERO_HEIGHT);
    const sizes =
      side === "left"
        ? drawnSizes("100vw", size, HERO_HEIGHT).replace(/, max\(100vw/, ", (max-width: 680.98px) max(100vw") +
          `, ${half.slice(half.indexOf(", max(50vw") + 2)}`
        : half;
    // The right side does not exist on phones: "lazy" keeps them from downloading it.
    return `<div class="relative overflow-hidden${side === "left" ? "" : " hidden tab:block"}"><img src="${files[0].url}" srcset="${srcset}" sizes="${sizes}" alt="" ${side === "left" ? 'fetchpriority="high"' : 'loading="lazy"'} class="fade-photo is-hero" data-on="true" style="background:url(data:image/webp;base64,${placeholders[id]}) ${focus}/cover no-repeat;object-position:${narrow ?? focus}" /></div>`;
  };
  const photos = await Promise.all([photo(LEFT[0], "left"), photo(RIGHT[0], "right")]);
  return `<div style="height:var(--header)"></div><div class="hero relative grid bg-bark text-center text-white tab:grid-cols-2">${photos.join("")}<div class="hero-veil absolute inset-0"></div><div class="absolute inset-x-0 bottom-[16%] tab:bottom-auto tab:top-1/2 tab:-translate-y-1/2"><h1 class="hero-title">Mariages <em>à Paris</em></h1><p class="hero-label">Paris et ailleurs</p></div></div>`;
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
      '<div id="root">',
      `<div id="root">${await openingScreen(bundle)}`,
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
