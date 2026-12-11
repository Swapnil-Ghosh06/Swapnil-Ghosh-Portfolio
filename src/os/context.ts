"use client";

import { createContext, useContext } from "react";
import type { ThemeId } from "./themes";

export type OS = {
  theme: ThemeId;
  setTheme: (t: ThemeId) => void;
  toast: (text: string) => void;
  surprise: (what: "vertigo" | "confetti" | "screensaver") => void;
  /** Navigate with the right zoom: into an app from the desk, back out to it, or across. */
  go: (href: string) => void;
};

export const OSContext = createContext<OS | null>(null);
export const useOS = () => useContext(OSContext)!;

/** Which page transition a move from one path to another gets. */
export const kindFor = (from: string, to: string) => (from === to ? "none" : from === "/" ? "app-open" : to === "/" ? "app-close" : "app-switch");
