import { useEffect, useState } from 'react';

type Theme = 'light' | 'dark';

// index.html sets data-theme before React loads (saved choice, else the system setting),
// so the page never flashes the wrong colours. This button just flips it and remembers.
function current(): Theme {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(current);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('theme', theme);
  }, [theme]);

  const next = theme === 'dark' ? 'light' : 'dark';
  return (
    <button className="theme" onClick={() => setTheme(next)} aria-label={`Switch to ${next} mode`}>
      <span className="theme__icon" aria-hidden />
      <span className="theme__text">{theme === 'dark' ? 'Light mode' : 'Dark mode'}</span>
    </button>
  );
}
