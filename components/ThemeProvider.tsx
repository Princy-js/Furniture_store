 'use client';

import React, { createContext, useEffect, useState } from 'react';

interface ThemeContextType {
  isDark: boolean;
  colorTheme: string; // 'default' | 'red' | 'blue'
  toggleDarkMode: () => void;
  setColorTheme: (theme: string) => void;
}

export const ThemeContext = createContext<ThemeContextType>({
  isDark: false,
  colorTheme: 'default',
  toggleDarkMode: () => {},
  setColorTheme: () => {},
});

export default function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [isDark, setIsDark] = useState(false);
  const [colorTheme, setColorThemeState] = useState('default');

  // --- Load saved preferences ---
  useEffect(() => {
    const storedDark = localStorage.getItem('theme-dark');
    const storedColor = localStorage.getItem('theme-color');

    if (storedDark === 'true') {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }

    if (storedColor) {
      setColorThemeState(storedColor);
      document.documentElement.classList.add(`theme-${storedColor}`);
    }
  }, []);

  // --- Update dark mode ---
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme-dark', 'true');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme-dark', 'false');
    }
  }, [isDark]);

  // --- Update color theme ---
  useEffect(() => {
    // remove old themes before applying a new one
    document.documentElement.classList.remove('theme-red', 'theme-blue');
    if (colorTheme !== 'default') {
      document.documentElement.classList.add(`theme-${colorTheme}`);
    }
    localStorage.setItem('theme-color', colorTheme);
  }, [colorTheme]);

  const toggleDarkMode = () => setIsDark(prev => !prev);
  const setColorTheme = (theme: string) => setColorThemeState(theme);

  return (
    <ThemeContext.Provider value={{ isDark, colorTheme, toggleDarkMode, setColorTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
