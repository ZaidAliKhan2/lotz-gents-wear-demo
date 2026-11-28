import { DM_Sans, Oswald } from "next/font/google";

export const displayFont = Oswald({ subsets: ["latin"], variable: "--font-display", display: "swap" });
export const bodyFont = DM_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });
