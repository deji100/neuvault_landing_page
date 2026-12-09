"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

type ThemeMode = "light" | "dark";

const STORAGE_KEY = "neuvault-theme";

function showTheme(theme: ThemeMode) {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
}

/** A choice made with the switch: shown now and remembered, so the device setting no longer decides. */
function chooseTheme(theme: ThemeMode) {
  showTheme(theme);
  try {
    window.localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Private windows can refuse storage; the switch still works for this visit.
  }
}

function hasChosenTheme() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === "light" || saved === "dark";
  } catch {
    return false;
  }
}

const options: { mode: ThemeMode; label: string; Icon: typeof Sun }[] = [
  { mode: "light", label: "Light", Icon: Sun },
  { mode: "dark", label: "Dark", Icon: Moon },
];

/**
 * Floating light/dark switch, pinned to the corner of every page so nobody has
 * to scroll back to the navbar. The thumb slides to the active mode.
 *
 * Until the visitor picks a mode here, the site follows the device's light or dark setting
 * (set before paint in app/layout.tsx) and switches live when the device does, e.g. at sunset.
 */
export default function ThemeModeToggle() {
  const [theme, setTheme] = useState<ThemeMode | null>(null);

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
    const media = window.matchMedia?.("(prefers-color-scheme: light)");
    if (!media) return;
    const follow = () => {
      if (hasChosenTheme()) return;
      const next: ThemeMode = media.matches ? "light" : "dark";
      showTheme(next);
      setTheme(next);
    };
    media.addEventListener("change", follow);
    return () => media.removeEventListener("change", follow);
  }, []);

  // Render nothing until the real theme is known, so the thumb never jumps.
  if (!theme) return null;

  return (
    <div className="theme-float" role="radiogroup" aria-label="Color theme" data-mode={theme}>
      <span className="theme-float-thumb" aria-hidden="true" />
      {options.map(({ mode, label, Icon }) => (
        <button
          key={mode}
          type="button"
          role="radio"
          aria-checked={theme === mode}
          aria-label={`${label} mode`}
          title={`${label} mode`}
          className="theme-float-option"
          onClick={() => {
            chooseTheme(mode);
            setTheme(mode);
          }}
        >
          <Icon size={16} strokeWidth={2.2} aria-hidden="true" />
        </button>
      ))}
    </div>
  );
}
