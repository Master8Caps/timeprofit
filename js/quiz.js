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
  handleNavScroll();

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
  // Quiz Configuration
  // ============================================================================
  var screenOrder = ['intro', 'q1', 'q2', 'q3', 'q4', 'q5', 'q6', 'q7', 'q8', 'q9', 'results'];
  var totalQuestions = 9;
  var SCORE_QUESTIONS = ['q2', 'q3', 'q4', 'q5', 'q7'];
  var answers = {};

  var progressBar = document.getElementById('progress-bar');
  var startButton = document.getElementById('quiz-start');
  var allOptions = document.querySelectorAll('.quiz__option');

  // ============================================================================
  // Display Name Lookups
  // ============================================================================
  var INDUSTRY_NAMES = {
    agency: 'agency / marketing',
    trades: 'trades / construction',
    coaching: 'coaching / consulting',
    accounting: 'accounting / finance',
    property: 'property',
    healthcare: 'healthcare / clinic',
    ecommerce: 'e-commerce / retail',
    other: 'business'
  };

  var TEAM_PHRASES = {
    solo: 'as a solo operator',
    small: 'with a small team of 2\u20135',
    medium: 'with a growing team of 6\u201320',
    large: 'with a team of 21\u201350'
  };

  var FRUSTRATION_PHRASES = {
    repetition: 'wasting time repeating the same tasks every day',
    leads: 'losing track of leads and missing follow-up opportunities',
    content: 'spending too long on content creation',
    data: 'struggling with data scattered across multiple tools'
  };

  // ============================================================================
  // Industry-Specific Tool & Quick-Win Data
  // ============================================================================
  var TOOLS = {
    admin: {
      agency: { tools: ['ClickUp', 'Zapier', 'ChatGPT'], quickWin: 'Create a ChatGPT prompt that drafts your weekly client status updates \u2014 30 seconds instead of 20 minutes' },
      trades: { tools: ['Jobber', 'ChatGPT'], quickWin: 'Set up a ChatGPT custom GPT with your standard quote format \u2014 generate quotes in 30 seconds instead of 15 minutes' },
      coaching: { tools: ['Calendly', 'Notion', 'ChatGPT'], quickWin: 'Set up Calendly with automated confirmation and reminder emails \u2014 eliminate scheduling back-and-forth today' },
      accounting: { tools: ['Xero', 'Dext', 'ChatGPT'], quickWin: 'Set up Dext to auto-capture receipts from your email \u2014 stop manual data entry from today' },
      property: { tools: ['Arthur Online', 'ChatGPT'], quickWin: 'Create ChatGPT templates for tenant communication \u2014 respond to common queries in seconds' },
      healthcare: { tools: ['Cliniko', 'ChatGPT'], quickWin: 'Set up automated appointment reminders \u2014 reduce no-shows and manual chasing immediately' },
      ecommerce: { tools: ['Shopify Flow', 'Zapier', 'ChatGPT'], quickWin: 'Set up a Shopify Flow to auto-tag orders by value \u2014 instant customer segmentation without manual work' },
      other: { tools: ['Notion', 'Zapier', 'ChatGPT'], quickWin: 'Create a ChatGPT assistant for your most repetitive task \u2014 draft responses, summaries, or documents in seconds' }
    },
    communication: {
      agency: { tools: ['HubSpot CRM', 'ChatGPT'], quickWin: 'Create 5 email templates in ChatGPT for your most common client conversations \u2014 copy, personalise, send' },
      trades: { tools: ['WhatsApp Business', 'ChatGPT'], quickWin: 'Set up WhatsApp Business quick replies for your top 5 customer questions \u2014 respond in one tap' },
      coaching: { tools: ['Dubsado', 'ChatGPT'], quickWin: 'Write an automated welcome sequence in ChatGPT \u2014 onboard new clients without lifting a finger' },
      accounting: { tools: ['Karbon', 'ChatGPT'], quickWin: 'Set up email templates for document requests \u2014 stop rewriting the same chase emails' },
      property: { tools: ['Arthur Online', 'ChatGPT'], quickWin: 'Create template responses for common tenant queries \u2014 maintenance, viewings, references' },
      healthcare: { tools: ['Cliniko', 'ChatGPT'], quickWin: 'Set up automated follow-up messages \u2014 patients stay informed without your manual effort' },
      ecommerce: { tools: ['Gorgias', 'ChatGPT'], quickWin: 'Create macro responses for your top 10 customer queries \u2014 shipping, returns, sizing \u2014 answer in seconds' },
      other: { tools: ['HubSpot CRM', 'ChatGPT'], quickWin: 'Draft 5 follow-up email templates in ChatGPT \u2014 personalise the opening line, send in under a minute' }
    },
    marketing: {
      agency: { tools: ['Jasper', 'Canva', 'Buffer'], quickWin: 'Use ChatGPT to batch-create a week of social posts in 15 minutes \u2014 schedule them in Buffer and you\'re done' },
      trades: { tools: ['Canva', 'ChatGPT', 'Meta Business Suite'], quickWin: 'Ask ChatGPT to write 5 before/after project posts \u2014 pair with phone photos in Canva for instant social content' },
      coaching: { tools: ['ConvertKit', 'ChatGPT', 'Canva'], quickWin: 'Use ChatGPT to outline your next 4 email newsletters \u2014 write them in batch, schedule in ConvertKit' },
      accounting: { tools: ['LinkedIn', 'ChatGPT', 'Mailchimp'], quickWin: 'Ask ChatGPT to write 4 LinkedIn posts about upcoming tax deadlines \u2014 position yourself as the expert' },
      property: { tools: ['Canva', 'ChatGPT', 'Rightmove'], quickWin: 'Use ChatGPT to write compelling property descriptions \u2014 test on your next listing and compare results' },
      healthcare: { tools: ['Mailchimp', 'ChatGPT', 'Canva'], quickWin: 'Use ChatGPT to create a patient newsletter template \u2014 health tips, clinic updates, seasonal advice in minutes' },
      ecommerce: { tools: ['Klaviyo', 'ChatGPT', 'Canva'], quickWin: 'Use ChatGPT to write your abandoned cart email sequence \u2014 recover lost sales on autopilot' },
      other: { tools: ['ChatGPT', 'Canva', 'Buffer'], quickWin: 'Ask ChatGPT to create a content calendar for the next month \u2014 then batch-create posts in one sitting' }
    },
    invoicing: {
      agency: { tools: ['Xero', 'Stripe', 'Zapier'], quickWin: 'Set up a Xero recurring invoice template for retainer clients \u2014 never manually create the same invoice twice' },
      trades: { tools: ['Xero', 'Jobber'], quickWin: 'Connect Jobber to Xero so completed jobs auto-generate invoices \u2014 no more end-of-week invoice marathons' },
      coaching: { tools: ['Stripe', 'Wave'], quickWin: 'Set up Stripe payment links for your packages \u2014 clients pay instantly, no invoicing needed' },
      accounting: { tools: ['Xero', 'GoProposal'], quickWin: 'Set up GoProposal for standardised engagement letters \u2014 proposals auto-convert to recurring invoices' },
      property: { tools: ['Arthur Online', 'Xero'], quickWin: 'Connect your property management system to Xero \u2014 rent invoices generate automatically each month' },
      healthcare: { tools: ['Cliniko', 'Xero'], quickWin: 'Link Cliniko to Xero so patient invoices auto-generate after appointments \u2014 zero manual billing' },
      ecommerce: { tools: ['Shopify', 'Xero', 'Zapier'], quickWin: 'Connect Shopify and Xero via Zapier \u2014 every sale auto-records, reconciliation takes minutes not hours' },
      other: { tools: ['Xero', 'Stripe', 'Zapier'], quickWin: 'Set up Xero recurring invoices for regular clients \u2014 automatic reminders chase payment for you' }
    },
    leads: {
      agency: { tools: ['HubSpot', 'Calendly', 'ChatGPT'], quickWin: 'Add a Calendly link to your email signature and website \u2014 let prospects book directly instead of email tennis' },
      trades: { tools: ['ServiceM8', 'Google Business', 'ChatGPT'], quickWin: 'Set up an enquiry auto-response with your availability \u2014 never lose a lead to slow replies again' },
      coaching: { tools: ['Calendly', 'ConvertKit', 'ChatGPT'], quickWin: 'Create a free resource with ChatGPT, gate it with ConvertKit \u2014 build your email list on autopilot' },
      accounting: { tools: ['HubSpot', 'Calendly'], quickWin: 'Set up a "Free Tax Health Check" Calendly page \u2014 give prospects an easy way to start the conversation' },
      property: { tools: ['HubSpot', 'ChatGPT'], quickWin: 'Set up auto-response emails for property enquiries \u2014 prospects get instant details while you focus on viewings' },
      healthcare: { tools: ['Cliniko', 'Google Business'], quickWin: 'Enable online booking through Google Business \u2014 patients book directly from search results' },
      ecommerce: { tools: ['Klaviyo', 'ChatGPT'], quickWin: 'Set up a welcome email sequence in Klaviyo \u2014 turn first-time visitors into repeat customers automatically' },
      other: { tools: ['HubSpot', 'Calendly', 'ChatGPT'], quickWin: 'Add a Calendly booking link to your email signature \u2014 remove friction from every prospect interaction' }
    },
    data: {
      agency: { tools: ['Notion', 'Zapier', 'Google Looker Studio'], quickWin: 'Create a Notion dashboard that pulls key metrics via Zapier \u2014 one view instead of ten browser tabs' },
      trades: { tools: ['Jobber', 'Google Sheets', 'Zapier'], quickWin: 'Set up a Zapier automation that logs completed jobs to a Google Sheet \u2014 instant reporting without manual entry' },
      coaching: { tools: ['Notion', 'Zapier'], quickWin: 'Build a Notion client tracker that auto-updates when sessions are booked \u2014 everything in one place' },
      accounting: { tools: ['Xero', 'Dext', 'Power BI'], quickWin: 'Set up Xero dashboard reports for key client metrics \u2014 pull insights in seconds instead of spreadsheets' },
      property: { tools: ['Arthur Online', 'Google Sheets', 'Zapier'], quickWin: 'Sync property data to a master Google Sheet via Zapier \u2014 one source of truth for your portfolio' },
      healthcare: { tools: ['Cliniko', 'Google Sheets', 'Zapier'], quickWin: 'Auto-export appointment data to Google Sheets \u2014 build simple reports without touching your clinical system' },
      ecommerce: { tools: ['Shopify', 'Google Analytics', 'Notion'], quickWin: 'Set up a Notion dashboard tracking key Shopify metrics \u2014 revenue, top products, return rates at a glance' },
      other: { tools: ['Notion', 'Zapier', 'Google Sheets'], quickWin: 'Pick your 3 most-used tools and connect them with Zapier \u2014 data flows automatically instead of copy-paste' }
    }
  };

  // ============================================================================
  // Admin Problem Context by Industry
  // ============================================================================
  var ADMIN_CONTEXT = {
    agency: 'For an agency, this usually means project updates, time tracking, and client reporting eating into billable hours.',
    trades: 'As a trades business, this is likely quoting, scheduling, and job tracking taking you away from paid work.',
    coaching: 'For a coaching business, this means session scheduling, client notes, and follow-ups stealing time from actual coaching.',
    accounting: 'In accounting, this is typically client onboarding, document chasing, and compliance paperwork.',
    property: 'In property, this means tenant communication, maintenance coordination, and regulatory paperwork.',
    healthcare: 'In healthcare, this means patient admin, appointment management, and records eating into patient care time.',
    ecommerce: 'In e-commerce, this is usually order management, inventory tracking, and customer service queries.',
    other: 'This typically includes scheduling, email management, data entry, and document creation.'
  };

  var ADMIN_HOURS_TEXT = {
    '10plus': 'over 10 hours per week on admin \u2014 that\'s more than a full working day lost',
    '5to10': '5\u201310 hours per week on admin \u2014 that\'s nearly a full day every week',
    '2to5': '2\u20135 hours per week on admin \u2014 that adds up to a full working day each month',
    'under2': 'under 2 hours on admin \u2014 you\'re already efficient, but there\'s still room to optimise'
  };

  // ============================================================================
  // Hours Saved Per Category
  // ============================================================================
  function getTimeSaved(category) {
    switch (category) {
      case 'admin':
        if (!answers.q2) return 1;
        switch (answers.q2.key) {
          case '10plus': return 4;
          case '5to10': return 3;
          case '2to5': return 1.5;
          default: return 0.5;
        }
      case 'communication':
        if (!answers.q3) return 1;
        switch (answers.q3.key) {
          case 'manual': return 2.5;
          case 'templates': return 2;
          case 'crm': return 1.5;
          default: return 0.5;
        }
      case 'marketing':
        if (!answers.q4) return 1;
        switch (answers.q4.key) {
          case 'manual': return 3;
          case 'outsource': return 1.5;
          case 'none': return 1;
          default: return 0.5;
        }
      case 'invoicing':
        if (!answers.q5) return 1;
        switch (answers.q5.key) {
          case 'paper': return 3;
          case 'spreadsheets': return 2;
          case 'software': return 1.5;
          default: return 0.5;
        }
      case 'leads': return 2;
      case 'data': return 2;
      default: return 1;
    }
  }

  // ============================================================================
  // Recommendation Generator
  // ============================================================================
  function generateRecommendations() {
    var industry = (answers.q1 && answers.q1.key) || 'other';
    var candidates = [];

    // --- Admin Workflow ---
    if (answers.q2 && answers.q2.key !== 'under2') {
      var adminTime = getTimeSaved('admin');
      var adminTools = TOOLS.admin[industry];
      var hoursText = ADMIN_HOURS_TEXT[answers.q2.key];
      var context = ADMIN_CONTEXT[industry];
      candidates.push({
        title: 'Automate Your Admin Workflow',
        problem: 'You\'re spending ' + hoursText + '. ' + context,
        tools: adminTools.tools,
        timeSaved: adminTime,
        quickWin: adminTools.quickWin,
        priority: (answers.q6 && answers.q6.key === 'repetition') ? 100 : 50
      });
    }

    // --- Client Communication ---
    if (answers.q3 && (answers.q3.key === 'manual' || answers.q3.key === 'templates')) {
      var commsTime = getTimeSaved('communication');
      var commsTools = TOOLS.communication[industry];
      var commsDesc = answers.q3.key === 'manual'
        ? 'You\'re handling all client communication manually \u2014 every email typed from scratch, every follow-up tracked in your head.'
        : 'You\'ve got some templates, but you\'re still doing most client communication manually \u2014 chasing follow-ups and writing repetitive emails.';
      candidates.push({
        title: 'Streamline Client Communication',
        problem: commsDesc + ' That\'s hours of time you\'ll never get back.',
        tools: commsTools.tools,
        timeSaved: commsTime,
        quickWin: commsTools.quickWin,
        priority: (answers.q6 && answers.q6.key === 'leads') ? 100 : 40
      });
    }

    // --- Marketing & Content ---
    if (answers.q4 && answers.q4.key !== 'ai') {
      var marketingTime = getTimeSaved('marketing');
      var marketingTools = TOOLS.marketing[industry];
      var marketingDesc;
      switch (answers.q4.key) {
        case 'none':
          marketingDesc = 'You\'re not doing any marketing right now \u2014 which means potential clients aren\'t finding you. AI makes it possible to create consistent content without it being a full-time job.';
          break;
        case 'outsource':
          marketingDesc = 'You\'re outsourcing all your marketing \u2014 which costs money and often means slow turnarounds. AI tools let you create 80% of content yourself, fast.';
          break;
        case 'manual':
          marketingDesc = 'You\'re creating all marketing content manually \u2014 which is time-consuming and often gets deprioritised when you\'re busy. AI can cut your content creation time by 70%.';
          break;
      }
      candidates.push({
        title: 'Supercharge Your Marketing',
        problem: marketingDesc,
        tools: marketingTools.tools,
        timeSaved: marketingTime,
        quickWin: marketingTools.quickWin,
        priority: (answers.q6 && answers.q6.key === 'content') ? 100 : 35
      });
    }

    // --- Invoicing & Quoting ---
    if (answers.q5 && answers.q5.key !== 'automated') {
      var invoiceTime = getTimeSaved('invoicing');
      var invoiceTools = TOOLS.invoicing[industry];
      var invoiceDesc;
      switch (answers.q5.key) {
        case 'paper':
          invoiceDesc = 'You\'re still doing invoicing on paper or fully manually \u2014 that\'s not just slow, it\'s error-prone. Modern tools can automate 90% of this.';
          break;
        case 'spreadsheets':
          invoiceDesc = 'Using spreadsheets for invoicing is a step up from paper, but you\'re still doing manual data entry and chasing payments yourself. Time to automate.';
          break;
        case 'software':
          invoiceDesc = 'You\'ve got invoicing software but you\'re still entering data manually. A few integrations could make your invoicing almost fully hands-free.';
          break;
      }
      candidates.push({
        title: 'Automate Your Invoicing',
        problem: invoiceDesc,
        tools: invoiceTools.tools,
        timeSaved: invoiceTime,
        quickWin: invoiceTools.quickWin,
        priority: 30
      });
    }

    // --- Lead Management (primary frustration) ---
    if (answers.q6 && answers.q6.key === 'leads') {
      var leadsTools = TOOLS.leads[industry];
      candidates.push({
        title: 'Stop Losing Leads',
        problem: 'You said losing track of leads is your biggest frustration \u2014 and it\'s probably costing you thousands in missed opportunities. The fix is simpler than you think.',
        tools: leadsTools.tools,
        timeSaved: 2,
        quickWin: leadsTools.quickWin,
        priority: 90
      });
    } else if (answers.q3 && answers.q3.key === 'manual') {
      var leadsTools2 = TOOLS.leads[industry];
      candidates.push({
        title: 'Capture More Leads Automatically',
        problem: 'With manual communication, leads can easily slip through the cracks. A simple automated follow-up system makes sure no opportunity is forgotten.',
        tools: leadsTools2.tools,
        timeSaved: 1.5,
        quickWin: leadsTools2.quickWin,
        priority: 20
      });
    }

    // --- Data & Reporting (primary frustration) ---
    if (answers.q6 && answers.q6.key === 'data') {
      var dataTools = TOOLS.data[industry];
      candidates.push({
        title: 'Centralise Your Data',
        problem: 'You said scattered data is your biggest frustration \u2014 and it\'s likely costing you hours in duplicated work and missed insights. Let\'s bring everything together.',
        tools: dataTools.tools,
        timeSaved: 2,
        quickWin: dataTools.quickWin,
        priority: 90
      });
    }

    // --- AI Quick Start (for beginners) ---
    if (answers.q7 && (answers.q7.key === 'never' || answers.q7.key === 'dabbled')) {
      var isNever = answers.q7.key === 'never';
      candidates.push({
        title: isNever ? 'Start Your AI Journey' : 'Level Up Your AI Usage',
        problem: isNever
          ? 'You haven\'t tried AI tools yet \u2014 that\'s OK, you\'re not behind. But the businesses you compete with are starting to use them, and the gap is widening. The good news: getting started takes 30 minutes.'
          : 'You\'ve dabbled with ChatGPT but aren\'t using it consistently. That\'s like having a power tool and only using it as a paperweight. Let\'s unlock its real potential.',
        tools: ['ChatGPT', 'Canva AI'],
        timeSaved: 1.5,
        quickWin: isNever
          ? 'Go to chat.openai.com, create a free account, and ask it to "Write me 5 social media posts about [your business]" \u2014 you\'ll be amazed'
          : 'Create a custom GPT in ChatGPT with instructions about your business, tone of voice, and services \u2014 it becomes your personal AI assistant',
        priority: isNever ? 25 : 15
      });
    }

    // Sort by priority first, then time saved
    candidates.sort(function(a, b) {
      if (b.priority !== a.priority) return b.priority - a.priority;
      return b.timeSaved - a.timeSaved;
    });

    // Ensure at least 3 recommendations
    if (candidates.length < 3) {
      var fallbackTools = TOOLS.data[(answers.q1 && answers.q1.key) || 'other'];
      var hasData = candidates.some(function(r) { return r.title.indexOf('Data') !== -1 || r.title.indexOf('Centralise') !== -1; });
      if (!hasData) {
        candidates.push({
          title: 'Connect Your Tools',
          problem: 'Most businesses use 5\u201310 different tools that don\'t talk to each other. Connecting them eliminates copy-paste, reduces errors, and gives you a single source of truth.',
          tools: fallbackTools.tools,
          timeSaved: 1.5,
          quickWin: fallbackTools.quickWin,
          priority: 10
        });
      }
    }
    if (candidates.length < 3) {
      candidates.push({
        title: 'Get a Personalised AI Roadmap',
        problem: 'Every business is different, and a one-size-fits-all approach won\'t cut it. A personalised roadmap identifies your specific quick wins and maps out a clear path to saving hours every week.',
        tools: ['Free Strategy Call'],
        timeSaved: 1,
        quickWin: 'Book a free 30-minute call and we\'ll map out your top 3 automation opportunities \u2014 you\'ll walk away with a clear action plan',
        priority: 5
      });
    }

    return candidates.slice(0, 5);
  }

  // ============================================================================
  // Number Animation Helper
  // ============================================================================
  function animateCount(el, target, duration) {
    var start = performance.now();

    function tick(now) {
      var p = Math.min((now - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.floor(eased * target);

      if (p < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = target;
      }
    }

    requestAnimationFrame(tick);
  }

  function animateHours(el, target, duration) {
    var start = performance.now();

    function tick(now) {
      var p = Math.min((now - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      var current = Math.round(eased * target);
      el.textContent = '~' + current;

      if (p < 1) {
        requestAnimationFrame(tick);
      } else {
        var display = target % 1 === 0 ? target.toString() : target.toFixed(1);
        el.textContent = '~' + display;
      }
    }

    requestAnimationFrame(tick);
  }

  // ============================================================================
  // Screen Management
  // ============================================================================
  function showScreen(screenName) {
    var allScreens = document.querySelectorAll('.quiz__screen');
    allScreens.forEach(function(screen) {
      screen.classList.remove('quiz__screen--active');
    });

    var targetScreen = document.querySelector('[data-screen="' + screenName + '"]');
    if (targetScreen) {
      targetScreen.classList.add('quiz__screen--active');
    }

    var screenIndex = screenOrder.indexOf(screenName);
    var progress = 0;

    if (screenName === 'intro') {
      progress = 0;
    } else if (screenName === 'results') {
      progress = 100;
    } else {
      progress = (screenIndex / totalQuestions) * 100;
    }

    progressBar.style.width = progress + '%';
  }

  // ============================================================================
  // Start Button
  // ============================================================================
  startButton.addEventListener('click', function() {
    showScreen('q1');
  });

  // ============================================================================
  // Option Clicks
  // ============================================================================
  allOptions.forEach(function(option) {
    option.addEventListener('click', function() {
      var parentScreen = this.closest('.quiz__screen');
      var screenName = parentScreen.getAttribute('data-screen');
      var value = parseInt(this.getAttribute('data-value'));
      var key = this.getAttribute('data-key');
      var text = this.textContent.trim();

      // Highlight selected
      var siblings = parentScreen.querySelectorAll('.quiz__option');
      siblings.forEach(function(sibling) {
        sibling.classList.remove('quiz__option--selected');
      });
      this.classList.add('quiz__option--selected');

      // Store answer with key and text for personalised results
      answers[screenName] = { value: value, key: key, text: text };

      // Advance after short delay
      setTimeout(function() {
        var currentIndex = screenOrder.indexOf(screenName);
        var nextScreenName = screenOrder[currentIndex + 1];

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
    // Calculate AI readiness score from scored questions
    var maxPossible = 15 * SCORE_QUESTIONS.length; // 75
    var totalScore = 0;
    SCORE_QUESTIONS.forEach(function(q) {
      if (answers[q]) totalScore += answers[q].value;
    });
    var normalized = Math.round((totalScore / maxPossible) * 100);

    // Generate personalised recommendations
    var recs = generateRecommendations();

    // Calculate total estimated hours saved
    var totalHoursSaved = 0;
    recs.forEach(function(rec) { totalHoursSaved += rec.timeSaved; });
    totalHoursSaved = Math.round(totalHoursSaved * 2) / 2; // round to 0.5

    // --- Animate score ring ---
    var scoreCircle = document.getElementById('score-circle');
    var circumference = 327;
    var offset = circumference - (normalized / 100) * circumference;
    setTimeout(function() {
      scoreCircle.style.transition = 'stroke-dashoffset 1.5s ease';
      scoreCircle.style.strokeDashoffset = offset;
    }, 100);

    // Animate score number
    var scoreValue = document.getElementById('score-value');
    animateCount(scoreValue, normalized, 1500);

    // Animate hours saved
    var hoursSavedValue = document.getElementById('hours-saved-value');
    animateHours(hoursSavedValue, totalHoursSaved, 1500);

    // Set equivalence text
    var equivEl = document.getElementById('hours-saved-equiv');
    if (equivEl) {
      if (totalHoursSaved >= 9) {
        equivEl.textContent = 'That\u2019s more than a full working day back every week';
      } else if (totalHoursSaved >= 6) {
        equivEl.textContent = 'That\u2019s a full working day back every week';
      } else if (totalHoursSaved >= 3) {
        equivEl.textContent = 'That\u2019s nearly half a working day back every week';
      } else {
        equivEl.textContent = 'Small changes that add up to big time savings';
      }
    }

    // --- Tier title and personalised description ---
    var resultsTitle = document.getElementById('results-title');
    var resultsDesc = document.getElementById('results-desc');

    var industry = (answers.q1 && answers.q1.key) || 'other';
    var industryName = INDUSTRY_NAMES[industry];
    var teamPhrase = (answers.q8 && TEAM_PHRASES[answers.q8.key]) || '';
    var frustration = (answers.q6 && FRUSTRATION_PHRASES[answers.q6.key]) || '';

    if (normalized >= 76) {
      resultsTitle.textContent = 'AI Optimised \u2014 Fine-Tuning Ahead';
      resultsDesc.textContent = 'As a ' + industryName + ' business ' + teamPhrase + ', you\'re already ahead of most. But there\'s still ~' + totalHoursSaved + ' hours per week you could reclaim with the right tweaks.';
    } else if (normalized >= 56) {
      resultsTitle.textContent = 'Solid Foundation \u2014 Room to Optimise';
      resultsDesc.textContent = 'Your ' + industryName + ' business has a decent setup, but you\'re ' + frustration + '. A few targeted changes could save you ~' + totalHoursSaved + ' hours every week.';
    } else if (normalized >= 31) {
      resultsTitle.textContent = 'High Potential \u2014 Quick Wins Available';
      resultsDesc.textContent = 'As a ' + industryName + ' business ' + teamPhrase + ', you\'re ' + frustration + '. There are quick wins that could save you ~' + totalHoursSaved + ' hours per week \u2014 starting today.';
    } else {
      resultsTitle.textContent = 'Massive Opportunity \u2014 Transform Your Workflow';
      resultsDesc.textContent = 'Your ' + industryName + ' business is running almost entirely manually ' + teamPhrase + '. That means a huge opportunity: you could realistically save ~' + totalHoursSaved + ' hours every single week.';
    }

    // --- Build recommendation cards ---
    var recommendationsContainer = document.getElementById('recommendations');
    var emailGate = document.getElementById('email-gate');

    var allHTML = '';
    recs.forEach(function(rec, index) {
      var toolBadges = rec.tools.map(function(t) {
        return '<span class="quiz__rec-tool-badge">' + t + '</span>';
      }).join('');

      var cardHTML = '<div class="quiz__rec glass-card">'
        + '<div class="quiz__rec-header">'
        + '<h3 class="quiz__rec-title">' + rec.title + '</h3>'
        + '<span class="quiz__rec-time-badge">Save ~' + rec.timeSaved + ' hrs/wk</span>'
        + '</div>'
        + '<p class="quiz__rec-problem">' + rec.problem + '</p>'
        + '<div class="quiz__rec-tools">' + toolBadges + '</div>'
        + '<div class="quiz__rec-quickwin"><strong>Quick win:</strong> ' + rec.quickWin + '</div>'
        + '</div>';

      if (index === 0) {
        // First recommendation is free
        allHTML += cardHTML;
      } else {
        // Remaining are locked behind email
        allHTML += '<div class="quiz__rec-locked">' + cardHTML + '<div class="quiz__rec-blur"></div></div>';
      }
    });

    recommendationsContainer.innerHTML = allHTML;

    // Show email gate if there are locked recommendations
    if (recs.length > 1) {
      emailGate.style.display = 'block';
    }

    // Handle email form submission
    var emailForm = document.getElementById('email-form');
    emailForm.addEventListener('submit', function(e) {
      e.preventDefault();
      var email = document.getElementById('email-input').value;
      if (!email) return;

      // Send email to Make webhook
      fetch('https://hook.eu2.make.com/98o7pnnz5xm8nicmj5waacka1l8q2zhy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email })
      });

      // Unlock all locked recommendations
      var locked = recommendationsContainer.querySelectorAll('.quiz__rec-locked');
      locked.forEach(function(el) {
        el.classList.add('quiz__rec-unlocked');
      });

      // Hide email gate
      emailGate.style.display = 'none';
    });
  }

})();
