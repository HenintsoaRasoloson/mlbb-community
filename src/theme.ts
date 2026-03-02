import { createTheme, responsiveFontSizes } from '@mui/material/styles';

const baseTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#8B5CF6',
      light: '#C4B5FD',
      dark: '#6D28D9',
    },
    secondary: {
      main: '#C9A34E',
      light: '#E7CF95',
      dark: '#A07D2F',
    },
    background: {
      default: '#06070D',
      paper: '#10131E',
    },
    text: {
      primary: '#F8FAFF',
      secondary: '#C6CDD9',
    },
  },
  typography: {
    fontFamily: 'Inter, "Segoe UI", Arial, sans-serif',
    h1: {
      fontWeight: 800,
      letterSpacing: '-0.03em',
      fontSize: 'clamp(2rem, 6vw, 3.75rem)',
      lineHeight: 1.06,
    },
    h2: {
      fontWeight: 700,
      fontSize: 'clamp(1.65rem, 4.8vw, 2.75rem)',
    },
    h3: {
      fontWeight: 700,
      fontSize: 'clamp(1.4rem, 4.2vw, 2.2rem)',
    },
    h4: {
      fontSize: 'clamp(1.2rem, 3.8vw, 1.8rem)',
    },
    body1: {
      fontSize: 'clamp(0.96rem, 2.5vw, 1.04rem)',
      lineHeight: 1.72,
    },
    body2: {
      fontSize: 'clamp(0.86rem, 2.3vw, 0.95rem)',
      lineHeight: 1.6,
    },
    button: {
      textTransform: 'none',
      fontWeight: 700,
    },
  },
  shape: {
    borderRadius: 14,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        '*': {
          WebkitTapHighlightColor: 'transparent',
        },
        'img, video': {
          maxWidth: '100%',
          height: 'auto',
        },
        '@media (prefers-reduced-motion: reduce)': {
          '*, *::before, *::after': {
            animationDuration: '0.01ms !important',
            animationIterationCount: '1 !important',
            transitionDuration: '0.01ms !important',
            scrollBehavior: 'auto !important',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          border: '1px solid rgba(201, 163, 78, 0.24)',
          backgroundImage: 'linear-gradient(180deg, rgba(139, 92, 246, 0.12) 0%, rgba(16, 19, 30, 0.96) 100%)',
          backdropFilter: 'blur(8px)',
          boxShadow: '0 18px 40px rgba(0, 0, 0, 0.35)',
          transition: 'transform 180ms ease, box-shadow 180ms ease, border-color 180ms ease',
          overflow: 'hidden',
          '@media (hover: hover)': {
            '&:hover': {
              transform: 'translateY(-4px)',
              borderColor: 'rgba(231, 207, 149, 0.4)',
              boxShadow: '0 24px 46px rgba(0, 0, 0, 0.45)',
            },
          },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 999,
          minHeight: 40,
          paddingInline: 16,
          transition: 'transform 150ms ease, box-shadow 150ms ease, background-color 150ms ease, border-color 150ms ease',
          '@media (hover: hover)': {
            '&:hover': {
              transform: 'translateY(-1px)',
            },
          },
          '&:active': {
            transform: 'translateY(0)',
          },
        },
      },
    },
    MuiContainer: {
      styleOverrides: {
        root: {
          paddingLeft: '16px',
          paddingRight: '16px',
          '@media (min-width: 900px)': {
            paddingLeft: '24px',
            paddingRight: '24px',
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          transition: 'transform 150ms ease, background-color 150ms ease, border-color 150ms ease',
          '@media (hover: hover)': {
            '&:hover': {
              transform: 'translateY(-1px)',
            },
          },
        },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          transition: 'background-color 140ms ease, transform 140ms ease',
          '@media (hover: hover)': {
            '&:hover': {
              transform: 'translateX(2px)',
            },
          },
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          transition: 'transform 150ms ease, background-color 150ms ease',
          '@media (hover: hover)': {
            '&:hover': {
              transform: 'scale(1.04)',
            },
          },
        },
      },
    },
  },
});

export const appTheme = responsiveFontSizes(baseTheme);
