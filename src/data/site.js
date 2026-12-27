// Contact details, links and menu, shared by the whole site.

export const email = "captured.by.amine@gmail.com";
export const phone = { label: "+33 (0) 7 59 44 38 11", href: "tel:+33759443811" };

// Link that opens a WhatsApp chat with Amine, the message already written.
export const whatsappUrl = (text) =>
  `https://wa.me/${phone.href.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;

export const social = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/captured.by.amine?igsh=cmU5ZWF3NDFyNTk3",
  },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/captured-by-amine/" },
];

export const driveUrl =
  "https://drive.google.com/drive/u/0/folders/1s8xQVs_B70Jaro60UVLhCYb7lkRM5xaZ";
// Set to true to replace the Google Drive link with "La galerie est en cours de mise à jour".
export const galleryUpdating = false;

export const menu = [
  { label: "Accueil", to: "/" },
  { label: "À propos", to: "/#a-propos" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Services", to: "/#services" },
  { label: "Tarifs", to: "/#offres-mariage" },
];
export const contactLink = { label: "Contact", to: "/#contact" };

// Dark band of the home page. "accent" is the part shown in italics.
// This band is shown on the published site until a review of src/data/avis.js is approved.
export const words = [
  {
    text: "Chaque événement est éphémère, mais une photo le rend inoubliable.",
    accent: "une photo le rend inoubliable.",
    photo: "04718",
  },
  {
    text: "Votre mariage est rempli de moments qui ne se répètent qu’une fois.",
    accent: "qui ne se répètent qu’une fois.",
    photo: "04718",
  },
  {
    text: "Je capture naturellement les émotions, les regards, les sourires et les moments spontanés.",
    accent: "les regards, les sourires",
    photo: "04718",
  },
];
