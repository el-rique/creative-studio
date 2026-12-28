"use client";

import { createContext } from "react";

import type { ThemeId } from "@/types/theme";

export interface ThemeContextValue {
  appliedTheme: ThemeId;
  previewThemeId: ThemeId | null;
  activeTheme: ThemeId;
  previewTheme: (themeId: ThemeId) => void;
  cancelPreview: () => void;
  applyTheme: (themeId: ThemeId) => void;
  resetTheme: () => void;
}

export const ThemeContext = createContext<ThemeContextValue | null>(null);
