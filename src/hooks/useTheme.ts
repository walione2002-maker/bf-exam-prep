import { createContext, useContext } from 'react';

export type Theme = 'dark' | 'light';
export type FontScale = 'compact' | 'default' | 'large';

export interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
  fontScale: FontScale;
  cycleFontScale: () => void;
  setFontScale: (scale: FontScale) => void;
}

export const ThemeContext = createContext<ThemeContextValue>({
  theme: 'light',
  toggleTheme: () => {},
  fontScale: 'default',
  cycleFontScale: () => {},
  setFontScale: () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}
