import { createTheme } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface TypeBackground {
    elevation: string;
  }
}

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#FF3737' },
    background: {
      default: '#ffffff',
      paper: '#f5f5f5',
      elevation: '#eeeeee',
    },
    text: {
      primary: '#1a1a1a',
      secondary: '#555555',
      disabled: '#999999',
    },
    divider: '#e0e0e0',
  },
  typography: {
    fontFamily: "'Lato', sans-serif",
    h1: {
      fontFamily: "'Lato', sans-serif",
      fontWeight: 900,
      fontSize: 'clamp(2.5rem, 6vw, 4rem)',
      letterSpacing: '0.2em',
      color: '#FF3737',
      lineHeight: 1,
    },
  },
});

export default theme;
