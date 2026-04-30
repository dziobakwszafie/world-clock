import '@testing-library/jest-dom';
import React from 'react';
import { render, type RenderOptions } from '@testing-library/react';
import { ThemeProvider } from '@mui/material/styles';
import theme from '../theme';
import { TimeFormatProvider } from '../context/TimeFormatContext';

function Wrapper({ children }: { children: React.ReactNode }) {
  return React.createElement(ThemeProvider, { theme }, React.createElement(TimeFormatProvider, null, children));
}

export function renderWithTheme(ui: React.ReactElement, options?: Omit<RenderOptions, 'wrapper'>) {
  return render(ui, { wrapper: Wrapper, ...options });
}
