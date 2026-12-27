// Titles, descriptions and sharing pictures, for Google, WhatsApp, Instagram, Telegram…
// Written into the pages by vite.config.js. The pictures are in the "public" folder.
// If a picture changes, give it a new file name: WhatsApp keeps the old one in memory.
import { email, phone, social } from "./site.js";

export const siteUrl = "https://capturedbyamine.fr";

export const seo = {
  home: {
    path: "/",
    title: "Photographe de mariage à Paris | Captured by Amine",
    description:
      "Photographe de mariage à Paris : un reportage naturel, discret et élégant, de la mairie à la soirée. Découvrez la galerie et les tarifs.",
    shareTitle: "Captured by Amine · Photographe de mariage à Paris",
    shareText: "Des moments vrais, en toute discrétion. Découvrez mes photos et mes tarifs.",
    image: "/partage-accueil.jpg",
    imageAlt: "Des mariés main dans la main face à la tour Eiffel, avec les mots Captured by Amine",
  },
  portfolio: {
    path: "/portfolio",
    title: "Portfolio de mariage à Paris | Captured by Amine",
    description:
      "Photos de mariage à Paris : tour Eiffel, Louvre, mairies et séances de couple. Le portfolio d’Amine, photographe de mariage.",
    shareTitle: "Le portfolio · Captured by Amine",
    shareText: "Tour Eiffel, Louvre, mairies, séances de couple : mes photos de mariage à Paris.",
    image: "/partage-portfolio.jpg",
    imageAlt: "Des mariés descendant un escalier au tapis rouge, avec les mots Le Portfolio",
  },
};

// Tells Google who you are.
const business = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#site`,
      name: "Captured by Amine",
      url: `${siteUrl}/`,
      inLanguage: "fr",
    },
    {
      "@type": "ProfessionalService",
      "@id": `${siteUrl}/#amine`,
      name: "Captured by Amine",
      description: seo.home.description,
      url: `${siteUrl}/`,
      image: siteUrl + seo.home.image,
      email,
      telephone: phone.href.replace("tel:", ""),
      areaServed: { "@type": "City", name: "Paris" },
      knowsLanguage: "fr",
      sameAs: social.map(({ href }) => href.split("?")[0]),
    },
  ],
};

const escape = (text) =>
  text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

export function headTags(page) {
  const url = siteUrl + page.path;
  const meta = (key, name, content) => `<meta ${key}="${name}" content="${escape(content)}" />`;
  return [
    `<title>${escape(page.title)}</title>`,
    meta("name", "description", page.description),
    `<link rel="canonical" href="${url}" />`,
    meta("name", "robots", "index, follow, max-image-preview:large"),
    meta("property", "og:type", "website"),
    meta("property", "og:site_name", "Captured by Amine"),
    meta("property", "og:locale", "fr_FR"),
    meta("property", "og:url", url),
    meta("property", "og:title", page.shareTitle),
    meta("property", "og:description", page.shareText),
    meta("property", "og:image", siteUrl + page.image),
    meta("property", "og:image:type", "image/jpeg"),
    meta("property", "og:image:width", "1200"),
    meta("property", "og:image:height", "630"),
    meta("property", "og:image:alt", page.imageAlt),
    meta("name", "twitter:card", "summary_large_image"),
    meta("name", "theme-color", "#ffffff"),
    `<script type="application/ld+json">${JSON.stringify(business)}</script>`,
  ].join("\n    ");
}
