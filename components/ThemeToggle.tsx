"use client";
import React, { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';

export default function ThemeToggle() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') return 'light';
    return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    console.log('[ThemeToggle] theme=', theme, 'htmlHasDark=', document.documentElement.classList.contains('dark'));
  }, [theme]);

  return (
    <button
      aria-label="Toggle color theme"
      onClick={() => {
        setTheme((t) => (t === 'dark' ? 'light' : 'dark'));
        console.log('[ThemeToggle] clicked');
      }}
      className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-white/5"
    >
      {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  );
}
