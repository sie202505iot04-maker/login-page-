/**
 * Brand palette. Minimal, elegant and high-contrast (WCAG AA for text).
 * Change these values to re-skin the whole app for a client brand.
 */
export const colors = {
  // Brand
  primary: '#4338CA',
  primaryDark: '#312E81',
  primaryLight: '#6366F1',
  primarySoft: '#EEF2FF',
  accent: '#0EA5E9',

  // Neutrals
  background: '#F6F7FB',
  surface: '#FFFFFF',
  surfaceMuted: '#F1F3F9',
  border: '#E3E6EF',
  borderStrong: '#CBD0DD',

  // Text
  text: '#0F172A',
  textSecondary: '#475569',
  textMuted: '#94A3B8',
  textOnPrimary: '#FFFFFF',

  // Feedback
  error: '#DC2626',
  errorSoft: '#FEF2F2',
  success: '#059669',
  successSoft: '#ECFDF5',
  warning: '#B45309',
  warningSoft: '#FFFBEB',

  shadow: '#1E1B4B',
  overlay: 'rgba(15, 23, 42, 0.45)',
} as const;

export type ColorName = keyof typeof colors;
