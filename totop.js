/* Cricgoals back-to-top button: appears after scrolling, returns to the top. */
(function () {
  'use strict';
  if (window.__cricgoalsToTop) return;
  window.__cricgoalsToTop = true;

  var style = document.createElement('style');
  style.textContent = [
    '#cg-to-top{position:fixed;right:max(16px,env(safe-area-inset-right));bottom:max(16px,env(safe-area-inset-bottom));z-index:9999;',
    'width:44px;height:44px;padding:0;border:2px solid #D4AF37;border-radius:50%;background:#1A1405;color:#D4AF37;',
    'display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.35);',
    'opacity:0;visibility:hidden;transform:translateY(10px);pointer-events:none;',
    'transition:opacity .25s ease,transform .25s ease,visibility .25s;}',
    '#cg-to-top.cg-show{opacity:1;visibility:visible;transform:translateY(0);pointer-events:auto;}',
    '#cg-to-top:hover{background:#2A2008;}',
    '#cg-to-top:focus-visible{outline:3px solid #D4AF37;outline-offset:2px;}',
    '#cg-to-top svg{width:20px;height:20px;display:block;}',
    '@media (prefers-reduced-motion:reduce){#cg-to-top{transition:none;transform:none;}}'
  ].join('');
  document.head.appendChild(style);

  var btn = document.createElement('button');
  btn.id = 'cg-to-top';
  btn.type = 'button';
  btn.setAttribute('aria-label', 'Back to top');
  btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5"/><path d="M5 12l7-7 7 7"/></svg>';
  document.body.appendChild(btn);

  var ticking = false;
  function update() {
    ticking = false;
    btn.classList.toggle('cg-show', window.scrollY > 400);
  }
  window.addEventListener('scroll', function () {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  }, { passive: true });
  update();

  btn.addEventListener('click', function () {
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  });
})();
