import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { fetchRemoteUserData, queueRemoteSave } from '../utils/ipSync';

type Theme = 'dark' | 'light';
export type FontScale = 'compact' | 'default' | 'large';

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
  fontScale: FontScale;
  cycleFontScale: () => void;
  setFontScale: (scale: FontScale) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: 'light',
  toggleTheme: () => {},
  fontScale: 'default',
  cycleFontScale: () => {},
  setFontScale: () => {},
});

const STORAGE_KEY = 'bf_theme_v1';
const FONT_SCALE_KEY = 'bf_font_scale_v1';

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // ignore storage errors
    }
    return 'light';
  });

  const [fontScale, setFontScaleState] = useState<FontScale>(() => {
    try {
      const saved = localStorage.getItem(FONT_SCALE_KEY);
      if (saved === 'compact' || saved === 'default' || saved === 'large') return saved;
    } catch {
      // ignore storage errors
    }
    return 'default';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    if (fontScale === 'default') {
      root.removeAttribute('data-font-scale');
    } else {
      root.setAttribute('data-font-scale', fontScale);
    }
    try {
      localStorage.setItem(FONT_SCALE_KEY, fontScale);
    } catch {
      // ignore storage errors
    }
  }, [fontScale]);

  useEffect(() => {
    let active = true;
    void fetchRemoteUserData().then((res) => {
      if (!active || !res.found || !res.state?.preferences) return;
      const pref = res.state.preferences;
      try {
        if (!localStorage.getItem(STORAGE_KEY) && (pref.theme === 'dark' || pref.theme === 'light')) {
          setTheme(pref.theme);
        }
        if (
          !localStorage.getItem(FONT_SCALE_KEY) &&
          (pref.fontScale === 'compact' ||
            pref.fontScale === 'default' ||
            pref.fontScale === 'large')
        ) {
          setFontScaleState(pref.fontScale);
        }
      } catch {
        // ignore
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const setFontScale = (scale: FontScale) => {
    setFontScaleState(scale);
    queueRemoteSave({ preferences: { fontScale: scale } });
  };

  const toggleTheme = () =>
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      queueRemoteSave({ preferences: { theme: next } });
      return next;
    });

  const cycleFontScale = () =>
    setFontScaleState((prev) => {
      const next: FontScale =
        prev === 'default' ? 'large' : prev === 'large' ? 'compact' : 'default';
      queueRemoteSave({ preferences: { fontScale: next } });
      return next;
    });

  return (
    <ThemeContext.Provider
      value={{ theme, toggleTheme, fontScale, cycleFontScale, setFontScale }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
