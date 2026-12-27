// Client reviews shown as chats in the home page section "Ils m'ont écrit".
//
// APPROVED only receives reviews whose client has said yes: this file is public on GitHub.
// The others wait in avis-prives.js, visible only on this computer (npm run dev).
// While APPROVED is empty, the published site keeps the "Ma vision" band.
//
// Each review:
// {
//   name: "Prénom", initials: "P", event: "Mariage" or null, date: "2026-07-24" or null,
//   highlight: words of one message, exactly as written in it,
//   rating: 1 to 5, only if the client gave it, otherwise null (no stars),
//   photo: "/avis/prenom.webp" (file in public/avis) with their agreement, otherwise null (initials),
//   approved: true,
//   messages: [{ from: "client" or "me", day: "2026-07-24", time: "18:35", text: "…" }],
// }
// Never add phone numbers, emails, surnames, payments or Drive links.
const APPROVED = [
  {
    name: "M. & Mme B.",
    initials: "B",
    event: "Mariage",
    date: "2026-07-24",
    highlight: "ton professionnalisme et ta bonne humeur",
    rating: null,
    photo: null,
    approved: true,
    messages: [
      { from: "me", day: "2026-07-22", time: "15:52", text: "Les photos de votre mariage sont prêtes !" },
      { from: "client", day: "2026-07-24", time: "18:35", text: "Nous sommes très satisfaits !" },
      {
        from: "client",
        time: "18:35",
        text: "Nous avons beaucoup apprécié ton professionnalisme et ta bonne humeur en ce jour si important pour nous !",
      },
      { from: "client", time: "18:35", text: "Nous n'hésiterons pas à te recommander !" },
    ],
  },
  {
    name: "Esat",
    initials: "E",
    event: "Mariage",
    date: null,
    highlight: "absolument magnifiques",
    rating: null,
    photo: null,
    approved: true,
    messages: [
      { from: "client", text: "1000 mercis, les photos sont absolument magnifiques 😍😍😍😍😍" },
      { from: "me", text: "Ça me fait vraiment plaisir, merci beaucoup ! 😊" },
    ],
  },
  {
    name: "Najlae",
    initials: "N",
    event: null,
    date: "2026-12-18",
    highlight: "Je t'ai recommandé à tout le monde",
    rating: null,
    photo: null,
    approved: true,
    messages: [
      {
        from: "client",
        day: "2026-12-18",
        time: "19:01",
        text: "Je t'ai recommandé à tout le monde samedi dernier",
      },
      { from: "me", time: "21:12", text: "Les photos sont prêtes" },
      { from: "me", time: "21:13", text: "J'espère que vous aimez" },
      { from: "client", time: "22:30", text: "C'est trop beau" },
      { from: "client", time: "22:30", text: "Magnifique" },
      { from: "client", time: "22:30", text: "Merci beaucoup 🙏🙏🙏" },
    ],
  },
  {
    name: "Amine E.",
    initials: "AE",
    event: null,
    date: "2026-01-17",
    highlight: "les photos sont magnifiques",
    rating: null,
    photo: null,
    approved: true,
    messages: [
      {
        from: "client",
        day: "2026-01-17",
        time: "12:49",
        text: "Amine, les photos sont magnifiques, merci pour le travail accompli",
      },
    ],
  },
  {
    name: "N.G",
    initials: "NG",
    event: null,
    date: "2026-07-21",
    highlight: "les photos et ta rapidité",
    rating: null,
    photo: null,
    approved: true,
    messages: [
      {
        from: "client",
        day: "2026-07-21",
        time: "20:28",
        text: "Merci beaucoup pour les photos et ta rapidité !",
      },
    ],
  },
];

const waiting = import.meta.glob("./avis-prives.js", { eager: true, import: "avis" });

export const avis = [...Object.values(waiting).flat(), ...APPROVED].filter(
  ({ approved }) => approved || import.meta.env.DEV,
);
