export const accentPresets = [
  { name: 'One UI Blue', value: '#0381FE' },
  { name: 'Lavender', value: '#8B7CFF' },
  { name: 'Coral', value: '#FF6F61' },
  { name: 'Mint', value: '#00A884' },
  { name: 'Amber', value: '#F5A623' },
] as const

export type AccentColor = (typeof accentPresets)[number]['value']

export const designTokens = {
  radius: {
    card: '28px',
    control: '18px',
    pill: '999px',
  },
  spacing: {
    page: 'clamp(20px, 5vw, 64px)',
    section: '32px',
  },
  elevation: {
    card: '0 12px 40px rgba(21, 28, 43, 0.055)',
    floating: '0 16px 42px rgba(11, 17, 31, 0.16)',
  },
  blur: {
    glass: '24px',
  },
  typography: {
    display: 'clamp(42px, 7vw, 76px)',
    title: 'clamp(28px, 4vw, 46px)',
    body: '15px',
  },
} as const
