/* Provider, hook, and design options intentionally share this context module. */
/* eslint-disable react/only-export-components */
import { createContext, useContext, useEffect, useMemo, useState } from "react";

const ThemeContext = createContext(null);
const STORAGE_KEY = "vtg_theme";
const MODE_KEY = "vtg_color_mode";
export const THEMES = ["premium", "playful", "minimal"];
export const DEFAULT_THEME = "premium";
export const COLOR_MODES = ["light", "dark"];

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (THEMES.includes(saved)) return saved;
    } catch { /* ignore */ }
    return DEFAULT_THEME;
  });
  const [colorMode, setColorModeState] = useState(() => {
    try {
      const saved = localStorage.getItem(MODE_KEY);
      if (COLOR_MODES.includes(saved)) return saved;
    } catch { /* ignore */ }
    return "light";
  });

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, theme); } catch { /* ignore */ }
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    try { localStorage.setItem(MODE_KEY, colorMode); } catch { /* ignore */ }
    document.documentElement.setAttribute("data-mode", colorMode);
    document.documentElement.style.colorScheme = colorMode;
  }, [colorMode]);

  const setTheme = (value) => { if (THEMES.includes(value)) setThemeState(value); };
  const setColorMode = (value) => { if (COLOR_MODES.includes(value)) setColorModeState(value); };
  const value = useMemo(() => ({ theme, setTheme, themes: THEMES, colorMode, setColorMode }), [theme, colorMode]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
