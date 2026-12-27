import { createContext } from 'react';
import type { AccentId, AccentPreset, ThemeMode } from './theme';

export interface ThemeContextValue {
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
  toggleMode: () => void;
  accent: AccentId;
  setAccent: (accent: AccentId) => void;
  accentPreset: AccentPreset;
}

export const ThemeContext = createContext<ThemeContextValue | null>(null);
