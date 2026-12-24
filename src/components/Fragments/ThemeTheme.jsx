import { useState, useEffect } from 'react';
import { Sun, Moon } from 'lucide-react';

const Theme = () => {
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) return savedTheme === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  return (
    <button
      onClick={() => setDarkMode(!darkMode)}
      className="p-2 rounded-lg text-blue-600 hover:text-blue-800 dark:text-blue-800 dark:hover:text-blue-600 transition-all cursor-pointer">
      {darkMode ? <Sun size={25} /> : <Moon size={25} />}
    </button>
  );
};

export default Theme;
