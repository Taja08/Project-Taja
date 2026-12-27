import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  ACCENT_PRESETS,
  ACCENT_STORAGE_KEY,
  THEME_STORAGE_KEY,
  type AccentId,
  type ThemeMode,
} from './theme';
import { ThemeContext, type ThemeContextValue } from './ThemeContext';

function readInitialMode(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'light' || stored === 'dark') {
      return stored;
    }
    if (window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  } catch {
    // Ignore storage access failures.
  }
  return 'light';
}

function readInitialAccent(): AccentId {
  if (typeof window === 'undefined') return 'blue';
  try {
    const stored = window.localStorage.getItem(ACCENT_STORAGE_KEY);
    if (stored === 'blue' || stored === 'mint' || stored === 'lavender' || stored === 'coral') {
      return stored;
    }
  } catch {
    // Ignore storage access failures.
  }
  return 'blue';
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<ThemeMode>(readInitialMode);
  const [accent, setAccentState] = useState<AccentId>(readInitialAccent);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', mode);
    root.setAttribute('data-accent', accent);

    // Sync browser chrome theme-color for mobile status bars.
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', mode === 'dark' ? '#000000' : '#F6F6F8');
    }

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, mode);
      window.localStorage.setItem(ACCENT_STORAGE_KEY, accent);
    } catch {
      // Ignore storage persistence errors.
    }
  }, [mode, accent]);

  const setMode = useCallback((nextMode: ThemeMode) => {
    setModeState(nextMode);
  }, []);

  const toggleMode = useCallback(() => {
    setModeState((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const setAccent = useCallback((nextAccent: AccentId) => {
    setAccentState(nextAccent);
  }, []);

  const accentPreset = useMemo(
    () => ACCENT_PRESETS.find((item) => item.id === accent) ?? ACCENT_PRESETS[0],
    [accent]
  );

  const value = useMemo<ThemeContextValue>(
    () => ({
      mode,
      setMode,
      toggleMode,
      accent,
      setAccent,
      accentPreset,
    }),
    [mode, setMode, toggleMode, accent, setAccent, accentPreset]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
