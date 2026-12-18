import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { fetchRemoteUserData, queueRemoteSave } from '../utils/ipSync';
import { ThemeContext, type FontScale, type Theme } from './useTheme';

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
      if (saved === 'compact' || saved === 'default' || saved === 'large') {
        return saved;
      }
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
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#11141B' : '#F7F5F0');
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
        if (
          !localStorage.getItem(STORAGE_KEY) &&
          (pref.theme === 'dark' || pref.theme === 'light')
        ) {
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

  const setFontScale = useCallback((scale: FontScale) => {
    setFontScaleState(scale);
    queueRemoteSave({ preferences: { fontScale: scale } });
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: Theme = prev === 'dark' ? 'light' : 'dark';
      queueRemoteSave({ preferences: { theme: next } });
      return next;
    });
  }, []);

  const cycleFontScale = useCallback(() => {
    setFontScaleState((prev) => {
      const next: FontScale =
        prev === 'default' ? 'large' : prev === 'large' ? 'compact' : 'default';
      queueRemoteSave({ preferences: { fontScale: next } });
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({ theme, toggleTheme, fontScale, cycleFontScale, setFontScale }),
    [theme, toggleTheme, fontScale, cycleFontScale, setFontScale]
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}
