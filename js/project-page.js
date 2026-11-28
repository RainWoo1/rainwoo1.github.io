/* Articles and navigation remain readable without JavaScript. */
(() => {
  const dialog = document.querySelector('.image-dialog');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  let trigger;
  document.querySelectorAll('.project-cover img,.project-content img').forEach(img => {
    if (img.closest('a,button')) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-label', 'Enlarge image: ' + img.alt);
    button.style.cssText = 'display:block;width:100%;border:0;padding:0;background:transparent;cursor:zoom-in';
    img.replaceWith(button);
    button.append(img);
    button.addEventListener('click', () => {
      trigger = button;
      dialog.querySelector('img').src = img.src;
      dialog.querySelector('img').alt = img.alt;
      dialog.showModal();
    });
  });
  dialog.querySelector('button').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => trigger?.focus());
})();
