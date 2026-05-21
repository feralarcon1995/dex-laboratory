export const theme = {
  colors: {
    primary: '#CC0000',
    primaryDark: '#990000',
    primaryLight: '#FF3333',
    bg: '#F4F6F8',
    surface: '#FFFFFF',
    surface2: '#EEF1F5',
    border: '#DDE3EC',
    textPrimary: '#1A1D23',
    textSecondary: '#4A5568',
    textMuted: '#718096',
    accentGold: '#F6C90E',
    accentBlue: '#2B6CB0',
    success: '#276749',
    warning: '#C05621',
    error: '#C53030'
  },
  typography: {
    heading: "'Sora', sans-serif",
    body: "'Nunito', sans-serif"
  },
  spacing: (factor) => `${factor * 4}px`,
  breakpoints: {
    xs: '375px',
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px'
  },
  shadows: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
  },
  radii: {
    sm: '4px',
    md: '8px',
    lg: '12px',
    xl: '20px',
    full: '9999px'
  },
  transitions: {
    fast: '150ms ease-in-out',
    normal: '250ms ease-in-out',
    slow: '400ms ease-in-out'
  }
};
