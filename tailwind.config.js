/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    // Phones below 681px, tablets from "tab", computers from "desk".
    screens: { tab: "681px", desk: "981px" },
    extend: {
      colors: {
        ink: "#24221e",
        title: "#080807",
        body: "#393938",
        mist: "#f3f3f1",
        ivory: "#faf9f6",
        night: "#191918",
        coal: "#090808",
        bark: "#3a312e",
        line: "#c7c4b8",
        underline: "#b9b2a6",
        taupe: "#574f40",
      },
      fontFamily: {
        display: ['"Bodoni Moda"', "Didot", '"Bodoni MT"', "serif"],
        title: ["Newsreader", "Georgia", "serif"],
        garamond: ['"Cormorant Garamond"', "Garamond", "Georgia", "serif"],
        sans: ['"DM Sans"', "system-ui", "sans-serif"],
        label: ["Jost", '"Century Gothic"', "system-ui", "sans-serif"],
        link: ["Questrial", "Jost", "system-ui", "sans-serif"],
      },
      width: {
        // Centred columns: 90% of small screens, then about 900px, slightly wider on very large ones.
        col: "max(min(90vw, clamp(900px, 62.5vw, 994px)), 43.2vw)",
        lead: "max(min(90vw, clamp(844px, 58.6vw, 934px)), 41vw)",
      },
    },
  },
  plugins: [],
};
