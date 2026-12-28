import type { ThemeDefinition, ThemeId } from "@/types/theme";

export const THEME_STORAGE_KEY = "creative-studio.theme";

export const DEFAULT_THEME_ID: ThemeId = "minimalista";

export const themes = [
  {
    id: "minimalista",
    label: "Minimalista",
    description: "Estilo neutro, claro e funcional.",
  },
  {
    id: "neo-brutalista",
    label: "Neo-brutalista",
    description: "Estilo experimental com contraste forte.",
  },
  {
    id: "luxury",
    label: "Luxury",
    description: "Estilo refinado e elegante.",
  },
  {
    id: "glassmorphism",
    label: "Glassmorphism",
    description: "Estilo translúcido e luminoso.",
  },
  {
    id: "futurista",
    label: "Futurista",
    description: "Estilo tecnológico e preciso.",
  },
  {
    id: "medieval-game",
    label: "Medieval Game",
    description: "Estilo cartoon fantasy com elementos royal fantasy.",
  },
] as const satisfies readonly ThemeDefinition[];

export function isThemeId(value: string | null): value is ThemeId {
  return themes.some((theme) => theme.id === value);
}
