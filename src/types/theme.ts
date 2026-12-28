export type ThemeId =
  | "minimalista"
  | "neo-brutalista"
  | "luxury"
  | "glassmorphism"
  | "futurista"
  | "medieval-game";

export interface ThemeDefinition {
  id: ThemeId;
  label: string;
  description: string;
}
