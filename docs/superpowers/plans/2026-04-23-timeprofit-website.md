# TimeProfit Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a static Dark Rose–themed landing site for TimeProfit (timeprofit.co.uk) — an AI consultancy for business owners — with a landing page, AI readiness quiz, and blog listing page.

**Architecture:** Three static HTML pages sharing a single CSS design system and vanilla JS for interactions. No frameworks or build tools. Calendly embed for booking. CSS custom properties for the Dark Rose palette, Google Fonts (Sora + Inter) for typography.

**Tech Stack:** HTML5, CSS3 (custom properties, grid, flexbox, backdrop-filter, @keyframes), vanilla JavaScript (IntersectionObserver, DOM manipulation), Google Fonts, Calendly embed.

**Spec:** `docs/superpowers/specs/2026-04-23-timeprofit-website-design.md`

---

## File Structure

```
index.html          Landing page (nav, hero, marquee, stats, how-it-works, who-its-for, testimonials, FAQ, final CTA, footer)
quiz.html           AI Readiness Quiz (multi-step form, scoring, results)
blog.html           Blog listing (placeholder articles grid)
css/styles.css      Shared design system: reset, custom properties, typography, layout utilities, all component styles, responsive breakpoints
js/main.js          Landing page JS: nav scroll effect, animated counters, FAQ accordion, smooth scroll, Calendly lazy-load
js/quiz.js          Quiz JS: multi-step form logic, scoring, results rendering
```

---

### Task 1: CSS Design System + Shared Styles

**Files:**
- Create: `css/styles.css`

This is the foundation. Every subsequent task depends on these styles existing.

- [ ] **Step 1: Create `css/styles.css` with reset, custom properties, typography, and base styles**

```css
/* ============================================
   TimeProfit — Design System
   Palette: Dark Rose
   Fonts: Sora (headlines) + Inter (body)
   ============================================ */

/* --- Reset --- */
*, *::before, *::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  background: var(--bg);
  color: var(--text-muted);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  line-height: 1.6;
  overflow-x: hidden;
}

img { max-width: 100%; display: block; }
a { color: inherit; text-decoration: none; }
button { font-family: inherit; cursor: pointer; border: none; background: none; }
ul, ol { list-style: none; }

/* --- Custom Properties --- */
:root {
  --bg: #0a0606;
  --surface: #1f0f10;
  --border: #3b1519;
  --primary: #f43f5e;
  --primary-light: #fb7185;
  --primary-glow: rgba(244, 63, 94, 0.12);
  --text: #fff1f2;
  --text-muted: #6b4549;
  --text-dim: #3b1519;

  --font-display: 'Sora', sans-serif;
  --font-body: 'Inter', sans-serif;

  --max-width: 1200px;
  --section-padding: 100px 48px;
}

/* --- Typography --- */
h1, h2, h3 {
  font-family: var(--font-display);
  color: var(--text);
  font-weight: 800;
  line-height: 1.1;
}

h1 {
  font-size: 64px;
  letter-spacing: -2.5px;
}

h2 {
  font-size: 40px;
  letter-spacing: -1.5px;
}

h3 {
  font-size: 20px;
  letter-spacing: -0.5px;
}

p {
  font-size: 16px;
  line-height: 1.7;
}

/* --- Utility --- */
.container {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 0 48px;
}

.section-label {
  font-family: var(--font-body);
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 3px;
  color: var(--primary);
  font-weight: 500;
  margin-bottom: 16px;
}

.gradient-text {
  background: linear-gradient(135deg, var(--primary), var(--primary-light));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* --- Glow Orbs --- */
.glow-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(120px);
  pointer-events: none;
  z-index: 0;
}

.glow-orb--large {
  width: 600px;
  height: 600px;
  background: radial-gradient(circle, var(--primary-glow), transparent 70%);
}

.glow-orb--small {
  width: 350px;
  height: 350px;
  background: radial-gradient(circle, rgba(244, 63, 94, 0.08), transparent 70%);
}

/* --- Buttons --- */
.btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: linear-gradient(135deg, #e11d48, var(--primary));
  color: var(--text);
  padding: 16px 32px;
  border-radius: 12px;
  font-family: var(--font-body);
  font-weight: 700;
  font-size: 15px;
  box-shadow: 0 0 40px rgba(244, 63, 94, 0.2), 0 4px 16px rgba(0, 0, 0, 0.3);
  transition: box-shadow 0.3s, transform 0.2s;
}

.btn-primary:hover {
  box-shadow: 0 0 60px rgba(244, 63, 94, 0.3), 0 6px 20px rgba(0, 0, 0, 0.4);
  transform: translateY(-1px);
}

.btn-secondary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(251, 113, 133, 0.06);
  color: var(--primary-light);
  padding: 16px 32px;
  border-radius: 12px;
  font-family: var(--font-body);
  font-weight: 500;
  font-size: 15px;
  border: 1px solid rgba(244, 63, 94, 0.15);
  backdrop-filter: blur(8px);
  transition: border-color 0.3s, color 0.3s;
}

.btn-secondary:hover {
  border-color: rgba(244, 63, 94, 0.3);
  color: var(--text);
}

/* --- Glassmorphism Card Base --- */
.glass-card {
  background: rgba(31, 15, 16, 0.6);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(244, 63, 94, 0.1);
  border-radius: 20px;
  transition: border-color 0.3s;
}

.glass-card:hover {
  border-color: rgba(244, 63, 94, 0.2);
}

/* --- Pulse Animation --- */
@keyframes pulse {
  0%, 100% {
    opacity: 1;
    box-shadow: 0 0 0 0 rgba(244, 63, 94, 0.4);
  }
  50% {
    opacity: 0.6;
    box-shadow: 0 0 0 6px rgba(244, 63, 94, 0);
  }
}

/* --- Marquee Animation --- */
@keyframes marquee-scroll {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}

/* --- Responsive --- */
@media (max-width: 1024px) {
  :root {
    --section-padding: 80px 32px;
  }
  h1 { font-size: 48px; letter-spacing: -2px; }
  h2 { font-size: 32px; }
  .container { padding: 0 32px; }
}

@media (max-width: 768px) {
  :root {
    --section-padding: 60px 20px;
  }
  h1 { font-size: 36px; letter-spacing: -1.5px; }
  h2 { font-size: 28px; }
  h3 { font-size: 18px; }
  .container { padding: 0 20px; }
}
```

- [ ] **Step 2: Verify file exists and is valid**

Open `css/styles.css` in your browser dev tools or confirm it was written correctly by checking the file size is non-zero.

- [ ] **Step 3: Commit**

```bash
git add css/styles.css
git commit -m "feat: add Dark Rose design system with custom properties, typography, and base components"
```

---

### Task 2: Navigation Component Styles

**Files:**
- Modify: `css/styles.css` (append navigation styles)

- [ ] **Step 1: Append navigation styles to `css/styles.css`**

Add the following after the responsive section:

```css
/* ============================================
   Navigation
   ============================================ */
.nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  padding: 20px 48px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: background 0.3s, border-color 0.3s;
  border-bottom: 1px solid transparent;
}

.nav--scrolled {
  background: rgba(10, 6, 6, 0.8);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-bottom-color: rgba(255, 255, 255, 0.04);
}

.nav__logo {
  font-family: var(--font-display);
  font-size: 22px;
  font-weight: 700;
  color: var(--text);
  letter-spacing: -0.5px;
}

.nav__logo span {
  background: linear-gradient(135deg, var(--primary), var(--primary-light));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.nav__links {
  display: flex;
  gap: 32px;
  align-items: center;
}

.nav__link {
  color: var(--text-muted);
  font-size: 14px;
  font-weight: 400;
  transition: color 0.2s;
}

.nav__link:hover {
  color: var(--text);
}

.nav__cta {
  background: var(--primary);
  color: var(--bg);
  padding: 10px 24px;
  border-radius: 8px;
  font-weight: 600;
  font-size: 13px;
  transition: opacity 0.2s;
}

.nav__cta:hover {
  opacity: 0.9;
}

/* Mobile hamburger */
.nav__hamburger {
  display: none;
  flex-direction: column;
  gap: 5px;
  cursor: pointer;
  padding: 4px;
}

.nav__hamburger span {
  width: 24px;
  height: 2px;
  background: var(--text);
  border-radius: 2px;
  transition: transform 0.3s, opacity 0.3s;
}

.nav__hamburger.active span:nth-child(1) {
  transform: rotate(45deg) translate(5px, 5px);
}

.nav__hamburger.active span:nth-child(2) {
  opacity: 0;
}

.nav__hamburger.active span:nth-child(3) {
  transform: rotate(-45deg) translate(5px, -5px);
}

/* Mobile drawer */
.nav__drawer {
  display: none;
  position: fixed;
  top: 0;
  right: -100%;
  width: 280px;
  height: 100vh;
  background: var(--surface);
  border-left: 1px solid var(--border);
  padding: 80px 32px 32px;
  flex-direction: column;
  gap: 24px;
  transition: right 0.3s ease;
  z-index: 99;
}

.nav__drawer.open {
  right: 0;
}

.nav__drawer .nav__link {
  font-size: 18px;
  color: var(--text);
}

.nav__drawer .nav__cta {
  text-align: center;
  padding: 14px 24px;
  font-size: 15px;
}

.nav__overlay {
  display: none;
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  z-index: 98;
  opacity: 0;
  transition: opacity 0.3s;
}

.nav__overlay.visible {
  opacity: 1;
}

@media (max-width: 768px) {
  .nav { padding: 16px 20px; }
  .nav__links { display: none; }
  .nav__hamburger { display: flex; }
  .nav__drawer { display: flex; }
}
```

