// Read the links from the desktop section, which loads before the mobile markup.
// Rebuild the entire list so partial mobile markup cannot leave a blank link.
function buildMobileNavigation(header, menu) {
  // Live Server can insert reload scripts inside the header's inline SVGs.
  // Copy only presentation markup, leaving the original header untouched.
  const sourceHeader = header.cloneNode(true);
  sourceHeader.querySelectorAll('script, style').forEach(node => node.remove());
  const links = sourceHeader.querySelector('.scan-nav-links');
  const appointment = sourceHeader.querySelector('.scan-cta-btn');
  const phone = sourceHeader.querySelector('.scan-phone-link');
  if (!links || !appointment || !phone) return;

  const items = document.createDocumentFragment();
  let portal;
  for (const item of links.children) {
    if (item.matches('a')) {
      const link = item.cloneNode(true);
      link.className = 'mobile-nav-link';
      items.append(link);
      continue;
    }
    const label = item.querySelector('a');
    const group = item.querySelector('.scan-dropdown-content');
    if (!label || !group) continue;
    const section = document.createElement('div');
    section.className = 'mobile-nav-section';
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'mobile-nav-toggle';
    button.append(...label.cloneNode(true).childNodes);
    const submenu = group.cloneNode(true);
    submenu.className = 'mobile-nav-submenu';
    submenu.id = 'mobile-' + label.textContent.trim().toLowerCase().replace(/\s+/g, '-');
    button.dataset.target = submenu.id;
    if (submenu.id === 'mobile-portal') portal = submenu.querySelector('a');
    section.append(button, submenu);
    items.append(section);
  }
  const actions = document.createElement('div');
  actions.className = 'mobile-nav-footer';
  function addAction(source, type, icon, text) {
    const link = source.cloneNode(false);
    link.className = 'mobile-' + type + '-btn';
    const symbol = document.createElement('i');
    symbol.className = 'fas fa-' + icon;
    symbol.setAttribute('aria-hidden', 'true');
    link.append(symbol, ' ' + text);
    actions.append(link);
  }
  addAction(appointment, 'appointment', 'calendar-check', 'Request Appointment');
  // Derive the label from the dial target, never the SVG's text content.
  const dial = phone.getAttribute('href').replace(/^tel:/i, '');
  const number = dial.replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '');
  const displayNumber = number.replace(/^(\d{3})(\d{3})(\d{4})$/, '($1) $2-$3');
  addAction(phone, 'call', 'phone', 'Call ' + displayNumber);
  if (portal) addAction(portal, 'portal', 'user-circle', portal.textContent.trim());
  items.append(actions);
  menu.textContent = '';
  menu.append(items);
}

// ================================================
// NEW YORK IMAGING SPECIALISTS
// Navigation & Mobile Menu Functionality
// js/header-scroll.js
// ================================================

// Setup mobile menu functionality
// Called by components.js after header is loaded
window.setupMobileMenu = function() {
  console.log('setupMobileMenu called');
  
  const hamburger = document.getElementById('hamburger');
  const header = document.querySelector('.scan-header');
  if (!hamburger || !header) return;
  let mobileNav = document.getElementById('mobile-nav');
  if (!mobileNav) {
    mobileNav = document.createElement('nav');
    mobileNav.id = mobileNav.className = 'mobile-nav';
    header.after(mobileNav);
  }
  buildMobileNavigation(header, mobileNav);
  const body = document.body;

  // Helper function to close the menu
  function closeMenu() {
    hamburger.classList.remove('active');
    mobileNav.classList.remove('open');
    body.classList.remove('mobile-menu-open');
  }

  // Toggle menu on hamburger click
  hamburger.addEventListener('click', function(e) {
    e.stopPropagation();
    console.log('Hamburger clicked');
    hamburger.classList.toggle('active');
    mobileNav.classList.toggle('open');
    body.classList.toggle('mobile-menu-open');
    if (mobileNav.classList.contains('open')) {
      groups.forEach(button => expandGroup(button, false));
      mobileNav.scrollTop = 0;
    }
  });

  // Close menu when clicking outside
  document.addEventListener('click', function(e) {
    if (!hamburger.contains(e.target) && !mobileNav.contains(e.target)) {
      closeMenu();
    }
  });

  // Close menu on escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      closeMenu();
    }
  });

  // Close menu when clicking a link (not a toggle button)
  mobileNav.querySelectorAll('a').forEach(function(link) {
    link.addEventListener('click', function() {
      setTimeout(closeMenu, 100);
    });
  });

  // Keep both headings visible on entry, even on short screens.
  const groups = mobileNav.querySelectorAll('.mobile-nav-toggle');
  function expandGroup(button, expanded) {
    const submenu = document.getElementById(button.dataset.target);
    button.setAttribute('aria-controls', submenu.id);
    button.setAttribute('aria-expanded', String(expanded));
    button.classList.toggle('active', expanded);
    submenu.classList.toggle('open', expanded);
  }

  groups.forEach(button => {
    expandGroup(button, false);
    button.addEventListener('click', () => {
      const opening = button.getAttribute('aria-expanded') !== 'true';
      groups.forEach(other => expandGroup(other, opening && other === button));
      if (!opening) return;

      // Reveal the last link while keeping the heading in view.
      const section = button.parentElement.getBoundingClientRect();
      const panel = mobileNav.getBoundingClientRect();
      const overflow = section.bottom - panel.bottom + 8;
      if (overflow > 0) {
        mobileNav.scrollTop += Math.min(overflow, section.top - panel.top);
      }
    });
  });
};

// ================================================
// SCROLL-AWARE HEADER
// Moves at half speed of scroll
// ================================================

(function() {
  // Wait for header to be loaded
  function initScrollHeader() {
    const header = document.querySelector('.scan-header');
    if (!header) {
      // Header not loaded yet, try again
      setTimeout(initScrollHeader, 100);
      return;
    }

    let lastScrollY = window.scrollY;
    let headerOffset = 0;
    const headerHeight = header.offsetHeight;

    window.addEventListener('scroll', function() {
  const currentScrollY = window.scrollY;
  const scrollDelta = currentScrollY - lastScrollY;

  // Force header fully visible at top of page
  if (currentScrollY <= 0) {
    headerOffset = 0;
  } else {
    // Move at 3/4 speed
    headerOffset = headerOffset - (scrollDelta * 0.75);
    // Clamp the offset between -headerHeight and 0
    headerOffset = Math.min(0, Math.max(-headerHeight, headerOffset));
  }

  // Apply the transform
  header.style.transform = `translateY(${headerOffset}px)`;

  lastScrollY = currentScrollY;
}, { passive: true });

    console.log('✓ Scroll-aware header initialized');
  }

  // Start checking for header
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initScrollHeader);
  } else {
    initScrollHeader();
  }
})();

console.log('header-scroll.js loaded, setupMobileMenu is:', typeof window.setupMobileMenu);