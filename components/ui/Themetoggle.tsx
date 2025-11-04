'use client';

import { useContext } from 'react';
import { ThemeContext } from '@/components/ThemeProvider';

export default function ThemeSwitcher() {
  const { isDark, colorTheme, toggleDarkMode, setColorTheme } = useContext(ThemeContext);

  return (
    <div className="flex items-center gap-3">
      {/* Dark Mode Toggle */}
      <button
        onClick={toggleDarkMode}
        className="px-3 py-1 rounded bg-gray-200 dark:bg-gray-800"
      >
        {isDark ? '☀️' : '🌙'}
      </button>

      {/* Color Theme Buttons */}
      <button
        onClick={() => setColorTheme('default')}
        className={`px-3 py-1 rounded ${colorTheme === 'default' ? 'bg-gray-400' : 'bg-gray-200'}`}
      >
        D
      </button>

      <button
        onClick={() => setColorTheme('red')}
        className={`px-3 py-1 rounded ${colorTheme === 'red' ? 'bg-red-500 text-white' : 'bg-gray-200'}`}
      >
        R
      </button>

      <button
        onClick={() => setColorTheme('blue')}
        className={`px-3 py-1 rounded ${colorTheme === 'blue' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
      >
        B
      </button>
    </div>
  );
}


