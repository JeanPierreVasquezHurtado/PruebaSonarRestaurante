// src/theme.js
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#2C3E50', // Nuestro azul profundo
    },
    secondary: {
      main: '#E67E22', // Nuestro naranja cálido
    },
    background: {
      default: '#F4F6F8', // Nuestro fondo gris claro
      paper: '#FFFFFF',    // El fondo de los elementos "elevados"
    },
    text: {
      primary: '#34495E',
      secondary: '#7F8C8D',
    },
  },
  typography: {
    fontFamily: 'Roboto, sans-serif',
    h1: {
      fontSize: '2.5rem',
      fontWeight: 700,
    },
    h2: {
      fontSize: '2rem',
      fontWeight: 600,
    },
  },
  components: {
    // Personalizaciones globales para componentes
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          textTransform: 'none', // Botones sin mayúsculas
          fontWeight: 600,
        },
      },
    },
    MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 12,
            boxShadow: '0px 4px 20px rgba(0,0,0,0.05)', // Sombra más sutil
          },
        },
    },
  },
});

export default theme;