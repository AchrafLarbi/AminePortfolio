const format = (options) => (day) =>
  new Date(`${day}T12:00`).toLocaleDateString("fr-FR", options);

export const longDate = format({ day: "numeric", month: "long", year: "numeric" }); // 24 juillet 2026
export const shortDate = format({}); // 24/07/2026
