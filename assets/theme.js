(() => {
  const root = document.documentElement;
  const system = matchMedia('(prefers-color-scheme: dark)');
  const key = 'techgenix-theme';
  let mode = 'system';
  function apply(value) {
    mode = value === 'dark' || value === 'light' ? value : 'system';
    root.dataset.theme = mode === 'system' ? (system.matches ? 'dark' : 'light') : mode;
    const picker = document.getElementById('appearance');
    const meta = document.querySelector('meta[name=theme-color]');
    if (meta) meta.content = root.dataset.theme === 'dark' ? '#122944' : '#ffffff';
    if (picker) {
      picker.checked = root.dataset.theme === 'dark';
      picker.title = picker.checked ? 'Switch to light mode' : 'Switch to dark mode';
    }
  }
  function restore() {
    try { apply(localStorage.getItem(key)); } catch { apply(mode); }
  }
  restore();
  system.addEventListener('change', () => apply(mode));
  window.addEventListener('storage', e => { if (!e.key || e.key === key) restore(); });
  window.addEventListener('pageshow', e => { if (e.persisted) restore(); });
  document.addEventListener('DOMContentLoaded', () => {
    const picker = document.getElementById('appearance');
    apply(mode);
    picker.addEventListener('change', () => {
      apply(picker.checked ? 'dark' : 'light');
      try {
        localStorage.setItem(key, mode);
      } catch { /* The choice still works on this page without storage. */ }
    });
  });
})();
