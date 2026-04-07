import { createTheme, alpha } from '@mui/material/styles';

const baseTypography = {
  fontFamily: '"DM Sans", "Segoe UI", sans-serif',
  h1: { fontFamily: '"Playfair Display", serif', fontWeight: 700 },
  h2: { fontFamily: '"Playfair Display", serif', fontWeight: 700 },
  h3: { fontFamily: '"Playfair Display", serif', fontWeight: 600 },
  h4: { fontFamily: '"DM Sans", sans-serif', fontWeight: 700 },
  h5: { fontFamily: '"DM Sans", sans-serif', fontWeight: 600 },
  h6: { fontFamily: '"DM Sans", sans-serif', fontWeight: 600 },
  button: { fontFamily: '"DM Sans", sans-serif', fontWeight: 600, letterSpacing: '0.04em' },
};

export const lightTheme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#1a1a2e', light: '#16213e', dark: '#0f0f1a', contrastText: '#ffffff' },
    secondary: { main: '#e94560', light: '#ff6b7a', dark: '#c0392b' },
    background: { default: '#f5f5f0', paper: '#ffffff' },
    text: { primary: '#1a1a2e', secondary: '#5a5a7a' },
    success: { main: '#2ecc71' },
    warning: { main: '#f39c12' },
    error: { main: '#e74c3c' },
    divider: 'rgba(26, 26, 46, 0.08)',
  },
  typography: baseTypography,
  shape: { borderRadius: 12 },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundImage: 'radial-gradient(circle at 20% 20%, rgba(233, 69, 96, 0.04) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(26, 26, 46, 0.04) 0%, transparent 50%)',
        }
      }
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: '0 2px 20px rgba(26, 26, 46, 0.08)',
          border: '1px solid rgba(26, 26, 46, 0.06)',
          transition: 'transform 0.2s ease, box-shadow 0.2s ease',
          '&:hover': { transform: 'translateY(-2px)', boxShadow: '0 8px 30px rgba(26, 26, 46, 0.14)' },
        }
      }
    },
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 8, textTransform: 'none', padding: '10px 24px' },
        containedPrimary: {
          background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
          '&:hover': { background: 'linear-gradient(135deg, #16213e 0%, #0f0f1a 100%)' }
        },
        containedSecondary: {
          background: 'linear-gradient(135deg, #e94560 0%, #c0392b 100%)',
          '&:hover': { background: 'linear-gradient(135deg, #ff6b7a 0%, #e94560 100%)' }
        }
      }
    },
    MuiChip: {
      styleOverrides: { root: { fontWeight: 600, borderRadius: 6 } }
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 10,
            '&:hover fieldset': { borderColor: '#e94560' },
            '&.Mui-focused fieldset': { borderColor: '#1a1a2e', borderWidth: 2 },
          }
        }
      }
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: 'linear-gradient(90deg, #1a1a2e 0%, #16213e 100%)',
          boxShadow: '0 2px 20px rgba(26, 26, 46, 0.15)',
        }
      }
    }
  }
});

