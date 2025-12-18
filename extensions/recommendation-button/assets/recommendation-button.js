document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-app-block-recommendation]').forEach((root) => {
    const dialog = root.querySelector('.app-block-recommendation__modal');
    const openBtn = root.querySelector('[data-app-recommendation-trigger]');
    const closeBtn = root.querySelector('[data-app-recommendation-close]');

    if (!dialog || !openBtn) return;

    const open = () => {
      if (typeof dialog.showModal === 'function') {
        dialog.showModal();
      } else {
        dialog.setAttribute('open', 'open');
      }
    };

    const close = () => {
      if (typeof dialog.close === 'function') {
        dialog.close();
      } else {
        dialog.removeAttribute('open');
      }
    };

    openBtn.addEventListener('click', open);
    if (closeBtn) closeBtn.addEventListener('click', close);

    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) {
        close();
      }
    });

    dialog.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        close();
      }
    });
  });
});