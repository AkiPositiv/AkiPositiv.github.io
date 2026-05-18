(function () {
  'use strict';

  var STORAGE_KEY = 'portfolio-theme';

  function isDark() {
    return document.documentElement.classList.contains('dark');
  }

  function updateIcon() {
    var btn = document.querySelector('.theme-toggle');
    if (!btn) return;
    btn.innerHTML = isDark()
      ? '<i class="fas fa-sun"></i>'
      : '<i class="fas fa-moon"></i>';
    btn.setAttribute('aria-label', isDark() ? 'Светлая тема' : 'Тёмная тема');
  }

  function applyTheme(dark) {
    if (dark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    updateIcon();
    try { localStorage.setItem(STORAGE_KEY, dark ? 'dark' : 'light'); } catch (e) {}
  }

  /* Wire the button */
  var btn = document.querySelector('.theme-toggle');
  if (btn) {
    btn.addEventListener('click', function () { applyTheme(!isDark()); });
  }

  /* Sync icon with current state (already applied via inline <head> script) */
  updateIcon();

}());
