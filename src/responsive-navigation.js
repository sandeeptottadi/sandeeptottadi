/* Small DOM enhancements for the existing React navigation and media. */
(function () {
  'use strict';
  function menu() { return document.querySelector('.App-header .menubars'); }
  function sidebar() { return document.getElementById('sidebar-container'); }
  function isOpen() { return Boolean(sidebar() && sidebar().classList.contains('sidebar-open')); }
  function syncMenu() {
    const button = menu();
    if (!button) return;
    button.setAttribute('role', 'button');
    button.setAttribute('tabindex', '0');
    button.setAttribute('aria-controls', 'sidebar-container');
    button.setAttribute('aria-expanded', String(isOpen()));
    button.setAttribute('aria-label', isOpen() ? 'Close navigation' : 'Open navigation');
  }
  function enhance() {
    if (!menu()) return false;
    syncMenu();
    document.querySelectorAll('.sidebar-container a[href^="#"]').forEach(function (a) {
      a.setAttribute('aria-label', a.textContent.trim());
    });
    document.querySelectorAll('.carousel-control-prev').forEach(function (a) {
      a.setAttribute('aria-label', 'Previous project');
    });
    document.querySelectorAll('.carousel-control-next').forEach(function (a) {
      a.setAttribute('aria-label', 'Next project');
    });
    document.querySelectorAll('.project-image video').forEach(function (video) {
      video.playsInline = true;
      video.setAttribute('playsinline', '');
    });
    return true;
  }
  function initialize() {
    if (!enhance()) {
      const root = document.getElementById('root');
      if (root) {
        const observer = new MutationObserver(function () {
          if (enhance()) observer.disconnect();
        });
        observer.observe(root, { childList: true, subtree: true });
      }
    }
  }
  document.addEventListener('click', function (event) {
    if (!(event.target instanceof Element)) return;
    const button = menu();
    if (!button) return;
    if (event.target.closest('.sidebar-container a[href^="#"]') && isOpen()) {
      button.click();
    }
    if (event.target.closest('.menubars, #sidebar-overlay, .sidebar-container a')) {
      syncMenu();
    }
  });
  document.addEventListener('keydown', function (event) {
    const button = menu();
    if (!button) return;
    if (event.key === 'Escape' && isOpen()) {
      event.preventDefault();
      button.click();
      button.focus();
    } else if (event.target === button && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      button.click();
    }
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initialize, { once: true });
  else initialize();
})();
