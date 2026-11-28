(() => {
  const pages = [...document.querySelectorAll('[data-page]')];
  const aliases = { home: 'overview', work: 'projects', top: 'overview' };
  function showPage(value) {
    const name = aliases[value] || value;
    const selected = pages.some(page => page.dataset.page === name) ? name : 'overview';
    pages.forEach(page => { page.hidden = page.dataset.page !== selected; });
    document.querySelectorAll('[data-note]').forEach(link => {
      if (link.dataset.note === selected) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    document.getElementById('note-scroll').scrollTop = 0;
    const title = selected[0].toUpperCase() + selected.slice(1);
    document.title = selected === 'overview' ? 'Jimin Woo — ML Systems & Robotics' : `${title} — Jimin Woo`;
  }
  const readHash = () => showPage(location.hash.slice(1).toLowerCase() || 'overview');
  window.addEventListener('hashchange', readHash);
  document.querySelectorAll('[data-note], .window-title').forEach(link => {
    link.addEventListener('click', () => showPage(link.hash.slice(1)));
  });
  readHash();
})();
