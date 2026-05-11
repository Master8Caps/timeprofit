(function() {
  'use strict';

  // ============================================================================
  // 1. Nav Scroll Effect
  // ============================================================================
  var nav = document.getElementById('nav');

  function handleNavScroll() {
    if (window.scrollY > 50) {
      nav.classList.add('nav--scrolled');
    } else {
      nav.classList.remove('nav--scrolled');
    }
  }

  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();

  // ============================================================================
  // 2. Mobile Menu
  // ============================================================================
  var hamburger = document.getElementById('hamburger');
  var navDrawer = document.getElementById('nav-drawer');
  var navOverlay = document.getElementById('nav-overlay');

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

  // ============================================================================
  // 3. FAQ Accordion
  // ============================================================================
  var faqItems = document.querySelectorAll('.faq__item');

  faqItems.forEach(function(item) {
    var question = item.querySelector('.faq__question');
    var answer = item.querySelector('.faq__answer');

    question.addEventListener('click', function() {
      var wasActive = item.classList.contains('active');

      faqItems.forEach(function(otherItem) {
        otherItem.classList.remove('active');
        otherItem.querySelector('.faq__answer').style.maxHeight = null;
      });

      if (!wasActive) {
        item.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  // ============================================================================
  // 4. Animated Number Counters
  // ============================================================================
  var statsSection = document.getElementById('stats');
  var counters = document.querySelectorAll('.stats__number');

  var statsObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        counters.forEach(function(counter) {
          var target = parseInt(counter.getAttribute('data-target'));
          var suffix = counter.getAttribute('data-suffix');
          var duration = 2000;
          var startTime = performance.now();

          function updateCounter(currentTime) {
            var elapsed = currentTime - startTime;
            var progress = Math.min(elapsed / duration, 1);
            var easedProgress = 1 - Math.pow(1 - progress, 3);
            var current = Math.floor(easedProgress * target);

            counter.textContent = current + suffix;

            if (progress < 1) {
              requestAnimationFrame(updateCounter);
            } else {
              counter.textContent = target + suffix;
            }
          }

          requestAnimationFrame(updateCounter);
        });

        statsObserver.disconnect();
      }
    });
  }, { threshold: 0.3 });

  if (statsSection) {
    statsObserver.observe(statsSection);
  }

  // ============================================================================
  // 5. CTA Email Gate — collect email then reveal phone number
  // ============================================================================
  var ctaGate = document.getElementById('cta-email-gate');
  var ctaPhone = document.getElementById('cta-phone');
  var ctaForm = document.getElementById('cta-email-form');

  if (ctaGate && ctaPhone && ctaForm) {
    // If user already submitted, show phone immediately
    if (localStorage.getItem('tp_cta_email')) {
      ctaGate.style.display = 'none';
      ctaPhone.style.display = 'block';
    }

    ctaForm.addEventListener('submit', function(e) {
      e.preventDefault();
      var email = document.getElementById('cta-email-input').value;
      if (!email) return;

      // Send email to Make webhook
      fetch('https://hook.eu2.make.com/98o7pnnz5xm8nicmj5waacka1l8q2zhy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email, source: 'cta' })
      });

      // Remember so returning visitors skip the gate
      localStorage.setItem('tp_cta_email', email);

      // Reveal phone number
      ctaGate.style.display = 'none';
      ctaPhone.style.display = 'block';
    });
  }

})();
