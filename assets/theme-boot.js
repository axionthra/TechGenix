(() => {
  try {
    const t = localStorage.getItem('axion-theme-v3');
    document.documentElement.setAttribute('data-theme', t === 'light' ? 'light' : 'dark');
  } catch {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
})();
