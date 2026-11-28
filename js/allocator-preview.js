(() => {
  const preview = document.querySelector('.allocator-preview');
  if (!preview) return;
  const cells = [...preview.querySelectorAll('[data-cell]')];
  const operation = document.getElementById('allocator-operation');
  const pause = document.getElementById('allocator-pause');
  const next = document.getElementById('allocator-next');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const initial = ['0-0','0-1','0-3','0-4','0-7','0-9','0-10','0-12','1-0','1-1','1-3','1-5','2-0','2-3','2-4'];
  const steps = [
    { label: 'Ready · blocks grouped by size' },
    { label: 'malloc(8) · take a free 8-byte chunk', cell: '0-2', allocated: true },
    { label: 'malloc(16) · take a free 16-byte chunk', cell: '1-4', allocated: true },
    { label: 'malloc(24) · take a free 24-byte chunk', cell: '2-1', allocated: true },
    { label: 'free(a) · return the 8-byte chunk', cell: '0-2', allocated: false },
    { label: 'malloc(8) · reuse the returned chunk', cell: '0-2', allocated: true },
    { label: 'free(b) · return the 16-byte chunk', cell: '1-4', allocated: false }
  ];
  let index = 0;
  let paused = motion.matches;
  let visible = true;
  let timer;
  function render() {
    const allocated = new Set(initial);
    for (const step of steps.slice(1, index + 1)) {
      if (step.allocated) allocated.add(step.cell);
      else allocated.delete(step.cell);
    }
    cells.forEach(cell => {
      const key = cell.dataset.cell;
      cell.classList.toggle('is-allocated', allocated.has(key));
      cell.classList.toggle('is-active', steps[index].cell === key);
    });
    operation.textContent = steps[index].label;
  }
  function advance() { index = (index + 1) % steps.length; render(); }
  function schedule() {
    clearInterval(timer);
    if (!paused && visible && !document.hidden) timer = setInterval(advance, 2000);
  }
  function updatePause() {
    pause.textContent = paused ? 'Play' : 'Pause';
    pause.setAttribute('aria-label', paused ? 'Play allocation animation' : 'Pause allocation animation');
    schedule();
  }
  pause.hidden = false;
  next.hidden = false;
  pause.addEventListener('click', () => { paused = !paused; updatePause(); });
  next.addEventListener('click', () => {
    paused = true;
    operation.setAttribute('aria-live', 'polite');
    advance();
    updatePause();
  });
  pause.addEventListener('click', () => operation.setAttribute('aria-live', paused ? 'polite' : 'off'));
  motion.addEventListener('change', event => { if (event.matches) { paused = true; updatePause(); } });
  document.addEventListener('visibilitychange', schedule);
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => { visible = entries[0].isIntersecting; schedule(); });
    observer.observe(preview);
  }
  render();
  updatePause();
})();

// Article examples stay fully readable without animation or JavaScript.
document.querySelectorAll('[data-memory-example]').forEach(example => {
  const replay = example.querySelector('[data-memory-replay]');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  replay.hidden = false;
  replay.addEventListener('click', () => {
    example.classList.remove('is-replaying');
    void example.offsetWidth;
    example.classList.add('is-replaying');
  });
  example.addEventListener('animationend', event => {
    if (event.target.classList.contains('memory-result')) example.classList.remove('is-replaying');
  });
});
