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
  const navBtn = document.getElementById('nav-menu-btn');
  if (btn) {
    btn.style.backgroundColor = '';
    btn.style.borderColor = '';
    btn.style.color = '';
  }
  if (navBtn) {
    navBtn.style.backgroundColor = '';
    navBtn.style.borderColor = '';
    navBtn.style.color = '';
  }
}

function applyLight() {
  document.body.classList.add('light-mode');
  const moon = document.getElementById('icon-moon');
  const sun  = document.getElementById('icon-sun');
  if (moon) moon.style.display = 'none';
  if (sun)  sun.style.display  = '';
  const btn = document.getElementById('theme-toggle');
  const navBtn = document.getElementById('nav-menu-btn');
  if (btn) {
    btn.style.backgroundColor = '#f1f5f9';
    btn.style.borderColor = '#cbd5e1';
    btn.style.color = '#0f172a';
  }
  if (navBtn) {
    navBtn.style.backgroundColor = '#f1f5f9';
    navBtn.style.borderColor = '#cbd5e1';
    navBtn.style.color = '#0f172a';
  }
}

// ============================================================
// 3-DOTS NAVIGATION MENU INTERACTION
// ============================================================

function toggleNavMenu() {
  const menu = document.getElementById('nav-dropdown-menu');
  const btn = document.getElementById('nav-menu-btn');
  if (!menu) return;

  const isClosed = menu.classList.contains('hidden');
  if (isClosed) {
    menu.classList.remove('hidden');
    if (btn) btn.setAttribute('aria-expanded', 'true');
  } else {
    menu.classList.add('hidden');
    if (btn) btn.setAttribute('aria-expanded', 'false');
  }
}

function closeNavMenu() {
  const menu = document.getElementById('nav-dropdown-menu');
  const btn = document.getElementById('nav-menu-btn');
  if (!menu) return;
  menu.classList.add('hidden');
  if (btn) btn.setAttribute('aria-expanded', 'false');
}

// Global click delegation for maximum reliability
document.addEventListener('click', (e) => {
  const menu = document.getElementById('nav-dropdown-menu');
  const navBtn = document.getElementById('nav-menu-btn');
  if (!menu || !navBtn) return;

  // Check if click was on or inside the 3-dots button
  if (navBtn === e.target || navBtn.contains(e.target)) {
    toggleNavMenu();
    return;
  }

  // Check if click was on a nav link inside the dropdown
  if (e.target.closest && e.target.closest('.nav-item')) {
    closeNavMenu();
    return;
  }

  // If click was outside both the button and the dropdown, close it
  if (!menu.contains(e.target)) {
    closeNavMenu();
  }
});

// Close dropdown on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeNavMenu();
  }
});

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