- [ ] **Step 2: Commit**

```bash
git add css/styles.css
git commit -m "feat: add navigation component styles with mobile drawer"
```

---

### Task 3: Hero Section Styles

**Files:**
- Modify: `css/styles.css` (append hero styles)

- [ ] **Step 1: Append hero section styles to `css/styles.css`**

```css
/* ============================================
   Hero Section
   ============================================ */
.hero {
  position: relative;
  padding: 160px 48px 100px;
  max-width: var(--max-width);
  margin: 0 auto;
  overflow: visible;
}

.hero__badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 16px;
  background: rgba(244, 63, 94, 0.06);
  border: 1px solid rgba(244, 63, 94, 0.12);
  border-radius: 100px;
  font-size: 13px;
  color: var(--primary-light);
  font-weight: 500;
  margin-bottom: 32px;
}

.hero__badge-dot {
  width: 6px;
  height: 6px;
  background: var(--primary);
  border-radius: 50%;
  animation: pulse 2s ease-in-out infinite;
}

.hero h1 {
  max-width: 700px;
  margin-bottom: 24px;
}

.hero__sub {
  font-size: 18px;
  line-height: 1.7;
  color: var(--text-muted);
  max-width: 520px;
  margin-bottom: 40px;
}

.hero__actions {
  display: flex;
  gap: 16px;
  align-items: center;
  flex-wrap: wrap;
  margin-bottom: 48px;
}

/* Social proof */
.hero__social-proof {
  display: flex;
  align-items: center;
  gap: 16px;
}

.avatar-stack {
  display: flex;
}

.avatar-stack__item {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 2px solid var(--bg);
  margin-left: -10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 700;
  color: var(--bg);
}

.avatar-stack__item:first-child {
  margin-left: 0;
}

.avatar-stack__item:nth-child(1) { background: linear-gradient(135deg, var(--primary), var(--primary-light)); }
.avatar-stack__item:nth-child(2) { background: linear-gradient(135deg, var(--primary-light), #fda4af); }
.avatar-stack__item:nth-child(3) { background: linear-gradient(135deg, #fda4af, var(--primary)); }

.hero__social-text {
  font-size: 13px;
  color: var(--text-dim);
}

.hero__social-text strong {
  color: var(--text-muted);
  font-weight: 600;
}

/* Hero glow positioning */
.hero .glow-orb--large {
  top: -200px;
  right: -100px;
}

.hero .glow-orb--small {
  top: 300px;
  left: -150px;
}

@media (max-width: 768px) {
  .hero {
    padding: 120px 20px 60px;
  }
  .hero__sub {
    font-size: 16px;
  }
  .hero__actions {
    flex-direction: column;
    align-items: flex-start;
  }
}
```

- [ ] **Step 2: Commit**

```bash
git add css/styles.css
git commit -m "feat: add hero section styles with badge, social proof, and glow positioning"
```

---

### Task 4: Marquee, Stats, How-It-Works, Who-It's-For Styles

**Files:**
- Modify: `css/styles.css` (append section styles)

- [ ] **Step 1: Append marquee, stats, how-it-works, and who-it's-for styles to `css/styles.css`**

```css
/* ============================================
   Marquee Strip
   ============================================ */
.marquee {
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
  padding: 20px 0;
  overflow: hidden;
  position: relative;
}

.marquee__track {
  display: flex;
  gap: 48px;
  animation: marquee-scroll 30s linear infinite;
  width: max-content;
}

.marquee__item {
  display: flex;
  align-items: center;
  gap: 48px;
  white-space: nowrap;
  font-size: 14px;
  color: var(--text-muted);
  font-weight: 400;
}

.marquee__item::after {
  content: '\2022';
  color: var(--border);
  font-size: 8px;
}

/* ============================================
   Stats Section
   ============================================ */
.stats {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: var(--section-padding);
}

.stats__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1px;
  background: var(--border);
  border-radius: 20px;
  overflow: hidden;
  border: 1px solid var(--border);
}

.stats__item {
  background: var(--bg);
  padding: 48px 36px;
  text-align: center;
}

.stats__number {
  font-family: var(--font-display);
  font-size: 56px;
  font-weight: 800;
  letter-spacing: -2px;
  background: linear-gradient(135deg, var(--primary), var(--primary-light));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 8px;
  line-height: 1;
}

.stats__label {
  font-size: 14px;
  color: var(--text-muted);
}

@media (max-width: 768px) {
  .stats__grid {
    grid-template-columns: 1fr;
    border-radius: 16px;
  }
  .stats__item {
    padding: 32px 24px;
  }
  .stats__number {
    font-size: 40px;
  }
}

/* ============================================
   How It Works — Bento Grid
   ============================================ */
.how-it-works {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: var(--section-padding);
}

.how-it-works__title {
  margin-bottom: 60px;
}

.bento {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.bento__card {
  background: linear-gradient(135deg, #110a0b, #0f0808);
  border: 1px solid rgba(244, 63, 94, 0.08);
  border-radius: 20px;
  padding: 40px 32px;
  position: relative;
  overflow: hidden;
  transition: border-color 0.3s;
}

.bento__card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(244, 63, 94, 0.2), transparent);
}

.bento__card:hover {
  border-color: rgba(244, 63, 94, 0.2);
}

.bento__card--full {
  grid-column: 1 / -1;
}

.bento__num {
  font-family: var(--font-display);
  font-size: 56px;
  font-weight: 800;
  line-height: 1;
  background: linear-gradient(135deg, rgba(244, 63, 94, 0.25), rgba(251, 113, 133, 0.05));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 20px;
}

.bento__card h3 {
  margin-bottom: 12px;
}

.bento__card p {
  color: var(--text-muted);
  font-size: 15px;
  line-height: 1.7;
  max-width: 500px;
}

@media (max-width: 768px) {
  .bento {
    grid-template-columns: 1fr;
  }
  .bento__num {
    font-size: 40px;
  }
}

/* ============================================
   Who It's For / Not For
   ============================================ */
.who-its-for {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: var(--section-padding);
}

.who-its-for__title {
  margin-bottom: 60px;
}

.who-its-for__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}

.who-its-for__card {
  padding: 40px 32px;
  border-radius: 20px;
}

.who-its-for__card--for {
  background: rgba(34, 197, 94, 0.04);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(34, 197, 94, 0.1);
}

.who-its-for__card--not {
  background: rgba(244, 63, 94, 0.04);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(244, 63, 94, 0.1);
}

.who-its-for__card h3 {
  margin-bottom: 24px;
}

.who-its-for__card--for h3 {
  color: #4ade80;
}

.who-its-for__card--not h3 {
  color: var(--primary-light);
}

.who-its-for__list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.who-its-for__item {
  display: flex;
  gap: 12px;
  align-items: flex-start;
  font-size: 15px;
  color: var(--text-muted);
  line-height: 1.6;
}

.who-its-for__icon {
  flex-shrink: 0;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 700;
  margin-top: 2px;
}

.who-its-for__card--for .who-its-for__icon {
  background: rgba(34, 197, 94, 0.1);
  color: #4ade80;
}

.who-its-for__card--not .who-its-for__icon {
  background: rgba(244, 63, 94, 0.1);
  color: var(--primary-light);
}

@media (max-width: 768px) {
  .who-its-for__grid {
    grid-template-columns: 1fr;
  }
}
```

- [ ] **Step 2: Commit**

```bash
git add css/styles.css
git commit -m "feat: add marquee, stats, how-it-works bento grid, and who-its-for section styles"
```

---

### Task 5: Testimonials, FAQ, Final CTA, Footer Styles

**Files:**
- Modify: `css/styles.css` (append remaining section styles)

- [ ] **Step 1: Append testimonials, FAQ, final CTA, and footer styles to `css/styles.css`**

