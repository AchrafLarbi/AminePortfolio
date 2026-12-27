import placeholders from "./placeholders.json";

// Every photo of src/assets/galerie, in the order of the portfolio page.
// One line per photo: camera number (the last 5 digits of the file name), width, height, description (read aloud by screen readers).
// The optional last number is the long side of the large copy (2048 when left out).
// A new photo that is not listed here still appears, at the end of the portfolio page.
const LIST = [
  ["09347", 993, 1800, "Mariés marchant main dans la main sous le pont de Bir-Hakeim"],
  ["09226", 1200, 1800, "Mariés face à la tour Eiffel"],
  ["00254", 1800, 1136, "Mariés devant la perspective d’un grand parc"],
  ["06598", 1200, 1800, "Mariés avançant sous une pergola", 2700],
  ["08635", 1200, 1800, "Mariée signant le registre, son bouquet à la main"],
  ["04718", 1800, 1200, "Mariés de dos dans la salle des mariages"],
  ["02558", 1200, 1800, "Couple enlacé, en noir et blanc"],
  ["04787", 1200, 1800, "Mariés descendant un escalier au tapis rouge"],
  ["02764", 1200, 1800, "Silhouettes des mariés à la sortie d’une grotte"],
  ["06666", 1200, 1800, "Mariés entrant dans la salle de la mairie", 2700],
  ["09942", 1800, 1200, "Mariés accueillis par leurs invités, les bras levés"],
  ["06254", 1800, 1200, "Mariés au bord de l’eau, bouquet entre les mains", 2700],
  ["09196", 1200, 1800, "Mariée levant son bouquet devant la tour Eiffel"],
  ["02380", 1200, 1800, "Mariés sur un balcon en fer forgé"],
  ["06579", 1232, 1800, "Marié enlaçant la mariée dans un parc", 2700],
  ["06180", 1408, 1800, "Marié ajustant la robe de la mariée dans un parc", 2700],
  ["00614", 1200, 1800, "Mariée en caftan portée dans une amaria dorée"],
  ["07800", 1800, 1200, "Sortie des mariés entourés de leurs proches"],
  ["08916", 1200, 1800, "Mariés face à face devant la pyramide du Louvre"],
  ["04060", 1800, 1356, "Mariés de dos pendant la cérémonie civile", 2700],
  ["04277", 1200, 1800, "Arrivée sur le tapis rouge de la mairie"],
  ["09002", 1200, 1800, "Mariés devant la pyramide du Louvre, en noir et blanc"],
  ["06256", 1200, 1800, "Mariée ajustant la boutonnière du marié", 2700],
  ["06590", 1232, 1800, "Marié tenant la robe de la mariée sur une allée pavée", 2700],
  ["08127", 1800, 1200, "Mariés devant une arche fleurie"],
  ["05218", 1800, 1200, "Alliances tenues du bout des doigts par les mariés"],
  ["09432", 1200, 1800, "Mariés debout dans une voiture décapotable"],
  ["07882", 1200, 1800, "Mariés entourés de petites filles en robe rose"],
  ["00629", 1800, 1200, "Marié embrassant la mariée sur le front dans l’amaria"],
  ["08685", 1200, 1800, "Mariée embrassant le marié dans un jardin"],
  ["06544", 1200, 1800, "Mariée appuyée sur l’épaule du marié", 2700],
  ["04442", 1800, 1200, "Mariés pendant la cérémonie à la mairie"],
  ["09314", 1200, 1800, "Mariée s’avançant sous le pont de Bir-Hakeim"],
  ["02474", 1200, 1800, "Mariés traversant une place parisienne"],
  ["06202", 1800, 1200, "Marié caressant la joue de la mariée", 2700],
  ["04349", 1200, 1800, "Marié souriant avec un enfant pendant la cérémonie"],
  ["03437", 1200, 1800, "Bouquet lancé dans les airs devant la mairie"],
  ["04289", 1121, 1800, "Mariés montrant leurs alliances", 2700],
  ["02663", 1200, 1800, "Mains des mariés portant leurs alliances"],
  ["06236", 1800, 1200, "Mariés célébrant au bord de l’eau", 2700],
  ["08488", 1200, 1800, "Mariés descendant l’escalier de la mairie"],
  ["08071", 1200, 1800, "Mariés face à face devant un bâtiment en brique"],
  ["08568", 1800, 1200, "Mariée assise dans un jardin fleuri"],
  ["09088", 1200, 1800, "Mariés près de leur voiture dans une rue de Paris"],
  ["02171", 1200, 1800, "Mariés sur les marches d’un escalier au tapis rouge"],
  ["04571", 1200, 1800, "Signature du registre par les mariés"],
  ["08215", 1200, 1800, "Mariés posant devant des fleurs"],
  ["09999", 1216, 1800, "Mariés descendant un escalier avec leurs invités"],
  ["02109", 1200, 1800, "Marié aidant la mariée à sortir de voiture"],
  ["08178", 1200, 1800, "Portrait du marié en costume bleu"],
  ["03308", 1172, 1800, "Mariés assis sous des lanternes"],
];

const byNumber = (files) =>
  Object.fromEntries(
    Object.entries(files).map(([path, url]) => [path.match(/(\d{5})(?:\(\d+\))?\.webp$/)?.[1] ?? path, url]),
  );

const full = byNumber(
  import.meta.glob("../assets/galerie/*.webp", { eager: true, query: "?url", import: "default" }),
);
// Lighter copies for phones and small frames, made by "npm run optimize-images".
const small = byNumber(
  import.meta.glob("../assets/galerie/small/*.webp", {
    eager: true,
    query: "?url",
    import: "default",
  }),
);

// Large copies for big and high-density screens, made by the same command.
const large = byNumber(
  import.meta.glob("../assets/galerie/large/*.webp", {
    eager: true,
    query: "?url",
    import: "default",
  }),
);

// The short side of the lighter copies measures 720px.
const smallWidth = (width, height) =>
  width < height ? 720 : Math.round((720 * width) / height);

// Blurred preview shown while the photo is downloading, made by "npm run optimize-images".
const preview = (id) =>
  placeholders[id] && `url(data:image/webp;base64,${placeholders[id]})`;

const listed = LIST.filter(([id]) => full[id]).map(([id, width, height, alt, longSide = 2048]) => ({
  id,
  width,
  height,
  alt,
  src: full[id],
  small: small[id] ?? full[id],
  preview: preview(id),
  srcSet: [
    small[id] && `${small[id]} ${smallWidth(width, height)}w`,
    `${full[id]} ${width}w`,
    large[id] && `${large[id]} ${Math.round((longSide * width) / Math.max(width, height))}w`,
  ]
    .filter(Boolean)
    .join(", "),
}));

const known = new Set(LIST.map(([id]) => id));
const others = Object.keys(full)
  .filter((id) => !known.has(id))
  .map((id) => ({ id, alt: "Photographie de mariage", src: full[id], small: small[id] ?? full[id] }));

export const photos = [...listed, ...others];

const index = new Map(photos.map((photo) => [photo.id, photo]));
export const getPhoto = (id) => index.get(id);
