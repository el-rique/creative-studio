"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import { DEFAULT_THEME_ID, isThemeId, THEME_STORAGE_KEY } from "@/config/themes";
import { ThemeContext } from "@/contexts/theme-context";
import type { ThemeId } from "@/types/theme";

function setRootTheme(themeId: ThemeId) {
  document.documentElement.setAttribute("data-theme", themeId);
}

function readAppliedTheme(): ThemeId {
  try {
    const storedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);

    if (storedTheme && isThemeId(storedTheme)) {
      return storedTheme;
    }

    if (storedTheme !== null) {
      window.localStorage.removeItem(THEME_STORAGE_KEY);
    }
  } catch {
    // Storage can be unavailable in privacy or security contexts.
  }

  return DEFAULT_THEME_ID;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [appliedTheme, setAppliedTheme] =
    useState<ThemeId>(DEFAULT_THEME_ID);
  const [previewThemeId, setPreviewThemeId] = useState<ThemeId | null>(null);

  useEffect(() => {
    const storedAppliedTheme = readAppliedTheme();
    setRootTheme(storedAppliedTheme);

    const reconciliationTimer = window.setTimeout(() => {
      setAppliedTheme(storedAppliedTheme);
    }, 0);

    return () => window.clearTimeout(reconciliationTimer);
  }, []);

  const activeTheme = previewThemeId ?? appliedTheme;

  useEffect(() => {
    setRootTheme(activeTheme);
  }, [activeTheme]);

  const persistTheme = useCallback((themeId: ThemeId) => {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, themeId);
    } catch {
      // Keep the in-memory selection if storage is unavailable.
    }
  }, []);

  const previewTheme = useCallback((themeId: ThemeId) => {
    if (isThemeId(themeId)) {
      setPreviewThemeId(themeId);
      setRootTheme(themeId);
    }
  }, []);

  const cancelPreview = useCallback(() => {
    setPreviewThemeId(null);
  }, []);

  const applyTheme = useCallback(
    (themeId: ThemeId) => {
      if (!isThemeId(themeId)) {
        return;
      }

      setAppliedTheme(themeId);
      setPreviewThemeId(null);
      persistTheme(themeId);
      setRootTheme(themeId);
    },
    [persistTheme],
  );

  const resetTheme = useCallback(() => {
    setAppliedTheme(DEFAULT_THEME_ID);
    setPreviewThemeId(null);
    persistTheme(DEFAULT_THEME_ID);
    setRootTheme(DEFAULT_THEME_ID);
  }, [persistTheme]);

  const value = useMemo(
    () => ({
      appliedTheme,
      previewThemeId,
      activeTheme,
      previewTheme,
      cancelPreview,
      applyTheme,
      resetTheme,
    }),
    [
      appliedTheme,
      previewThemeId,
      activeTheme,
      previewTheme,
      cancelPreview,
      applyTheme,
      resetTheme,
    ],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}