```css
/* ============================================
   Testimonials
   ============================================ */
.testimonials {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: var(--section-padding);
}

.testimonials__title {
  margin-bottom: 60px;
}

.testimonials__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.testimonial-card {
  padding: 36px 28px;
}

.testimonial-card__stars {
  display: flex;
  gap: 4px;
  margin-bottom: 20px;
  color: var(--primary);
  font-size: 16px;
}

.testimonial-card__quote {
  font-size: 15px;
  line-height: 1.7;
  color: var(--text);
  margin-bottom: 24px;
  font-style: italic;
}

.testimonial-card__author {
  display: flex;
  align-items: center;
  gap: 12px;
}

.testimonial-card__avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--primary), var(--primary-light));
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 700;
  color: var(--bg);
}

.testimonial-card__name {
  font-size: 14px;
  font-weight: 600;
  color: var(--text);
}

.testimonial-card__role {
  font-size: 12px;
  color: var(--text-muted);
}

@media (max-width: 1024px) {
  .testimonials__grid {
    grid-template-columns: 1fr;
    max-width: 600px;
  }
}

/* ============================================
   FAQ Accordion
   ============================================ */
.faq {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: var(--section-padding);
}

.faq__title {
  margin-bottom: 60px;
}

.faq__list {
  max-width: 800px;
}

.faq__item {
  border-bottom: 1px solid rgba(244, 63, 94, 0.06);
}

.faq__question {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24px 0;
  cursor: pointer;
  width: 100%;
  text-align: left;
}

.faq__question-text {
  font-size: 16px;
  font-weight: 600;
  color: var(--text);
  padding-right: 16px;
}

.faq__icon {
  color: var(--primary);
  font-size: 22px;
  font-weight: 300;
  flex-shrink: 0;
  transition: transform 0.3s;
  width: 24px;
  text-align: center;
}

.faq__item.active .faq__icon {
  transform: rotate(45deg);
}

.faq__answer {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.4s ease, padding 0.4s ease;
}

.faq__answer-inner {
  padding-bottom: 24px;
  font-size: 15px;
  line-height: 1.7;
  color: var(--text-muted);
}

/* ============================================
   Final CTA
   ============================================ */
.final-cta {
  position: relative;
  text-align: center;
  padding: var(--section-padding);
  overflow: visible;
}

.final-cta .container {
  position: relative;
  z-index: 1;
}

.final-cta h2 {
  margin-bottom: 16px;
}

.final-cta__sub {
  font-size: 18px;
  color: var(--text-muted);
  margin-bottom: 32px;
  max-width: 500px;
  margin-left: auto;
  margin-right: auto;
}

.final-cta__spots {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-bottom: 40px;
}

.final-cta__spot {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  border: 2px solid var(--primary);
}

.final-cta__spot--taken {
  background: var(--primary);
  opacity: 0.3;
}

.final-cta__spot--available {
  background: var(--primary);
  box-shadow: 0 0 10px rgba(244, 63, 94, 0.5);
}

.final-cta__calendly {
  max-width: 700px;
  margin: 0 auto;
  min-height: 600px;
  border-radius: 16px;
  overflow: hidden;
}

.final-cta__fallback {
  margin-top: 24px;
  font-size: 14px;
  color: var(--text-dim);
}

.final-cta__fallback a {
  color: var(--primary-light);
  transition: color 0.2s;
}

.final-cta__fallback a:hover {
  color: var(--text);
}

/* Final CTA glow positioning */
.final-cta .glow-orb--large {
  top: -100px;
  left: 50%;
  transform: translateX(-50%);
}

.final-cta .glow-orb--small {
  bottom: -100px;
  right: -50px;
}

/* ============================================
   Footer
   ============================================ */
.footer {
  background: var(--surface);
  border-top: 1px solid var(--border);
  padding: 60px 48px 32px;
}

.footer__grid {
  max-width: var(--max-width);
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 48px;
  margin-bottom: 48px;
}

.footer__heading {
  font-family: var(--font-body);
  font-size: 14px;
  font-weight: 600;
  color: var(--text);
  margin-bottom: 20px;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.footer__link {
  display: block;
  font-size: 14px;
  color: var(--text-muted);
  margin-bottom: 12px;
  transition: color 0.2s;
}

.footer__link:hover {
  color: var(--text);
}

.footer__bar {
  max-width: var(--max-width);
  margin: 0 auto;
  padding-top: 32px;
  border-top: 1px solid var(--border);
  font-size: 13px;
  color: var(--text-dim);
  text-align: center;
}

@media (max-width: 768px) {
  .footer {
    padding: 40px 20px 24px;
  }
  .footer__grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }
}
```

- [ ] **Step 2: Commit**

```bash
git add css/styles.css
git commit -m "feat: add testimonials, FAQ accordion, final CTA, and footer styles"
```

---

### Task 6: index.html — Full Landing Page HTML

**Files:**
- Create: `index.html`

- [ ] **Step 1: Create `index.html` with all 10 sections**

