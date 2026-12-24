import {useEffect, useState} from 'react';

const THEME_KEY = 'hira-theme';

export function useTheme() {
  const [dark, setDark] = useState(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved) return saved === 'dark';
    } catch {
      /* storage blocked */
    }
    return true;
  });

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#0a0a0b' : '#fafaf9');
    try {
      localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light');
    } catch {
      /* not persisted */
    }
  }, [dark]);

  return [dark, () => setDark((d) => !d)] as const;
}

export function useScrollReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            io.unobserve(entry.target);
          }
        });
      },
      {threshold: 0.01, rootMargin: '0px 0px 80px 0px'},
    );

    const observe = () =>
      document.querySelectorAll('.reveal:not(.visible)').forEach((el) => io.observe(el));

    const timer = setTimeout(observe, 100);

    const mo = new MutationObserver(observe);
    mo.observe(document.body, {childList: true, subtree: true});

    return () => {
      clearTimeout(timer);
      io.disconnect();
      mo.disconnect();
    };
  }, []);
}