export const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#e2e8f0', light: '#f8fafc', dark: '#94a3b8', contrastText: '#0f172a' },
    secondary: { main: '#38bdf8', light: '#7dd3fc', dark: '#0284c7' },
    background: { default: '#0a0a0f', paper: '#13131a' },
    text: { primary: '#e2e8f0', secondary: '#94a3b8' },
    success: { main: '#22c55e' },
    warning: { main: '#f59e0b' },
    error: { main: '#ef4444' },
    divider: 'rgba(226, 232, 240, 0.08)',
  },
  typography: baseTypography,
  shape: { borderRadius: 12 },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundImage: 'radial-gradient(circle at 15% 50%, rgba(56, 189, 248, 0.05) 0%, transparent 40%), radial-gradient(circle at 85% 30%, rgba(226, 232, 240, 0.04) 0%, transparent 40%)',
        }
      }
    },
    MuiCard: {
      styleOverrides: {
        root: {
          background: 'linear-gradient(145deg, #13131a 0%, #1a1a26 100%)',
          boxShadow: '0 4px 24px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)',
          border: '1px solid rgba(226, 232, 240, 0.06)',
          transition: 'transform 0.2s ease, box-shadow 0.2s ease',
          '&:hover': { transform: 'translateY(-2px)', boxShadow: '0 12px 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.07)' },
        }
      }
    },
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 8, textTransform: 'none', padding: '10px 24px' },
        containedPrimary: {
          background: 'linear-gradient(135deg, #e2e8f0 0%, #cbd5e1 100%)',
          color: '#0f172a',
          '&:hover': { background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)' }
        },
        containedSecondary: {
          background: 'linear-gradient(135deg, #38bdf8 0%, #0284c7 100%)',
          '&:hover': { background: 'linear-gradient(135deg, #7dd3fc 0%, #38bdf8 100%)' }
        }
      }
    },
    MuiChip: {
      styleOverrides: { root: { fontWeight: 600, borderRadius: 6 } }
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 10,
            background: 'rgba(255,255,255,0.03)',
            '&:hover fieldset': { borderColor: '#38bdf8' },
            '&.Mui-focused fieldset': { borderColor: '#38bdf8', borderWidth: 2 },
          }
        }
      }
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: 'linear-gradient(90deg, #0a0a0f 0%, #13131a 100%)',
          boxShadow: '0 1px 0 rgba(226, 232, 240, 0.07), 0 4px 20px rgba(0,0,0,0.4)',
          borderBottom: '1px solid rgba(226, 232, 240, 0.06)',
        }
      }
    },
    MuiPaper: {
      styleOverrides: {
        root: { backgroundImage: 'none' }
      }
    }
  }
});

export const colorfulTheme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#7c3aed', light: '#a855f7', dark: '#5b21b6', contrastText: '#ffffff' },
    secondary: { main: '#f59e0b', light: '#fbbf24', dark: '#d97706' },
    background: { default: '#faf5ff', paper: '#ffffff' },
    text: { primary: '#1e0a3c', secondary: '#6b46c1' },
    success: { main: '#10b981' },
    warning: { main: '#f59e0b' },
    error: { main: '#ef4444' },
    info: { main: '#06b6d4' },
    divider: 'rgba(124, 58, 237, 0.1)',
  },
  typography: baseTypography,
  shape: { borderRadius: 16 },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundImage: 'radial-gradient(circle at 10% 10%, rgba(124, 58, 237, 0.08) 0%, transparent 40%), radial-gradient(circle at 90% 90%, rgba(245, 158, 11, 0.07) 0%, transparent 40%), radial-gradient(circle at 50% 50%, rgba(16, 185, 129, 0.04) 0%, transparent 60%)',
        }
      }
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: '0 4px 24px rgba(124, 58, 237, 0.12)',
          border: '1px solid rgba(124, 58, 237, 0.1)',
          transition: 'transform 0.2s ease, box-shadow 0.2s ease',
          '&:hover': { transform: 'translateY(-3px)', boxShadow: '0 12px 40px rgba(124, 58, 237, 0.2)' },
        }
      }
    },
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 12, textTransform: 'none', padding: '10px 24px' },
        containedPrimary: {
          background: 'linear-gradient(135deg, #7c3aed 0%, #a855f7 100%)',
          '&:hover': { background: 'linear-gradient(135deg, #5b21b6 0%, #7c3aed 100%)' }
        },
        containedSecondary: {
          background: 'linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)',
          color: '#1e0a3c',
          '&:hover': { background: 'linear-gradient(135deg, #d97706 0%, #f59e0b 100%)' }
        }
      }
    },
    MuiChip: {
      styleOverrides: { root: { fontWeight: 600, borderRadius: 8 } }
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 12,
            '&:hover fieldset': { borderColor: '#a855f7' },
            '&.Mui-focused fieldset': { borderColor: '#7c3aed', borderWidth: 2 },
          }
        }
      }
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: 'linear-gradient(90deg, #7c3aed 0%, #a855f7 50%, #ec4899 100%)',
          boxShadow: '0 4px 24px rgba(124, 58, 237, 0.3)',
        }
      }
    }
  }
});

export const themes = {
  light: lightTheme,
  dark: darkTheme,
  colorful: colorfulTheme,
};