```html
<!DOCTYPE html>
<html lang="en-GB">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="TimeProfit helps business owners reclaim up to 10 hours a week using AI — no technical knowledge required. Book your free 30-minute assessment.">
  <title>TimeProfit — Reclaim Your Time with AI</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Sora:wght@400;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="css/styles.css">
</head>
<body>

  <!-- ===== NAVIGATION ===== -->
  <nav class="nav" id="nav">
    <a href="/" class="nav__logo">time<span>profit</span></a>
    <div class="nav__links">
      <a href="#how-it-works" class="nav__link">How It Works</a>
      <a href="quiz.html" class="nav__link">Quiz</a>
      <a href="#who-its-for" class="nav__link">Who It's For</a>
      <a href="#faq" class="nav__link">FAQ</a>
      <a href="#book" class="nav__cta">Book Free Call</a>
    </div>
    <div class="nav__hamburger" id="hamburger" aria-label="Open menu">
      <span></span>
      <span></span>
      <span></span>
    </div>
  </nav>

  <!-- Mobile drawer -->
  <div class="nav__overlay" id="nav-overlay"></div>
  <div class="nav__drawer" id="nav-drawer">
    <a href="#how-it-works" class="nav__link">How It Works</a>
    <a href="quiz.html" class="nav__link">Quiz</a>
    <a href="#who-its-for" class="nav__link">Who It's For</a>
    <a href="#faq" class="nav__link">FAQ</a>
    <a href="#book" class="nav__cta">Book Free Call</a>
  </div>

  <!-- ===== HERO ===== -->
  <section class="hero" id="hero">
    <div class="glow-orb glow-orb--large"></div>
    <div class="glow-orb glow-orb--small"></div>

    <div class="hero__badge">
      <span class="hero__badge-dot"></span>
      Only <strong>3 of 5</strong> free spots remaining
    </div>

    <h1>Stop trading <span class="gradient-text">hours</span> for guesswork.</h1>

    <p class="hero__sub">We help business owners reclaim up to 10 hours a week using AI — no jargon, no courses, just results you'll see this week.</p>

    <div class="hero__actions">
      <a href="#book" class="btn-primary">Book Your Free 30-Min Call <span>&rarr;</span></a>
      <a href="quiz.html" class="btn-secondary">Take the AI Quiz</a>
    </div>

    <div class="hero__social-proof">
      <div class="avatar-stack">
        <div class="avatar-stack__item">JM</div>
        <div class="avatar-stack__item">SK</div>
        <div class="avatar-stack__item">RL</div>
      </div>
      <p class="hero__social-text"><strong>Join 50+ business owners</strong> already saving 10hrs/week</p>
    </div>
  </section>

  <!-- ===== MARQUEE ===== -->
  <div class="marquee">
    <div class="marquee__track">
      <span class="marquee__item">Agencies</span>
      <span class="marquee__item">Tradespeople</span>
      <span class="marquee__item">Coaches</span>
      <span class="marquee__item">Clinics</span>
      <span class="marquee__item">Consultants</span>
      <span class="marquee__item">E-commerce</span>
      <span class="marquee__item">Property</span>
      <span class="marquee__item">Accountants</span>
      <span class="marquee__item">Freelancers</span>
      <span class="marquee__item">Startups</span>
      <!-- Duplicate for seamless loop -->
      <span class="marquee__item">Agencies</span>
      <span class="marquee__item">Tradespeople</span>
      <span class="marquee__item">Coaches</span>
      <span class="marquee__item">Clinics</span>
      <span class="marquee__item">Consultants</span>
      <span class="marquee__item">E-commerce</span>
      <span class="marquee__item">Property</span>
      <span class="marquee__item">Accountants</span>
      <span class="marquee__item">Freelancers</span>
      <span class="marquee__item">Startups</span>
    </div>
  </div>

  <!-- ===== STATS ===== -->
  <section class="stats" id="stats">
    <div class="stats__grid">
      <div class="stats__item">
        <div class="stats__number" data-target="10" data-suffix="+">0</div>
        <div class="stats__label">Hours saved per week</div>
      </div>
      <div class="stats__item">
        <div class="stats__number" data-target="30" data-suffix="">0</div>
        <div class="stats__label">Minute free assessment</div>
      </div>
      <div class="stats__item">
        <div class="stats__number" data-target="0" data-suffix="">0</div>
        <div class="stats__label">Technical skills needed</div>
      </div>
    </div>
  </section>

  <!-- ===== HOW IT WORKS ===== -->
  <section class="how-it-works" id="how-it-works">
    <div class="how-it-works__title">
      <p class="section-label">How It Works</p>
      <h2>Three steps. Ten hours back.</h2>
    </div>
    <div class="bento">
      <div class="bento__card bento__card--full">
        <div class="bento__num">01</div>
        <h3>Book Your Free 30-Min Call</h3>
        <p>We audit where your time actually goes — and pinpoint the tasks AI can take off your plate this week. No sales pitch, just an honest look at where you're leaving hours on the table.</p>
      </div>
      <div class="bento__card">
        <div class="bento__num">02</div>
        <h3>Get Your Action Plan</h3>
        <p>A personalised roadmap of quick wins — tools and workflows you can implement in days, not months. No jargon, no fluff, just what works for your business.</p>
      </div>
      <div class="bento__card">
        <div class="bento__num">03</div>
        <h3>See Results Fast</h3>
        <p>Start reclaiming hours immediately. Most clients see 5–10 hours saved in their first week of implementation.</p>
      </div>
    </div>
  </section>

  <!-- ===== WHO IT'S FOR ===== -->
  <section class="who-its-for" id="who-its-for">
    <div class="who-its-for__title">
      <p class="section-label">Is This For You?</p>
      <h2>Straight talk. No wasted calls.</h2>
    </div>
    <div class="who-its-for__grid">
      <div class="who-its-for__card who-its-for__card--for">
        <h3>This is for you if&hellip;</h3>
        <ul class="who-its-for__list">
          <li class="who-its-for__item">
            <span class="who-its-for__icon">&check;</span>
            You run a business with 5–50 employees
          </li>
          <li class="who-its-for__item">
            <span class="who-its-for__icon">&check;</span>
            You're doing tasks you know could be automated
          </li>
          <li class="who-its-for__item">
            <span class="who-its-for__icon">&check;</span>
            You've tried ChatGPT but aren't using it systematically
          </li>
          <li class="who-its-for__item">
            <span class="who-its-for__icon">&check;</span>
            You want practical wins this week, not a 12-week course
          </li>
          <li class="who-its-for__item">
            <span class="who-its-for__icon">&check;</span>
            You can spare 30 minutes for a call that could save you 10 hours
          </li>
        </ul>
      </div>
      <div class="who-its-for__card who-its-for__card--not">
        <h3>This isn't for you if&hellip;</h3>
        <ul class="who-its-for__list">
          <li class="who-its-for__item">
            <span class="who-its-for__icon">&times;</span>
            You want someone to do everything for you with zero input
          </li>
          <li class="who-its-for__item">
            <span class="who-its-for__icon">&times;</span>
            You're not willing to spend 30–60 minutes learning a new tool
          </li>
          <li class="who-its-for__item">
            <span class="who-its-for__icon">&times;</span>
            You're looking for magic, not a realistic roadmap
          </li>
          <li class="who-its-for__item">
            <span class="who-its-for__icon">&times;</span>
            You don't have any repeatable tasks in your business
          </li>
        </ul>
      </div>
    </div>
  </section>

  <!-- ===== TESTIMONIALS ===== -->
  <section class="testimonials" id="testimonials">
    <div class="testimonials__title">
      <p class="section-label">Social Proof</p>
      <h2>What Business Owners Are Saying</h2>
    </div>
    <div class="testimonials__grid">
      <div class="testimonial-card glass-card">
        <div class="testimonial-card__stars">&starf;&starf;&starf;&starf;&starf;</div>
        <p class="testimonial-card__quote">"I was spending 3 hours a day on admin alone. After one call with TimeProfit, I had a system that cut that to 40 minutes. Genuinely wish I'd done this sooner."</p>
        <div class="testimonial-card__author">
          <div class="testimonial-card__avatar">JM</div>
          <div>
            <div class="testimonial-card__name">James Mitchell</div>
            <div class="testimonial-card__role">Director, Mitchell Plumbing &amp; Heating</div>
          </div>
        </div>
      </div>
      <div class="testimonial-card glass-card">
        <div class="testimonial-card__stars">&starf;&starf;&starf;&starf;&starf;</div>
        <p class="testimonial-card__quote">"I thought AI was just for big tech companies. TimeProfit showed me tools I could use immediately — no coding, no courses. I got 8 hours back in my first week."</p>
        <div class="testimonial-card__author">
          <div class="testimonial-card__avatar">SK</div>
          <div>
            <div class="testimonial-card__name">Sarah Khan</div>
            <div class="testimonial-card__role">Founder, Bright Path Coaching</div>
          </div>
        </div>
      </div>
      <div class="testimonial-card glass-card">
        <div class="testimonial-card__stars">&starf;&starf;&starf;&starf;&starf;</div>
        <p class="testimonial-card__quote">"The free call alone was worth more than the last course I paid £500 for. Practical, no-nonsense advice that I actually implemented the same day."</p>
        <div class="testimonial-card__author">
          <div class="testimonial-card__avatar">RL</div>
          <div>
            <div class="testimonial-card__name">Rob Lewis</div>
            <div class="testimonial-card__role">Owner, Lewis &amp; Co Accountants</div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ===== FAQ ===== -->
  <section class="faq" id="faq">
    <div class="faq__title">
      <h2>Questions? Sorted.</h2>
    </div>
    <div class="faq__list">
      <div class="faq__item">
        <button class="faq__question">
          <span class="faq__question-text">I'm not technical — will this still work for me?</span>
          <span class="faq__icon">+</span>
        </button>
        <div class="faq__answer">
          <div class="faq__answer-inner">That's exactly who we built this for. If you can send an email, you can use what we recommend. No coding, no complex setup — just practical tools that slot into your existing workflow.</div>
        </div>
      </div>
      <div class="faq__item">
        <button class="faq__question">
          <span class="faq__question-text">What happens on the 30-minute call?</span>
          <span class="faq__icon">+</span>
        </button>
        <div class="faq__answer">
          <div class="faq__answer-inner">We start by understanding how you currently spend your time — the tasks that eat your hours, the workflows that feel clunky. Then we identify the biggest opportunities where AI can make an immediate difference. You'll walk away with at least 2–3 actionable quick wins, whether or not you work with us further.</div>
        </div>
      </div>
      <div class="faq__item">
        <button class="faq__question">
          <span class="faq__question-text">Is this just ChatGPT prompts?</span>
          <span class="faq__icon">+</span>
        </button>
        <div class="faq__answer">
          <div class="faq__answer-inner">Not even close. ChatGPT is one tool in a much larger toolkit. We look at your entire workflow and recommend the right combination of AI tools — from automation platforms to specialist software — that fits your specific business. Some of the biggest time savings come from tools most people have never heard of.</div>
        </div>
      </div>
      <div class="faq__item">
        <button class="faq__question">
          <span class="faq__question-text">What kind of businesses do you work with?</span>
          <span class="faq__icon">+</span>
        </button>
        <div class="faq__answer">
          <div class="faq__answer-inner">Any service-based business with 5–50 employees. We've worked with agencies, trades, coaches, accountants, clinics, property companies, and more. If you have repeatable tasks and limited time, we can almost certainly help.</div>
        </div>
      </div>
      <div class="faq__item">
        <button class="faq__question">
          <span class="faq__question-text">How quickly will I see results?</span>
          <span class="faq__icon">+</span>
        </button>
        <div class="faq__answer">
          <div class="faq__answer-inner">Most clients implement their first quick win the same day as the call and see measurable time savings within the first week. We're not talking about months of setup — these are changes you can make in 30–60 minutes that pay off immediately.</div>
        </div>
      </div>
      <div class="faq__item">
        <button class="faq__question">
          <span class="faq__question-text">What happens after the free call?</span>
          <span class="faq__icon">+</span>
        </button>
        <div class="faq__answer">
          <div class="faq__answer-inner">You'll have actionable recommendations you can implement yourself — no obligation. If you want deeper support, we offer ongoing consultancy packages to help you systematically reclaim more time across your entire business. But the free call stands on its own.</div>
        </div>
      </div>
    </div>
  </section>

  <!-- ===== FINAL CTA ===== -->
  <section class="final-cta" id="book">
    <div class="glow-orb glow-orb--large"></div>
    <div class="glow-orb glow-orb--small"></div>
    <div class="container">
      <p class="section-label">Limited Availability</p>
      <h2>Ready to get 10 hours back?</h2>
      <p class="final-cta__sub">Book your free 30-minute assessment. No strings, no sales pitch — just an honest look at where AI can save you real time.</p>

      <div class="final-cta__spots">
        <span class="final-cta__spot final-cta__spot--taken"></span>
        <span class="final-cta__spot final-cta__spot--taken"></span>
        <span class="final-cta__spot final-cta__spot--available"></span>
        <span class="final-cta__spot final-cta__spot--available"></span>
        <span class="final-cta__spot final-cta__spot--available"></span>
      </div>

      <!-- Calendly inline widget — replace YOUR_CALENDLY_URL -->
      <div class="final-cta__calendly" id="calendly-embed">
        <div style="padding:60px 20px;text-align:center;color:var(--text-muted);font-size:14px;">
          Calendly booking widget loads here.<br>
          Replace <code>YOUR_CALENDLY_URL</code> in js/main.js with your Calendly link.
        </div>
      </div>

      <p class="final-cta__fallback">Prefer email? Reach us at <a href="mailto:hello@timeprofit.co.uk">hello@timeprofit.co.uk</a></p>
    </div>
  </section>

  <!-- ===== FOOTER ===== -->
  <footer class="footer">
    <div class="footer__grid">
      <div>
        <h4 class="footer__heading">Navigate</h4>
        <a href="#hero" class="footer__link">Home</a>
        <a href="#how-it-works" class="footer__link">How It Works</a>
        <a href="quiz.html" class="footer__link">AI Quiz</a>
        <a href="blog.html" class="footer__link">Blog</a>
      </div>
      <div>
        <h4 class="footer__heading">Contact</h4>
        <a href="mailto:hello@timeprofit.co.uk" class="footer__link">hello@timeprofit.co.uk</a>
        <a href="#book" class="footer__link">Book a Free Call</a>
      </div>
      <div>
        <h4 class="footer__heading">Legal</h4>
        <a href="#" class="footer__link">Privacy Policy</a>
        <a href="#" class="footer__link">Terms of Service</a>
      </div>
    </div>
    <div class="footer__bar">
      &copy; 2026 TimeProfit. All rights reserved.
    </div>
  </footer>

  <script src="js/main.js"></script>
</body>
</html>
```

