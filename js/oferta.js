(() => {
  const root = document.documentElement;
  const button = document.querySelector('[data-theme-toggle]');

  if (!button) return;

  const systemTheme = matchMedia('(prefers-color-scheme: light)');

  try {
    const savedTheme = localStorage.getItem('navichno-theme');
    if (savedTheme) root.dataset.theme = savedTheme;
  } catch {}

  button.addEventListener('click', () => {
    const currentTheme = root.dataset.theme || (systemTheme.matches ? 'light' : 'dark');
    const nextTheme = currentTheme === 'light' ? 'dark' : 'light';

    root.dataset.theme = nextTheme;

    try {
      localStorage.setItem('navichno-theme', nextTheme);
    } catch {}
  });
})();