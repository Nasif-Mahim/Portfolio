// Portfolio interactions and utilities

function toggleTheme() {
  if (document.body.classList.contains('light-mode')) {
    applyDark();
    localStorage.setItem('theme', 'dark');
  } else {
    applyLight();
    localStorage.setItem('theme', 'light');
  }
}

function applyDark() {
  document.body.classList.remove('light-mode');
  const moon = document.getElementById('icon-moon');
  const sun  = document.getElementById('icon-sun');
  if (moon) moon.style.display = '';
  if (sun)  sun.style.display  = 'none';
  const btn = document.getElementById('theme-toggle');
  if (btn) {
    btn.style.backgroundColor = '';
    btn.style.borderColor = '';
    btn.style.color = '';
  }
}

function applyLight() {
  document.body.classList.add('light-mode');
  const moon = document.getElementById('icon-moon');
  const sun  = document.getElementById('icon-sun');
  if (moon) moon.style.display = 'none';
  if (sun)  sun.style.display  = '';
  const btn = document.getElementById('theme-toggle');
  if (btn) {
    btn.style.backgroundColor = '#f1f5f9';
    btn.style.borderColor = '#cbd5e1';
    btn.style.color = '#0f172a';
  }
}

// Apply saved theme immediately (before DOM ready to avoid flash)
(function() {
  const saved = localStorage.getItem('theme');
  if (saved === 'light') {
    document.documentElement.classList.add('light-mode-pending');
  }
})();

document.addEventListener('DOMContentLoaded', () => {
  console.log('Portfolio loaded: Md Nasif Quaderi Mahim');
  const saved = localStorage.getItem('theme');
  if (saved === 'light') applyLight();
  else applyDark();
  document.documentElement.classList.remove('light-mode-pending');
});