- [ ] **Step 2: Open `index.html` in a browser to verify all sections render**

Expected: Dark background, all 10 sections visible (no JS interactions yet). Text should be styled with correct fonts and colours.

- [ ] **Step 3: Commit**

```bash
git add index.html
git commit -m "feat: add complete landing page HTML with all 10 sections"
```

---

### Task 7: Landing Page JavaScript — Nav, FAQ Accordion, Counters, Calendly

**Files:**
- Create: `js/main.js`

- [ ] **Step 1: Create `js/main.js` with all landing page interactions**

```javascript
/* ============================================
   TimeProfit — Main JS
   Nav scroll, mobile menu, FAQ accordion,
   animated counters, Calendly lazy-load
   ============================================ */

(function () {
  'use strict';

  // --- Nav scroll effect ---
  const nav = document.getElementById('nav');

  function handleNavScroll() {
    if (window.scrollY > 50) {
      nav.classList.add('nav--scrolled');
    } else {
      nav.classList.remove('nav--scrolled');
    }
  }

  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();

  // --- Mobile menu ---
  const hamburger = document.getElementById('hamburger');
  const drawer = document.getElementById('nav-drawer');
  const overlay = document.getElementById('nav-overlay');

  function openDrawer() {
    hamburger.classList.add('active');
    drawer.classList.add('open');
    overlay.style.display = 'block';
    requestAnimationFrame(function () {
      overlay.classList.add('visible');
    });
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    hamburger.classList.remove('active');
    drawer.classList.remove('open');
    overlay.classList.remove('visible');
    setTimeout(function () {
      overlay.style.display = 'none';
    }, 300);
    document.body.style.overflow = '';
  }

  if (hamburger) {
    hamburger.addEventListener('click', function () {
      if (drawer.classList.contains('open')) {
        closeDrawer();
      } else {
        openDrawer();
      }
    });
  }

  if (overlay) {
    overlay.addEventListener('click', closeDrawer);
  }

  // Close drawer when clicking a link
  var drawerLinks = drawer ? drawer.querySelectorAll('.nav__link, .nav__cta') : [];
  drawerLinks.forEach(function (link) {
    link.addEventListener('click', closeDrawer);
  });

  // --- FAQ Accordion ---
  var faqItems = document.querySelectorAll('.faq__item');

  faqItems.forEach(function (item) {
    var question = item.querySelector('.faq__question');
    var answer = item.querySelector('.faq__answer');

    question.addEventListener('click', function () {
      var isActive = item.classList.contains('active');

      // Close all
      faqItems.forEach(function (other) {
        other.classList.remove('active');
        var otherAnswer = other.querySelector('.faq__answer');
        if (otherAnswer) {
          otherAnswer.style.maxHeight = null;
        }
      });

      // Open clicked (if it wasn't already open)
      if (!isActive) {
        item.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  // --- Animated Number Counters ---
  var counters = document.querySelectorAll('.stats__number');
  var countersAnimated = false;

  function animateCounter(el) {
    var target = parseInt(el.getAttribute('data-target'), 10);
    var suffix = el.getAttribute('data-suffix') || '';
    var duration = 2000;
    var startTime = null;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      // Ease out cubic
      var eased = 1 - Math.pow(1 - progress, 3);
      var current = Math.round(eased * target);
      el.textContent = current + suffix;

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }

    requestAnimationFrame(step);
  }

  if (counters.length > 0) {
    var statsObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && !countersAnimated) {
          countersAnimated = true;
          counters.forEach(animateCounter);
          statsObserver.disconnect();
        }
      });
    }, { threshold: 0.3 });

    var statsSection = document.getElementById('stats');
    if (statsSection) {
      statsObserver.observe(statsSection);
    }
  }

  // --- Calendly Lazy Load ---
  var calendlyContainer = document.getElementById('calendly-embed');

  if (calendlyContainer) {
    var calendlyObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          // Replace YOUR_CALENDLY_URL with the actual Calendly link
          var calendlyUrl = 'YOUR_CALENDLY_URL';

          if (calendlyUrl !== 'YOUR_CALENDLY_URL') {
            calendlyContainer.innerHTML =
              '<iframe src="' + calendlyUrl + '" ' +
              'width="100%" height="600" frameborder="0" ' +
              'style="border-radius:16px;background:var(--surface);" ' +
              'title="Book a free call with TimeProfit"></iframe>';
          }

          calendlyObserver.disconnect();
        }
      });
    }, { threshold: 0.1 });

    calendlyObserver.observe(calendlyContainer);
  }

})();
```

- [ ] **Step 2: Open `index.html` in browser and verify interactions**

Test checklist:
- Scroll down: nav gets `nav--scrolled` class (blurred background)
- Click FAQ questions: accordion opens/closes with animation
- Scroll to stats: numbers count up from 0
- Resize to mobile width: hamburger appears, drawer opens/closes

- [ ] **Step 3: Commit**

```bash
git add js/main.js
git commit -m "feat: add landing page JS — nav scroll, mobile menu, FAQ accordion, animated counters, Calendly lazy-load"
```

---

### Task 8: quiz.html — AI Readiness Quiz Page

**Files:**
- Create: `quiz.html`

- [ ] **Step 1: Create `quiz.html` with full quiz structure**

