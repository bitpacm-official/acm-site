export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { brand: "#0085CA", bg: "var(--bg)", fg: "var(--fg)", card: "var(--card)", line: "var(--line)" },
    fontFamily: { display: ["'Big Shoulders Display'", "sans-serif"], sans: ["'IBM Plex Sans'", "sans-serif"] },
  } },
};
