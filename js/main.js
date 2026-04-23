(function() {
  'use strict';

  // ============================================================================
  // 1. Nav Scroll Effect
  // ============================================================================
  const nav = document.getElementById('nav');

  function handleNavScroll() {
    if (window.scrollY > 50) {
      nav.classList.add('nav--scrolled');
    } else {
      nav.classList.remove('nav--scrolled');
    }
  }

  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll(); // Call once on load

  // ============================================================================
  // 2. Mobile Menu
  // ============================================================================
  const hamburger = document.getElementById('hamburger');
  const navDrawer = document.getElementById('nav-drawer');
  const navOverlay = document.getElementById('nav-overlay');

  function openMobileMenu() {
    hamburger.classList.add('active');
    navDrawer.classList.add('open');
    navOverlay.style.display = 'block';
    requestAnimationFrame(() => {
      navOverlay.classList.add('visible');
    });
    document.body.style.overflow = 'hidden';
  }

  function closeMobileMenu() {
    hamburger.classList.remove('active');
    navDrawer.classList.remove('open');
    navOverlay.classList.remove('visible');
    setTimeout(() => {
      navOverlay.style.display = 'none';
    }, 300); // Match CSS transition duration
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', () => {
    if (hamburger.classList.contains('active')) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  });

  navOverlay.addEventListener('click', closeMobileMenu);

  // Close menu when clicking nav links or CTA buttons inside drawer
  const drawerLinks = navDrawer.querySelectorAll('.nav__link, .nav__cta');
  drawerLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  // ============================================================================
  // 3. FAQ Accordion
  // ============================================================================
  const faqItems = document.querySelectorAll('.faq__item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq__question');
    const answer = item.querySelector('.faq__answer');

    question.addEventListener('click', () => {
      const wasActive = item.classList.contains('active');

      // Close all items
      faqItems.forEach(otherItem => {
        otherItem.classList.remove('active');
        const otherAnswer = otherItem.querySelector('.faq__answer');
        otherAnswer.style.maxHeight = null;
      });

      // If clicked item wasn't already active, open it
      if (!wasActive) {
        item.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  // ============================================================================
  // 4. Animated Number Counters
  // ============================================================================
  const statsSection = document.getElementById('stats');
  const counters = document.querySelectorAll('.stats__number');

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        counters.forEach(counter => {
          const target = parseInt(counter.getAttribute('data-target'));
          const suffix = counter.getAttribute('data-suffix');
          const duration = 2000; // 2000ms
          const startTime = performance.now();

          function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Ease-out cubic: 1 - Math.pow(1 - progress, 3)
            const easedProgress = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(easedProgress * target);

            counter.textContent = current + suffix;

            if (progress < 1) {
              requestAnimationFrame(updateCounter);
            } else {
              counter.textContent = target + suffix; // Ensure final value is exact
            }
          }

          requestAnimationFrame(updateCounter);
        });

        statsObserver.disconnect(); // Only trigger once
      }
    });
  }, { threshold: 0.3 });

  if (statsSection) {
    statsObserver.observe(statsSection);
  }

  // ============================================================================
  // 5. Calendly Lazy Load
  // ============================================================================
  const calendlyEmbed = document.getElementById('calendly-embed');
  const calendlyUrl = 'YOUR_CALENDLY_URL'; // Placeholder - replace with actual Calendly URL

  const calendlyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Only load if URL is not the placeholder
        if (calendlyUrl !== 'YOUR_CALENDLY_URL') {
          calendlyEmbed.innerHTML = `
            <iframe
              src="${calendlyUrl}"
              width="100%"
              height="600"
              frameborder="0"
              style="border-radius: 16px; background: var(--surface);"
              title="Book a free call with TimeProfit">
            </iframe>
          `;
        }
        calendlyObserver.disconnect(); // Only trigger once
      }
    });
  }, { threshold: 0.1 });

  if (calendlyEmbed) {
    calendlyObserver.observe(calendlyEmbed);
  }

})();