```html
<!DOCTYPE html>
<html lang="en-GB">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Take the free AI Readiness Quiz and find out how much time your business could save with AI.">
  <title>AI Readiness Quiz — TimeProfit</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Sora:wght@400;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="css/styles.css">
</head>
<body>

  <!-- ===== NAVIGATION ===== -->
  <nav class="nav" id="nav">
    <a href="/" class="nav__logo">time<span>profit</span></a>
    <div class="nav__links">
      <a href="index.html#how-it-works" class="nav__link">How It Works</a>
      <a href="quiz.html" class="nav__link">Quiz</a>
      <a href="index.html#who-its-for" class="nav__link">Who It's For</a>
      <a href="index.html#faq" class="nav__link">FAQ</a>
      <a href="index.html#book" class="nav__cta">Book Free Call</a>
    </div>
    <div class="nav__hamburger" id="hamburger" aria-label="Open menu">
      <span></span>
      <span></span>
      <span></span>
    </div>
  </nav>

  <div class="nav__overlay" id="nav-overlay"></div>
  <div class="nav__drawer" id="nav-drawer">
    <a href="index.html#how-it-works" class="nav__link">How It Works</a>
    <a href="quiz.html" class="nav__link">Quiz</a>
    <a href="index.html#who-its-for" class="nav__link">Who It's For</a>
    <a href="index.html#faq" class="nav__link">FAQ</a>
    <a href="index.html#book" class="nav__cta">Book Free Call</a>
  </div>

  <!-- ===== QUIZ CONTAINER ===== -->
  <main class="quiz" id="quiz">
    <div class="quiz__container">

      <!-- Progress bar -->
      <div class="quiz__progress">
        <div class="quiz__progress-bar" id="progress-bar"></div>
      </div>

      <!-- Intro screen -->
      <div class="quiz__screen quiz__screen--active" data-screen="intro">
        <h1>How AI-Ready Is Your Business?</h1>
        <p class="quiz__intro-sub">Answer 7 quick questions and get a personalised score with actionable recommendations. Takes about 2 minutes.</p>
        <button class="btn-primary quiz__start" id="quiz-start">Start the Quiz <span>&rarr;</span></button>
      </div>

      <!-- Question 1 -->
      <div class="quiz__screen" data-screen="q1">
        <p class="quiz__step-label">Question 1 of 7</p>
        <h2>How many hours per week do you spend on admin tasks?</h2>
        <div class="quiz__options">
          <button class="quiz__option glass-card" data-value="0">Less than 2 hours</button>
          <button class="quiz__option glass-card" data-value="5">2–5 hours</button>
          <button class="quiz__option glass-card" data-value="10">5–10 hours</button>
          <button class="quiz__option glass-card" data-value="15">10+ hours</button>
        </div>
      </div>

      <!-- Question 2 -->
      <div class="quiz__screen" data-screen="q2">
        <p class="quiz__step-label">Question 2 of 7</p>
        <h2>How do you currently handle marketing content?</h2>
        <div class="quiz__options">
          <button class="quiz__option glass-card" data-value="0">I outsource everything</button>
          <button class="quiz__option glass-card" data-value="5">I do it manually myself</button>
          <button class="quiz__option glass-card" data-value="10">I use some templates</button>
          <button class="quiz__option glass-card" data-value="15">I use AI tools already</button>
        </div>
      </div>

      <!-- Question 3 -->
      <div class="quiz__screen" data-screen="q3">
        <p class="quiz__step-label">Question 3 of 7</p>
        <h2>Do you use any AI tools right now?</h2>
        <div class="quiz__options">
          <button class="quiz__option glass-card" data-value="0">No, never tried</button>
          <button class="quiz__option glass-card" data-value="5">I've dabbled a bit</button>
          <button class="quiz__option glass-card" data-value="15">Yes, regularly</button>
        </div>
      </div>

      <!-- Question 4 -->
      <div class="quiz__screen" data-screen="q4">
        <p class="quiz__step-label">Question 4 of 7</p>
        <h2>How many employees do you have?</h2>
        <div class="quiz__options">
          <button class="quiz__option glass-card" data-value="5">Just me</button>
          <button class="quiz__option glass-card" data-value="10">2–10</button>
          <button class="quiz__option glass-card" data-value="15">11–50</button>
          <button class="quiz__option glass-card" data-value="10">50+</button>
        </div>
      </div>

      <!-- Question 5 -->
      <div class="quiz__screen" data-screen="q5">
        <p class="quiz__step-label">Question 5 of 7</p>
        <h2>What's your biggest time drain?</h2>
        <div class="quiz__options">
          <button class="quiz__option glass-card" data-value="15">Admin &amp; paperwork</button>
          <button class="quiz__option glass-card" data-value="15">Marketing &amp; content</button>
          <button class="quiz__option glass-card" data-value="10">Client communication</button>
          <button class="quiz__option glass-card" data-value="10">Reporting &amp; data</button>
          <button class="quiz__option glass-card" data-value="5">Other</button>
        </div>
      </div>

      <!-- Question 6 -->
      <div class="quiz__screen" data-screen="q6">
        <p class="quiz__step-label">Question 6 of 7</p>
        <h2>How comfortable are you trying new software?</h2>
        <div class="quiz__options">
          <button class="quiz__option glass-card" data-value="0">Not comfortable at all</button>
          <button class="quiz__option glass-card" data-value="5">I'll try if someone shows me</button>
          <button class="quiz__option glass-card" data-value="10">Fairly comfortable</button>
          <button class="quiz__option glass-card" data-value="15">I love trying new tools</button>
        </div>
      </div>

      <!-- Question 7 -->
      <div class="quiz__screen" data-screen="q7">
        <p class="quiz__step-label">Question 7 of 7</p>
        <h2>Would you invest 30–60 minutes to save 10+ hours per week?</h2>
        <div class="quiz__options">
          <button class="quiz__option glass-card" data-value="15">Absolutely</button>
          <button class="quiz__option glass-card" data-value="10">Probably, if it's straightforward</button>
          <button class="quiz__option glass-card" data-value="0">Not sure</button>
        </div>
      </div>

      <!-- Results screen -->
      <div class="quiz__screen" data-screen="results">
        <div class="quiz__results">
          <div class="quiz__score-ring" id="score-ring">
            <svg viewBox="0 0 120 120" width="160" height="160">
              <circle cx="60" cy="60" r="52" fill="none" stroke="var(--border)" stroke-width="8"/>
              <circle cx="60" cy="60" r="52" fill="none" stroke="var(--primary)" stroke-width="8"
                      stroke-linecap="round" stroke-dasharray="327" stroke-dashoffset="327"
                      transform="rotate(-90 60 60)" id="score-circle"/>
            </svg>
            <div class="quiz__score-value" id="score-value">0</div>
          </div>
          <h2 id="results-title">Calculating...</h2>
          <p class="quiz__results-desc" id="results-desc"></p>
          <div class="quiz__recommendations" id="recommendations"></div>
          <a href="index.html#book" class="btn-primary" style="margin-top:32px;">Book Your Free Call to Discuss Your Results <span>&rarr;</span></a>
        </div>
      </div>

    </div>
  </main>

  <!-- ===== FOOTER ===== -->
  <footer class="footer">
    <div class="footer__grid">
      <div>
        <h4 class="footer__heading">Navigate</h4>
        <a href="index.html" class="footer__link">Home</a>
        <a href="index.html#how-it-works" class="footer__link">How It Works</a>
        <a href="quiz.html" class="footer__link">AI Quiz</a>
        <a href="blog.html" class="footer__link">Blog</a>
      </div>
      <div>
        <h4 class="footer__heading">Contact</h4>
        <a href="mailto:hello@timeprofit.co.uk" class="footer__link">hello@timeprofit.co.uk</a>
        <a href="index.html#book" class="footer__link">Book a Free Call</a>
      </div>
      <div>
        <h4 class="footer__heading">Legal</h4>
        <a href="#" class="footer__link">Privacy Policy</a>
        <a href="#" class="footer__link">Terms of Service</a>
      </div>
    </div>
    <div class="footer__bar">
      &copy; 2026 TimeProfit. All rights reserved.
    </div>
  </footer>

  <script src="js/quiz.js"></script>
</body>
</html>
```

- [ ] **Step 2: Commit**

```bash
git add quiz.html
git commit -m "feat: add AI readiness quiz page with 7 questions and results screen"
```

---

### Task 9: Quiz Styles + Quiz JavaScript

**Files:**
- Modify: `css/styles.css` (append quiz styles)
- Create: `js/quiz.js`

- [ ] **Step 1: Append quiz styles to `css/styles.css`**

