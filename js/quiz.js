(function() {
  'use strict';

  // ============================================================================
  // Nav Scroll Effect (duplicated from main.js for quiz page)
  // ============================================================================
  const nav = document.querySelector('.nav');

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
  // Mobile Menu (duplicated from main.js for quiz page)
  // ============================================================================
  const hamburger = document.querySelector('.nav__hamburger');
  const navDrawer = document.querySelector('.nav__drawer');
  const navOverlay = document.querySelector('.nav__overlay');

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
  // Quiz Logic
  // ============================================================================
  const screenOrder = ['intro', 'q1', 'q2', 'q3', 'q4', 'q5', 'q6', 'q7', 'results'];
  const totalQuestions = 7;
  const answers = {};
  let totalScore = 0;

  const progressBar = document.getElementById('progress-bar');
  const startButton = document.getElementById('quiz-start');
  const allOptions = document.querySelectorAll('.quiz__option');

  // ============================================================================
  // Screen Management
  // ============================================================================
  function showScreen(screenName) {
    // Remove active class from all screens
    const allScreens = document.querySelectorAll('.quiz__screen');
    allScreens.forEach(screen => {
      screen.classList.remove('quiz__screen--active');
    });

    // Add active class to target screen
    const targetScreen = document.querySelector(`[data-screen="${screenName}"]`);
    if (targetScreen) {
      targetScreen.classList.add('quiz__screen--active');
    }

    // Update progress bar
    const screenIndex = screenOrder.indexOf(screenName);
    let progress = 0;

    if (screenName === 'intro') {
      progress = 0;
    } else if (screenName === 'results') {
      progress = 100;
    } else {
      // Questions are indices 1-7 in screenOrder
      const questionNumber = screenIndex; // q1 is at index 1, etc.
      progress = (questionNumber / totalQuestions) * 100;
    }

    progressBar.style.width = progress + '%';
  }

  // ============================================================================
  // Start Button
  // ============================================================================
  startButton.addEventListener('click', () => {
    showScreen('q1');
  });

  // ============================================================================
  // Option Clicks
  // ============================================================================
  allOptions.forEach(option => {
    option.addEventListener('click', function() {
      // Get parent screen and value
      const parentScreen = this.closest('.quiz__screen');
      const screenName = parentScreen.getAttribute('data-screen');
      const value = parseInt(this.getAttribute('data-value'));

      // Highlight selected option
      const siblings = parentScreen.querySelectorAll('.quiz__option');
      siblings.forEach(sibling => {
        sibling.classList.remove('quiz__option--selected');
      });
      this.classList.add('quiz__option--selected');

      // Save answer
      answers[screenName] = value;

      // Recalculate total score
      totalScore = 0;
      for (let key in answers) {
        totalScore += answers[key];
      }

      // Advance to next screen after delay
      setTimeout(() => {
        const currentIndex = screenOrder.indexOf(screenName);
        const nextScreenName = screenOrder[currentIndex + 1];

        if (nextScreenName === 'results') {
          showResults();
        }
        showScreen(nextScreenName);
      }, 400);
    });
  });

  // ============================================================================
  // Show Results
  // ============================================================================
  function showResults() {
    // Normalize score
    const maxPossible = 15 * 7; // 105
    const normalized = Math.round((totalScore / maxPossible) * 100);

    // Animate SVG circle
    const scoreCircle = document.getElementById('score-circle');
    const circumference = 327;
    const offset = circumference - (normalized / 100) * circumference;

    setTimeout(() => {
      scoreCircle.style.transition = 'stroke-dashoffset 1.5s ease';
      scoreCircle.style.strokeDashoffset = offset;
    }, 100);

    // Animate score number
    const scoreValue = document.getElementById('score-value');
    const duration = 1500;
    const startTime = performance.now();

    function updateScore(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease-out cubic
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(easedProgress * normalized);

      scoreValue.textContent = current;

      if (progress < 1) {
        requestAnimationFrame(updateScore);
      } else {
        scoreValue.textContent = normalized;
      }
    }

    requestAnimationFrame(updateScore);

    // Set title and description based on score
    const resultsTitle = document.getElementById('results-title');
    const resultsDesc = document.getElementById('results-desc');

    if (normalized >= 70) {
      resultsTitle.textContent = 'AI Ready';
      resultsDesc.textContent = 'Your business is primed for AI automation. You\'re already familiar with tools and ready to scale your efficiency even further.';
    } else if (normalized >= 40) {
      resultsTitle.textContent = 'Getting There';
      resultsDesc.textContent = 'You\'ve got a solid foundation, but there\'s untapped potential. With the right AI workflows, you could reclaim hours each week.';
    } else {
      resultsTitle.textContent = 'Untapped Potential';
      resultsDesc.textContent = 'There\'s a massive opportunity here. AI could transform how you work and free up significant time for what really matters.';
    }

    // Build recommendations
    const recommendationsContainer = document.getElementById('recommendations');
    const emailGate = document.getElementById('email-gate');
    const recs = [];

    if (answers.q1 >= 10) {
      recs.push(`<div class="quiz__rec glass-card"><strong>Automate your admin</strong>You're spending 5+ hours per week on admin. AI can handle scheduling, email drafts, data entry, and more—freeing up your time for higher-value work.</div>`);
    }

    if (answers.q2 <= 5) {
      recs.push(`<div class="quiz__rec glass-card"><strong>Streamline your marketing</strong>Marketing content doesn't have to take hours. AI can help you generate social posts, email campaigns, and blog drafts in minutes instead of hours.</div>`);
    }

    if (answers.q3 <= 5) {
      recs.push(`<div class="quiz__rec glass-card"><strong>Start with quick wins</strong>You haven't tried AI much yet—that's okay! We'll start you with simple, high-impact tools that take minutes to learn and save hours every week.</div>`);
    }

    if (answers.q5 >= 15) {
      recs.push(`<div class="quiz__rec glass-card"><strong>Target your biggest drain</strong>Your biggest time drain can be automated. Let's build a custom workflow that tackles the task stealing your time and energy.</div>`);
    }

    if (answers.q6 <= 5) {
      recs.push(`<div class="quiz__rec glass-card"><strong>Guided setup support</strong>You prefer someone to show you the ropes — and that's exactly what we do. We'll walk you through each tool step by step so you feel confident from day one.</div>`);
    }

    // Fallback — always ensure at least 2 recommendations
    if (recs.length < 2) {
      recs.push(`<div class="quiz__rec glass-card"><strong>Get a personalised plan</strong>Book a free call and we'll create a custom AI roadmap tailored to your business, your workflow, and your goals.</div>`);
    }
    if (recs.length < 2) {
      recs.push(`<div class="quiz__rec glass-card"><strong>Discover hidden time sinks</strong>Most business owners underestimate how much time repetitive tasks cost them. We'll map your workflows and find the quick wins hiding in plain sight.</div>`);
    }

    // Show first recommendation free, lock the rest behind email
    const freeHTML = recs[0];
    const lockedRecs = recs.slice(1);

    let lockedHTML = '';
    lockedRecs.forEach(function(rec) {
      lockedHTML += `<div class="quiz__rec-locked">${rec}<div class="quiz__rec-blur"></div></div>`;
    });

    recommendationsContainer.innerHTML = freeHTML + lockedHTML;

    // Show email gate if there are locked recommendations
    if (lockedRecs.length > 0) {
      emailGate.style.display = 'block';
    }

    // Handle email form submission
    const emailForm = document.getElementById('email-form');
    emailForm.addEventListener('submit', function(e) {
      e.preventDefault();
      var email = document.getElementById('email-input').value;
      if (!email) return;

      // Unlock all recommendations
      var locked = recommendationsContainer.querySelectorAll('.quiz__rec-locked');
      locked.forEach(function(el) {
        el.classList.add('quiz__rec-unlocked');
      });

      // Hide the email gate
      emailGate.style.display = 'none';
    });
  }

})();
