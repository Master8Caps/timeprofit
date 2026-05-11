(function() {
  'use strict';

  // Nav Scroll Effect
  var nav = document.querySelector('.nav');

  function handleNavScroll() {
    if (window.scrollY > 50) {
      nav.classList.add('nav--scrolled');
    } else {
      nav.classList.remove('nav--scrolled');
    }
  }

  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();

  // Mobile Menu
  var hamburger = document.querySelector('.nav__hamburger');
  var navDrawer = document.querySelector('.nav__drawer');
  var navOverlay = document.querySelector('.nav__overlay');

  if (!hamburger || !navDrawer || !navOverlay) return;

  function openMobileMenu() {
    hamburger.classList.add('active');
    navDrawer.classList.add('open');
    navOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileMenu() {
    hamburger.classList.remove('active');
    navDrawer.classList.remove('open');
    navOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', function() {
    if (hamburger.classList.contains('active')) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  });

  navOverlay.addEventListener('click', closeMobileMenu);

  var drawerLinks = navDrawer.querySelectorAll('.nav__link, .nav__cta');
  drawerLinks.forEach(function(link) {
    link.addEventListener('click', closeMobileMenu);
  });
})();
