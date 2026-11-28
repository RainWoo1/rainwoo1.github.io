(() => {
  const root = document.documentElement;
  const toggle = document.getElementById('theme-toggle');
  const system = matchMedia('(prefers-color-scheme: dark)');
  const current = () => root.dataset.theme || (system.matches ? 'dark' : 'light');
  function update() {
    const theme = current();
    toggle.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);
    toggle.title = toggle.getAttribute('aria-label');
    document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#171717' : '#f4f4f4';
  }
  toggle.addEventListener('click', () => {
    const theme = current() === 'dark' ? 'light' : 'dark';
    root.dataset.theme = theme;
    try { localStorage.setItem('portfolio-theme', theme); } catch {}
    update();
  });
  window.addEventListener('storage', event => {
    if (event.key !== 'portfolio-theme') return;
    if (event.newValue === 'dark' || event.newValue === 'light') root.dataset.theme = event.newValue;
    else delete root.dataset.theme;
    update();
  });
  system.addEventListener('change', update);
  update();
})();
