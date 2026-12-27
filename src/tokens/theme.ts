export type ThemeMode = 'light' | 'dark';

export type AccentId = 'blue' | 'mint' | 'lavender' | 'coral';

export interface AccentPreset {
  id: AccentId;
  label: string;
  hex: string;
  darkTextHex: string;
  description: string;
}

export const THEME_STORAGE_KEY = 'project-taja.theme';
export const ACCENT_STORAGE_KEY = 'project-taja.accent';

export const ACCENT_PRESETS: readonly AccentPreset[] = [
  {
    id: 'blue',
    label: 'One UI Blue',
    hex: '#0381FE',
    darkTextHex: '#4CA6FF',
    description: 'Signature Samsung One UI electric cobalt',
  },
  {
    id: 'mint',
    label: 'Mint',
    hex: '#0BB884',
    darkTextHex: '#36D7A6',
    description: 'Calm botanical emerald for focus sessions',
  },
  {
    id: 'lavender',
    label: 'Lavender',
    hex: '#8A63F6',
    darkTextHex: '#B094FF',
    description: 'Soft violet crafted for creative routines',
  },
  {
    id: 'coral',
    label: 'Coral',
    hex: '#FF5D52',
    darkTextHex: '#FF837A',
    description: 'Warm energetic coral for high-priority sprints',
  },
] as const;

export const ONE_UI_TOKENS = {
  colors: {
    light: {
      canvas: '#F6F6F8',
      card: '#FFFFFF',
      subtle: '#ECECF1',
      textPrimary: '#111114',
      textSecondary: '#63636B',
      divider: 'rgba(17, 17, 20, 0.08)',
    },
    dark: {
      canvas: '#000000',
      card: '#17171A',
      subtle: '#242429',
      textPrimary: '#F5F5F7',
      textSecondary: '#9A9AA3',
      divider: 'rgba(255, 255, 255, 0.10)',
    },
  },
  radii: {
    card: '26px',
    inner: '18px',
    control: '20px',
    sheet: '30px',
    pill: '9999px',
  },
  spacing: {
    xs: '6px',
    sm: '10px',
    md: '16px',
    lg: '20px',
    xl: '24px',
    '2xl': '32px',
  },
  blur: {
    header: '20px',
    nav: '24px',
    sheet: '28px',
  },
  motion: {
    easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
    fast: '160ms',
    normal: '260ms',
    slow: '420ms',
  },
  typography: {
    displayHero: { size: 'clamp(2.1rem, 4.5vw, 2.85rem)', weight: 700, tracking: '-0.03em' },
    headline: { size: '1.375rem', weight: 700, tracking: '-0.02em' },
    cardTitle: { size: '1.0625rem', weight: 600, tracking: '-0.01em' },
    body: { size: '0.9375rem', weight: 400, tracking: '0em' },
    caption: { size: '0.8125rem', weight: 500, tracking: '0.01em' },
  },
} as const;
