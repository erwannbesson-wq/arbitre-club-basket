import { Theme } from "@/lib/types";
import { theme1 } from "./theme1";
import { theme2 } from "./theme2";
import { theme3 } from "./theme3";
import { theme4 } from "./theme4";
import { theme5 } from "./theme5";
import { theme6 } from "./theme6";

export const themes: Theme[] = [theme1, theme2, theme3, theme4, theme5, theme6];

export function getThemeBySlug(slug: string): Theme | undefined {
  return themes.find((t) => t.slug === slug);
}

export function getThemeNumber(slug: string): number | undefined {
  return getThemeBySlug(slug)?.number;
}

export const themeSlugs = themes.map((t) => t.slug);
