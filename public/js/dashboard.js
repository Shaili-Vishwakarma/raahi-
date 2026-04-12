// Dashboard tab interactions
document.addEventListener('DOMContentLoaded', () => {
  const tabs = document.querySelectorAll('.raahi-dash-tab');
  const sections = document.querySelectorAll('.raahi-dash-section');

  if (!tabs.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;

      // Update active tab
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      // Show target section
      sections.forEach(s => {
        s.style.display = s.dataset.section === target ? 'block' : 'none';
      });
    });
  });

  // Activate first tab by default
  if (tabs[0]) tabs[0].click();
});
