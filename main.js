document.addEventListener('DOMContentLoaded', function () {
  const toggle = document.querySelector('.menu-toggle');
  const menu = document.getElementById('primary-menu');

  if (!toggle || !menu) return;

  toggle.addEventListener('click', function () {
    const isOpen = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });
  
  // Bubble panel toggles
  const bubbles = document.querySelectorAll('.bubble');
  const panels = document.querySelectorAll('.bubble-panel');

  function closeAllPanels() {
    panels.forEach(p => {
      p.classList.remove('open');
      p.setAttribute('aria-hidden', 'true');
    });
  }

  bubbles.forEach((b, idx) => {
    b.addEventListener('click', () => {
      const panel = document.getElementById(['panel-one','panel-two','panel-three'][idx]);
      if (!panel) return;
      const isOpen = panel.classList.toggle('open');
      // close others
      panels.forEach(p => { if (p !== panel) { p.classList.remove('open'); p.setAttribute('aria-hidden', 'true'); }});
      panel.setAttribute('aria-hidden', String(!isOpen));
      if (isOpen) panel.focus();
    });
  });
});