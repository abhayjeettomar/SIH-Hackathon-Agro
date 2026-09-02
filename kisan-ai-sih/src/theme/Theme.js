export const Theme = {
  colors: {
    background: {
      primary: '#F8FAFC',
    },
    brand: {
      primary: '#059669', // Emerald Green
      secondary: '#34D399',
    },
    accent: {
      warning: '#F59E0B',
    },
    surface: {
      card: '#FFFFFF',
    },
    text: {
      primary: '#0F172A',
      secondary: '#64748B',
      inverse: '#FFFFFF',
    },
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },
  typography: {
    h1: {
      fontSize: 28,
      fontWeight: 'bold',
    },
    h2: {
      fontSize: 22,
      fontWeight: '600',
    },
    body: {
      fontSize: 16,
      fontWeight: '400',
    },
    caption: {
      fontSize: 14,
      fontWeight: '400',
    },
  },
  touchTarget: {
    minHeight: 48,
    minWidth: 48,
  },
  radius: {
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    pill: 999,
  },
  shadows: {
    soft: {
      shadowColor: '#0F172A',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.04,
      shadowRadius: 16,
      elevation: 3,
    },
    medium: {
      shadowColor: '#059669',
      shadowOffset: { width: 0, height: 12 },
      shadowOpacity: 0.12,
      shadowRadius: 24,
      elevation: 10,
    }
  }
};
