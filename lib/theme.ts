'use client'

import { createTheme, type PaletteMode } from '@mui/material/styles'

export function buildTheme(mode: PaletteMode) {
  return createTheme({
    palette: {
      mode,
      primary: {
        main: mode === 'dark' ? '#2979FF' : '#1557CC',
        light: '#75A7FF',
        dark: '#0046CB',
      },
      secondary: {
        main: '#00E5FF',
      },
      background: {
        default: mode === 'dark' ? '#0A0A0F' : '#F5F7FF',
        paper: mode === 'dark' ? '#12121A' : '#FFFFFF',
      },
      text: {
        primary: mode === 'dark' ? '#F0F0F0' : '#0A0A0F',
        secondary: mode === 'dark' ? '#9E9E9E' : '#555577',
      },
    },
    typography: {
      fontFamily: 'var(--font-inter), "Roboto", sans-serif',
      h1: { fontWeight: 800, fontSize: '3.5rem', letterSpacing: '-0.03em' },
      h2: { fontWeight: 700, fontSize: '2.5rem', letterSpacing: '-0.02em' },
      h3: { fontWeight: 600, letterSpacing: '-0.01em' },
    },
    shape: {
      borderRadius: 24,
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: 'none',
            fontWeight: 600,
            borderRadius: 50,
          },
          containedPrimary: {
            backgroundColor: mode === 'dark' ? '#1F6BEB' : '#1557CC',
          },
          containedError: {
            backgroundColor: '#D32F2F',
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
            borderRadius: 24,
            border: '1px solid rgba(41, 121, 255, 0.15)',
          },
        },
      },
      MuiDialogActions: {
        styleOverrides: {
          root: {
            '& .MuiButton-textPrimary': {
              color: mode === 'dark' ? '#75A7FF' : '#1557CC',
            },
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            borderRadius: 50,
          },
          colorError: {
            backgroundColor: '#D32F2F',
          },
          colorWarning: {
            backgroundColor: mode === 'dark' ? '#FFA726' : '#B45309',
          },
        },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            borderRadius: 50,
            '&.MuiInputBase-multiline': {
              borderRadius: 24,
            },
          },
        },
      },
      MuiAccordion: {
        styleOverrides: {
          root: {
            borderRadius: '24px !important',
          },
        },
      },
    },
  })
}
