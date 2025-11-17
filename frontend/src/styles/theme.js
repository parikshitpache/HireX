// Standardized Design System for HireX - Based on Resume Builder Theme

export const theme = {
  // Color Palette
  colors: {
    primary: {
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 25%, #f093fb 50%, #f5576c 75%, #4facfe 100%)',
      blue: '#667eea',
      purple: '#764ba2',
      pink: '#f093fb',
      coral: '#f5576c',
      sky: '#4facfe'
    },
    secondary: {
      emerald: '#10b981',
      teal: '#0d9488',
      indigo: '#3b82f6'
    },
    neutral: {
      white: '#ffffff',
      gray50: '#f9fafb',
      gray100: '#f3f4f6',
      gray200: '#e5e7eb',
      gray300: '#d1d5db',
      gray400: '#9ca3af',
      gray500: '#6b7280',
      gray600: '#4b5563',
      gray700: '#374151',
      gray800: '#1f2937',
      gray900: '#111827'
    },
    status: {
      success: '#10b981',
      warning: '#f59e0b',
      error: '#ef4444',
      info: '#3b82f6'
    }
  },

  // Typography
  typography: {
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    fontSize: {
      xs: '12px',
      sm: '14px',
      base: '16px',
      lg: '18px',
      xl: '20px',
      '2xl': '24px',
      '3xl': '30px',
      '4xl': '36px',
      '5xl': '48px',
      '6xl': '60px'
    },
    fontWeight: {
      normal: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
      extrabold: '800',
      black: '900'
    }
  },

  // Spacing
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
    '2xl': '48px',
    '3xl': '64px'
  },

  // Border Radius
  borderRadius: {
    sm: '6px',
    md: '12px',
    lg: '16px',
    xl: '20px',
    '2xl': '24px',
    full: '50px'
  },

  // Shadows
  shadows: {
    sm: '0 4px 6px rgba(0, 0, 0, 0.05)',
    md: '0 8px 25px rgba(0, 0, 0, 0.1)',
    lg: '0 20px 40px rgba(0, 0, 0, 0.08)',
    xl: '0 25px 50px rgba(0, 0, 0, 0.15)',
    glow: '0 0 0 4px rgba(102, 126, 234, 0.15)'
  },

  // Components
  components: {
    button: {
      primary: {
        background: 'linear-gradient(135deg, #667eea, #764ba2)',
        color: '#ffffff',
        padding: '12px 24px',
        borderRadius: '25px',
        border: 'none',
        fontWeight: '600',
        fontSize: '16px',
        cursor: 'pointer',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        boxShadow: '0 8px 25px rgba(102, 126, 234, 0.3)'
      },
      secondary: {
        background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.1))',
        color: '#667eea',
        padding: '12px 24px',
        borderRadius: '25px',
        border: '1px solid rgba(102, 126, 234, 0.3)',
        fontWeight: '600',
        fontSize: '16px',
        cursor: 'pointer',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        backdropFilter: 'blur(10px)'
      }
    },
    card: {
      background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(248, 250, 252, 0.9))',
      borderRadius: '20px',
      boxShadow: '0 25px 50px rgba(0, 0, 0, 0.15), 0 0 0 1px rgba(255, 255, 255, 0.1)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      backdropFilter: 'blur(20px)',
      padding: '32px'
    },
    input: {
      background: 'rgba(255, 255, 255, 0.8)',
      border: '2px solid rgba(102, 126, 234, 0.1)',
      borderRadius: '12px',
      padding: '16px 20px',
      fontSize: '16px',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      outline: 'none',
      backdropFilter: 'blur(10px)',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05)',
      boxSizing: 'border-box'
    }
  }
};

// Utility functions
export const getResponsiveValue = (mobile, tablet, desktop) => {
  const width = window.innerWidth;
  if (width < 768) return mobile;
  if (width < 1024) return tablet;
  return desktop;
};

export const createGradientText = (gradient = theme.colors.primary.gradient) => ({
  background: gradient,
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent'
});

export const createGlassMorphism = (opacity = 0.1) => ({
  background: `rgba(255, 255, 255, ${opacity})`,
  backdropFilter: 'blur(20px)',
  border: '1px solid rgba(255, 255, 255, 0.2)'
});