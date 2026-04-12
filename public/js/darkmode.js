// Dark mode toggle — persists via localStorage
(function () {
  const DARK_KEY = 'raahi-dark-mode';

  function applyDark(isDark) {
    document.body.classList.toggle('dark-mode', isDark);
    const btn = document.getElementById('darkModeToggle');
    if (btn) {
      btn.innerHTML = isDark
        ? '<i class="fa-solid fa-sun"></i>'
        : '<i class="fa-solid fa-moon"></i>';
      btn.title = isDark ? 'Switch to light mode' : 'Switch to dark mode';
    }
  }

  // Apply on load
  const saved = localStorage.getItem(DARK_KEY) === 'true';
  if (saved) document.body.classList.add('dark-mode');

  document.addEventListener('DOMContentLoaded', () => {
    applyDark(localStorage.getItem(DARK_KEY) === 'true');

    const btn = document.getElementById('darkModeToggle');
    if (btn) {
      btn.addEventListener('click', () => {
        const isDark = !document.body.classList.contains('dark-mode');
        localStorage.setItem(DARK_KEY, isDark);
        applyDark(isDark);
      });
    }

    // Auto-submit search form when category dropdown changes
    const categorySelect = document.querySelector('.raahi-search-select[name="category"]');
    if (categorySelect) {
      categorySelect.addEventListener('change', () => {
        const form = categorySelect.closest('form');
        if (form) form.submit();
      });
    }
  });
})();