```css
/* ============================================
   Quiz Page
   ============================================ */
.quiz {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 120px 48px 80px;
}

.quiz__container {
  max-width: 700px;
  width: 100%;
  position: relative;
}

.quiz__progress {
  width: 100%;
  height: 4px;
  background: var(--border);
  border-radius: 4px;
  margin-bottom: 48px;
  overflow: hidden;
}

.quiz__progress-bar {
  height: 100%;
  background: linear-gradient(90deg, var(--primary), var(--primary-light));
  border-radius: 4px;
  width: 0%;
  transition: width 0.5s ease;
}

.quiz__screen {
  display: none;
  animation: quizSlideIn 0.4s ease;
}

.quiz__screen--active {
  display: block;
}

@keyframes quizSlideIn {
  from {
    opacity: 0;
    transform: translateX(30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.quiz h1 {
  margin-bottom: 16px;
}

.quiz h2 {
  margin-bottom: 32px;
}

.quiz__intro-sub {
  font-size: 18px;
  color: var(--text-muted);
  margin-bottom: 40px;
  max-width: 500px;
}

.quiz__step-label {
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 3px;
  color: var(--primary);
  font-weight: 500;
  margin-bottom: 16px;
}

.quiz__options {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.quiz__option {
  display: block;
  width: 100%;
  text-align: left;
  padding: 20px 24px;
  font-size: 15px;
  color: var(--text);
  cursor: pointer;
  font-family: var(--font-body);
  transition: border-color 0.3s, background 0.3s;
}

.quiz__option:hover {
  border-color: rgba(244, 63, 94, 0.3);
  background: rgba(244, 63, 94, 0.06);
}

.quiz__option--selected {
  border-color: var(--primary) !important;
  background: rgba(244, 63, 94, 0.08) !important;
}

/* Results */
.quiz__results {
  text-align: center;
}

.quiz__score-ring {
  position: relative;
  display: inline-block;
  margin-bottom: 32px;
}

.quiz__score-value {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-family: var(--font-display);
  font-size: 48px;
  font-weight: 800;
  color: var(--text);
}

.quiz__results-desc {
  font-size: 18px;
  color: var(--text-muted);
  margin-bottom: 32px;
  max-width: 500px;
  margin-left: auto;
  margin-right: auto;
}

.quiz__recommendations {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 500px;
  margin: 0 auto;
}

.quiz__rec {
  padding: 20px 24px;
  text-align: left;
  font-size: 14px;
  color: var(--text-muted);
  line-height: 1.6;
}

.quiz__rec strong {
  color: var(--text);
  display: block;
  margin-bottom: 4px;
}

@media (max-width: 768px) {
  .quiz {
    padding: 100px 20px 60px;
  }
}
```

- [ ] **Step 2: Create `js/quiz.js`**

```javascript
/* ============================================
   TimeProfit — Quiz Logic
   Multi-step form, scoring, results
   ============================================ */

(function () {
  'use strict';

  var screens = document.querySelectorAll('.quiz__screen');
  var progressBar = document.getElementById('progress-bar');
  var startBtn = document.getElementById('quiz-start');
  var score = 0;
  var currentScreen = 0;
  var totalQuestions = 7;

  // Screen order: intro, q1, q2, q3, q4, q5, q6, q7, results
  var screenOrder = ['intro', 'q1', 'q2', 'q3', 'q4', 'q5', 'q6', 'q7', 'results'];
  var answers = {};

  function showScreen(name) {
    screens.forEach(function (s) {
      s.classList.remove('quiz__screen--active');
    });
    var target = document.querySelector('[data-screen="' + name + '"]');
    if (target) {
      target.classList.add('quiz__screen--active');
    }

    // Update progress
    var idx = screenOrder.indexOf(name);
    if (idx <= 0) {
      progressBar.style.width = '0%';
    } else if (name === 'results') {
      progressBar.style.width = '100%';
    } else {
      var pct = (idx / totalQuestions) * 100;
      progressBar.style.width = pct + '%';
    }
  }

  // Start button
  if (startBtn) {
    startBtn.addEventListener('click', function () {
      showScreen('q1');
    });
  }

  // Option clicks
  document.querySelectorAll('.quiz__option').forEach(function (option) {
    option.addEventListener('click', function () {
      var screen = option.closest('.quiz__screen');
      var screenName = screen.getAttribute('data-screen');
      var value = parseInt(option.getAttribute('data-value'), 10);

      // Highlight selected
      screen.querySelectorAll('.quiz__option').forEach(function (o) {
        o.classList.remove('quiz__option--selected');
      });
      option.classList.add('quiz__option--selected');

      // Save answer
      answers[screenName] = value;
      score = 0;
      Object.keys(answers).forEach(function (key) {
        score += answers[key];
      });

      // Advance after short delay
      setTimeout(function () {
        var idx = screenOrder.indexOf(screenName);
        var next = screenOrder[idx + 1];
        if (next === 'results') {
          showResults();
        }
        showScreen(next);
      }, 400);
    });
  });

  function showResults() {
    // Normalise score to 0-100
    var maxPossible = 15 * totalQuestions; // 105
    var normalised = Math.round((score / maxPossible) * 100);

    // Animate score ring
    var circle = document.getElementById('score-circle');
    var scoreValue = document.getElementById('score-value');
    var circumference = 327; // 2 * PI * 52
    var offset = circumference - (normalised / 100) * circumference;

    setTimeout(function () {
      circle.style.transition = 'stroke-dashoffset 1.5s ease';
      circle.style.strokeDashoffset = offset;
    }, 100);

    // Animate number
    var duration = 1500;
    var startTime = null;
    function animateScore(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      scoreValue.textContent = Math.round(eased * normalised);
      if (progress < 1) requestAnimationFrame(animateScore);
    }
    requestAnimationFrame(animateScore);

    // Set title and description
    var title = document.getElementById('results-title');
    var desc = document.getElementById('results-desc');
    var recs = document.getElementById('recommendations');

    if (normalised >= 70) {
      title.textContent = 'AI Ready';
      desc.textContent = "Your business is primed for AI. You're already ahead of most — a focused strategy could unlock serious time savings across your operations.";
    } else if (normalised >= 40) {
      title.textContent = 'Getting There';
      desc.textContent = "You've got a solid foundation. There are clear opportunities to systematise what you're doing and save significant hours each week.";
    } else {
      title.textContent = 'Untapped Potential';
      desc.textContent = "There's a massive opportunity here. The tasks eating your time are exactly the ones AI handles best — you just need the right roadmap.";
    }

    // Build recommendations based on answers
    var recHTML = '';

    if (answers.q1 >= 10) {
      recHTML += '<div class="quiz__rec glass-card"><strong>Automate your admin</strong>Tools like Zapier and AI assistants can handle scheduling, invoicing, and data entry — saving you 5+ hours per week.</div>';
    }
    if (answers.q2 <= 5) {
      recHTML += '<div class="quiz__rec glass-card"><strong>Streamline your marketing</strong>AI writing tools can draft social posts, emails, and blog content in minutes. No more staring at blank pages.</div>';
    }
    if (answers.q3 <= 5) {
      recHTML += '<div class="quiz__rec glass-card"><strong>Start with quick wins</strong>You don\'t need to overhaul everything. One or two AI tools in the right places can transform your week.</div>';
    }
    if (answers.q5 >= 15) {
      recHTML += '<div class="quiz__rec glass-card"><strong>Target your biggest drain</strong>The area eating most of your time is exactly where AI can make the biggest impact. Let\'s focus there first.</div>';
    }

    // Always show at least one rec
    if (recHTML === '') {
      recHTML = '<div class="quiz__rec glass-card"><strong>Get a personalised plan</strong>Your answers show unique opportunities. A 30-minute call will pinpoint exactly where AI saves you the most time.</div>';
    }

    recs.innerHTML = recHTML;
  }

  // --- Nav scroll (shared with main) ---
  var nav = document.getElementById('nav');
  window.addEventListener('scroll', function () {
    if (window.scrollY > 50) {
      nav.classList.add('nav--scrolled');
    } else {
      nav.classList.remove('nav--scrolled');
    }
  }, { passive: true });

  // --- Mobile menu (shared with main) ---
  var hamburger = document.getElementById('hamburger');
  var drawer = document.getElementById('nav-drawer');
  var overlay = document.getElementById('nav-overlay');

  if (hamburger) {
    hamburger.addEventListener('click', function () {
      var isOpen = drawer.classList.contains('open');
      hamburger.classList.toggle('active');
      drawer.classList.toggle('open');
      if (!isOpen) {
        overlay.style.display = 'block';
        requestAnimationFrame(function () { overlay.classList.add('visible'); });
        document.body.style.overflow = 'hidden';
      } else {
        overlay.classList.remove('visible');
        setTimeout(function () { overlay.style.display = 'none'; }, 300);
        document.body.style.overflow = '';
      }
    });
  }

  if (overlay) {
    overlay.addEventListener('click', function () {
      hamburger.classList.remove('active');
      drawer.classList.remove('open');
      overlay.classList.remove('visible');
      setTimeout(function () { overlay.style.display = 'none'; }, 300);
      document.body.style.overflow = '';
    });
  }

})();
```

- [ ] **Step 3: Open `quiz.html` in browser and verify**

Test checklist:
- Start button advances to question 1
- Clicking an option advances to next question
- Progress bar fills as you go
- Results screen shows animated score ring, title, description, and recommendations
- Mobile nav works

- [ ] **Step 4: Commit**

```bash
git add css/styles.css js/quiz.js
git commit -m "feat: add quiz page styles and multi-step quiz logic with scoring and recommendations"
```

---

### Task 10: blog.html — Blog Listing Page

**Files:**
- Create: `blog.html`
- Modify: `css/styles.css` (append blog styles)

