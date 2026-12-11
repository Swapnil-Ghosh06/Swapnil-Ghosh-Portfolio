export type ThemeId = "mat" | "graphite" | "paper";

// UI colours live in globals.css under [data-theme]; `sw` is the swatch in search and the theme picker.
export const THEMES: { id: ThemeId; name: string; sw: [string, string, string] }[] = [
  { id: "mat", name: "Cutting mat", sw: ["#1f4d3c", "#ffd54a", "#ff5b36"] },
  { id: "graphite", name: "Graphite", sw: ["#151719", "#ffb02e", "#e9e6df"] },
  { id: "paper", name: "Graph paper", sw: ["#f1ede3", "#2550c8", "#ff5b36"] },
];

export const isTheme = (v: unknown): v is ThemeId => THEMES.some((t) => t.id === v);
