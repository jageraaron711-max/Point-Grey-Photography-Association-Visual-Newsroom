(function () {
  try {
    var saved = localStorage.getItem('pg_visual_newsroom_theme_v1');
    var mode = saved === 'light' || saved === 'dark' || saved === 'system' ? saved : 'system';
    var prefersDark =
      window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    var isDark = mode === 'dark' || (mode === 'system' && prefersDark);
    document.documentElement.classList.toggle('dark', isDark);
  } catch (e) {}
})();
