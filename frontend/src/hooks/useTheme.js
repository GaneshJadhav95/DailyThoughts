import { useCallback, useEffect, useState } from 'react';
import { THEME_KEY } from '../config/constants.js';

const read = () => document.documentElement.dataset.theme || 'light';

// Shared theme state: the navbar toggle and the toggle on the home page stay in sync.
export default function useTheme() {
  const [theme, setTheme] = useState(read);

  useEffect(() => {
    const sync = () => setTheme(read());
    window.addEventListener('dt-theme', sync);
    return () => window.removeEventListener('dt-theme', sync);
  }, []);

  const toggle = useCallback(() => {
    const next = read() === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    localStorage.setItem(THEME_KEY, next);
    window.dispatchEvent(new Event('dt-theme'));
  }, []);

  return { theme, toggle };
}
