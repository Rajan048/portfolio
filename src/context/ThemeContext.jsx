import { useEffect, useRef, useState } from 'react';
import { ThemeContext } from './themeContext.js';

const STORAGE_KEY = 'portfolio-theme';

const getInitialTheme = () => {
  if (typeof window === 'undefined') return 'dark';

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // localStorage can be unavailable in restricted browsing modes
  }

  if (window.matchMedia?.('(prefers-color-scheme: light)').matches) return 'light';
  return 'dark';
};

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(getInitialTheme);
  const isFirstRender = useRef(true);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);

    // Animate color changes only while switching themes, so Framer Motion
    // hover animations and normal CSS transitions are never affected.
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    root.classList.add('theme-switching');
    const timer = window.setTimeout(() => {
      root.classList.remove('theme-switching');
    }, 320);

    return () => window.clearTimeout(timer);
  }, [theme]);

  useEffect(() => {
    // Follow system preference live until the visitor makes an explicit choice.
    const mediaQuery = window.matchMedia?.('(prefers-color-scheme: light)');
    if (!mediaQuery) return;

    const handleSystemChange = (event) => {
      try {
        if (window.localStorage.getItem(STORAGE_KEY)) return;
      } catch {
        // ignore storage access errors
      }
      setThemeState(event.matches ? 'light' : 'dark');
    };

    mediaQuery.addEventListener?.('change', handleSystemChange);
    return () => mediaQuery.removeEventListener?.('change', handleSystemChange);
  }, []);

  const setTheme = (nextTheme) => {
    setThemeState(nextTheme);
    try {
      window.localStorage.setItem(STORAGE_KEY, nextTheme);
    } catch {
      // ignore storage access errors
    }
  };

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
