"use client";

import { MouseEvent, useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

import { ToggleButton } from "./elements";
import {
  THEME_EVENT,
  ThemeName,
  applyTheme,
  hasSavedTheme,
  playOverload,
  readTheme,
  toggleTheme,
} from "../../lib/theme";

// The initial theme is set before paint by the inline script in app/layout.tsx.
export const ThemeToggle = () => {
  const [theme, setTheme] = useState<ThemeName | null>(null);

  useEffect(() => {
    const sync = () => setTheme(readTheme());
    sync();
    window.addEventListener(THEME_EVENT, sync);

    // Follow the system setting until the visitor picks a theme themselves.
    const media = window.matchMedia("(prefers-color-scheme: light)");
    const onSystemChange = (e: MediaQueryListEvent) => {
      if (!hasSavedTheme()) applyTheme(e.matches ? "light" : "dark");
    };
    media.addEventListener("change", onSystemChange);
    return () => {
      window.removeEventListener(THEME_EVENT, sync);
      media.removeEventListener("change", onSystemChange);
    };
  }, []);

  const toggle = (e: MouseEvent<HTMLButtonElement>) => {
    // Absorb into the centre of the button (also right for keyboard activation)
    playOverload(e.currentTarget);
    const box = e.currentTarget.getBoundingClientRect();
    toggleTheme({ x: box.left + box.width / 2, y: box.top + box.height / 2 });
  };

  const label = theme
    ? `Switch to ${theme === "light" ? "dark" : "light"} mode`
    : "Toggle colour theme";

  return (
    <ToggleButton type="button" onClick={toggle} aria-label={label} title={label}>
      {/* Both icons render; CSS shows the right one from data-theme, so SSR markup never mismatches */}
      <Sun className="icon-sun" size={20} aria-hidden="true" />
      <Moon className="icon-moon" size={20} aria-hidden="true" />
    </ToggleButton>
  );
};
