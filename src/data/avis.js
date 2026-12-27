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
const APPROVED = [];

const waiting = import.meta.glob("./avis-prives.js", { eager: true, import: "avis" });

export const avis = [...Object.values(waiting).flat(), ...APPROVED].filter(
  ({ approved }) => approved || import.meta.env.DEV,
);
