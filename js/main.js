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

window.toggleNavMenu = function(event) {
  if (event) {
    if (typeof event.stopPropagation === 'function') {
      event.stopPropagation();
    }
  }
  const menu = document.getElementById('nav-dropdown-menu');
  const btn = document.getElementById('nav-menu-btn');
  if (!menu) return;

  const isHidden = menu.classList.contains('hidden');
  if (isHidden) {
    menu.classList.remove('hidden');
    if (btn) btn.setAttribute('aria-expanded', 'true');
  } else {
    menu.classList.add('hidden');
    if (btn) btn.setAttribute('aria-expanded', 'false');
  }
};

window.closeNavMenu = function() {
  const menu = document.getElementById('nav-dropdown-menu');
  const btn = document.getElementById('nav-menu-btn');
  if (!menu) return;
  menu.classList.add('hidden');
  if (btn) btn.setAttribute('aria-expanded', 'false');
};

// Attach listener directly on DOMContentLoaded to guarantee it binds
document.addEventListener('DOMContentLoaded', () => {
  console.log('Portfolio loaded: Md Nasif Quaderi Mahim');
  const saved = localStorage.getItem('theme');
  if (saved === 'light') applyLight();
  else applyDark();
  document.documentElement.classList.remove('light-mode-pending');

  // Bind 3-dots button click explicitly
  const navBtn = document.getElementById('nav-menu-btn');
  if (navBtn) {
    navBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleNavMenu(e);
    });
  }

  // Close nav menu when clicking any menu item
  const navItems = document.querySelectorAll('.nav-item');
  navItems.forEach((item) => {
    item.addEventListener('click', () => {
      closeNavMenu();
    });
  });

  // Close dropdown on outside click
  document.addEventListener('click', (e) => {
    const wrapper = document.getElementById('nav-dropdown-wrapper');
    if (wrapper && !wrapper.contains(e.target)) {
      closeNavMenu();
    }
  });

  // Close dropdown on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeNavMenu();
    }
  });
});
