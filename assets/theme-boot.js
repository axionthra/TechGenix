(() => {
  try {
    const t = localStorage.getItem('axion-theme-v2');
    if (t === 'dark' || t === 'light') {
      document.documentElement.setAttribute('data-theme', t);
    }
  } catch {}
})();