- [ ] **Step 1: Append blog styles to `css/styles.css`**

```css
/* ============================================
   Blog Listing
   ============================================ */
.blog-hero {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 160px 48px 60px;
}

.blog-hero h1 {
  margin-bottom: 16px;
}

.blog-hero p {
  font-size: 18px;
  color: var(--text-muted);
  max-width: 500px;
}

.blog-grid {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 0 48px 100px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}

.blog-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 20px;
  overflow: hidden;
  transition: border-color 0.3s, transform 0.2s;
}

.blog-card:hover {
  border-color: rgba(244, 63, 94, 0.2);
  transform: translateY(-2px);
}

.blog-card__image {
  height: 200px;
  background: linear-gradient(135deg, #110a0b, var(--surface));
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-dim);
  font-size: 13px;
}

.blog-card__body {
  padding: 28px 24px;
}

.blog-card__meta {
  display: flex;
  gap: 16px;
  font-size: 12px;
  color: var(--text-dim);
  margin-bottom: 12px;
}

.blog-card__title {
  font-family: var(--font-display);
  font-size: 20px;
  font-weight: 700;
  color: var(--text);
  margin-bottom: 8px;
  letter-spacing: -0.5px;
  line-height: 1.3;
}

.blog-card__excerpt {
  font-size: 14px;
  color: var(--text-muted);
  line-height: 1.6;
}

@media (max-width: 768px) {
  .blog-hero {
    padding: 120px 20px 40px;
  }
  .blog-grid {
    grid-template-columns: 1fr;
    padding: 0 20px 60px;
  }
}
```

- [ ] **Step 2: Create `blog.html`**

```html
<!DOCTYPE html>
<html lang="en-GB">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="AI insights and practical guides for business owners who want to save time and work smarter.">
  <title>Blog — TimeProfit</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Sora:wght@400;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="css/styles.css">
</head>
<body>

  <!-- ===== NAVIGATION ===== -->
  <nav class="nav nav--scrolled">
    <a href="/" class="nav__logo">time<span>profit</span></a>
    <div class="nav__links">
      <a href="index.html#how-it-works" class="nav__link">How It Works</a>
      <a href="quiz.html" class="nav__link">Quiz</a>
      <a href="index.html#who-its-for" class="nav__link">Who It's For</a>
      <a href="index.html#faq" class="nav__link">FAQ</a>
      <a href="index.html#book" class="nav__cta">Book Free Call</a>
    </div>
    <div class="nav__hamburger" id="hamburger" aria-label="Open menu">
      <span></span>
      <span></span>
      <span></span>
    </div>
  </nav>

  <div class="nav__overlay" id="nav-overlay"></div>
  <div class="nav__drawer" id="nav-drawer">
    <a href="index.html#how-it-works" class="nav__link">How It Works</a>
    <a href="quiz.html" class="nav__link">Quiz</a>
    <a href="index.html#who-its-for" class="nav__link">Who It's For</a>
    <a href="index.html#faq" class="nav__link">FAQ</a>
    <a href="index.html#book" class="nav__cta">Book Free Call</a>
  </div>

  <!-- ===== BLOG HERO ===== -->
  <section class="blog-hero">
    <p class="section-label">Blog</p>
    <h1>Insights &amp; Guides</h1>
    <p>Practical AI tips for business owners who'd rather save time than read about saving time.</p>
  </section>

  <!-- ===== BLOG GRID ===== -->
  <div class="blog-grid">

    <a href="#" class="blog-card">
      <div class="blog-card__image">Article image</div>
      <div class="blog-card__body">
        <div class="blog-card__meta">
          <span>23 Apr 2026</span>
          <span>5 min read</span>
        </div>
        <h3 class="blog-card__title">5 AI Tools Every Small Business Should Be Using in 2026</h3>
        <p class="blog-card__excerpt">Skip the hype. These are the tools that actually save hours — tested by real business owners, not tech influencers.</p>
      </div>
    </a>

    <a href="#" class="blog-card">
      <div class="blog-card__image">Article image</div>
      <div class="blog-card__body">
        <div class="blog-card__meta">
          <span>18 Apr 2026</span>
          <span>4 min read</span>
        </div>
        <h3 class="blog-card__title">How One Accountant Saved 12 Hours a Week with AI</h3>
        <p class="blog-card__excerpt">From manual data entry to automated reports — a real case study from a 15-person accounting firm in Birmingham.</p>
      </div>
    </a>

    <a href="#" class="blog-card">
      <div class="blog-card__image">Article image</div>
      <div class="blog-card__body">
        <div class="blog-card__meta">
          <span>12 Apr 2026</span>
          <span>6 min read</span>
        </div>
        <h3 class="blog-card__title">The Non-Technical Guide to Automating Your Admin</h3>
        <p class="blog-card__excerpt">You don't need to code. You don't need a developer. Here's how to automate the boring stuff in an afternoon.</p>
      </div>
    </a>

    <a href="#" class="blog-card">
      <div class="blog-card__image">Article image</div>
      <div class="blog-card__body">
        <div class="blog-card__meta">
          <span>5 Apr 2026</span>
          <span>3 min read</span>
        </div>
        <h3 class="blog-card__title">Why Most Business Owners Give Up on AI (And How to Avoid It)</h3>
        <p class="blog-card__excerpt">It's not the technology that's the problem. It's the approach. Here's the mindset shift that makes AI actually stick.</p>
      </div>
    </a>

  </div>

  <!-- ===== FOOTER ===== -->
  <footer class="footer">
    <div class="footer__grid">
      <div>
        <h4 class="footer__heading">Navigate</h4>
        <a href="index.html" class="footer__link">Home</a>
        <a href="index.html#how-it-works" class="footer__link">How It Works</a>
        <a href="quiz.html" class="footer__link">AI Quiz</a>
        <a href="blog.html" class="footer__link">Blog</a>
      </div>
      <div>
        <h4 class="footer__heading">Contact</h4>
        <a href="mailto:hello@timeprofit.co.uk" class="footer__link">hello@timeprofit.co.uk</a>
        <a href="index.html#book" class="footer__link">Book a Free Call</a>
      </div>
      <div>
        <h4 class="footer__heading">Legal</h4>
        <a href="#" class="footer__link">Privacy Policy</a>
        <a href="#" class="footer__link">Terms of Service</a>
      </div>
    </div>
    <div class="footer__bar">
      &copy; 2026 TimeProfit. All rights reserved.
    </div>
  </footer>

  <script>
    // Mobile menu for blog page
    (function () {
      var hamburger = document.getElementById('hamburger');
      var drawer = document.getElementById('nav-drawer');
      var overlay = document.getElementById('nav-overlay');

      if (hamburger) {
        hamburger.addEventListener('click', function () {
          var isOpen = drawer.classList.contains('open');
          hamburger.classList.toggle('active');
          drawer.classList.toggle('open');
          if (!isOpen) {
            overlay.style.display = 'block';
            requestAnimationFrame(function () { overlay.classList.add('visible'); });
            document.body.style.overflow = 'hidden';
          } else {
            overlay.classList.remove('visible');
            setTimeout(function () { overlay.style.display = 'none'; }, 300);
            document.body.style.overflow = '';
          }
        });
      }

      if (overlay) {
        overlay.addEventListener('click', function () {
          hamburger.classList.remove('active');
          drawer.classList.remove('open');
          overlay.classList.remove('visible');
          setTimeout(function () { overlay.style.display = 'none'; }, 300);
          document.body.style.overflow = '';
        });
      }
    })();
  </script>
</body>
</html>
```

- [ ] **Step 3: Open `blog.html` in browser and verify**

Expected: Blog hero with title, 4 article cards in 2-column grid. Cards have hover effect. Mobile stacks to single column.

- [ ] **Step 4: Commit**

```bash
git add blog.html css/styles.css
git commit -m "feat: add blog listing page with placeholder articles and blog styles"
```

---

### Task 11: Final Polish — .gitignore, Verify All Pages

**Files:**
- Create: `.gitignore`

- [ ] **Step 1: Create `.gitignore`**

```
.superpowers/
.DS_Store
Thumbs.db
*.log
```

- [ ] **Step 2: Verify all three pages in browser**

Open each file and verify:
- `index.html` — All 10 sections render, FAQ accordion works, counters animate, marquee scrolls, mobile nav works
- `quiz.html` — Quiz advances through all 7 questions, results screen shows with animated score
- `blog.html` — Grid layout, hover effects, mobile responsive

- [ ] **Step 3: Commit everything**

```bash
git add .gitignore
git commit -m "chore: add .gitignore for superpowers and OS files"
```

- [ ] **Step 4: Push to GitHub**

```bash
git push -u origin master
```
