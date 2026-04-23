# TimeProfit Website — Design Spec

**Domain:** timeprofit.co.uk
**Purpose:** AI consultancy landing site for business owners who want to save time and make more money using AI, without needing technical knowledge.
**Target Avatar:** Business owners aged 30-40, running teams of 5-50 employees.
**Primary CTA:** Book a free 30-minute assessment call (first 5 users free).
**Secondary CTA:** Take the AI Readiness Quiz.
**Tertiary CTA:** Contact form (in footer/FAQ).

---

## Tech Stack

- Static HTML / CSS / JavaScript
- No build tools, no frameworks
- Hosted on GitHub Pages or Netlify
- Calendly embed for booking

### File Structure

```
index.html          Main landing page
quiz.html           AI Readiness Quiz (standalone page)
blog.html           Blog listing page (placeholder)
css/styles.css      Shared design system + all component styles
js/main.js          Landing page interactions (counters, marquee, accordion, spots counter)
js/quiz.js          Quiz logic and scoring
```

---

## Colour Palette: Dark Rose

| Token            | Hex       | Usage                                    |
|------------------|-----------|------------------------------------------|
| `--bg`           | `#0a0606` | Page background                          |
| `--surface`      | `#1f0f10` | Card backgrounds, elevated surfaces      |
| `--border`       | `#3b1519` | Borders, dividers                        |
| `--primary`      | `#f43f5e` | Buttons, key accents, interactive states |
| `--primary-light`| `#fb7185` | Secondary accents, hover states, links   |
| `--primary-glow` | `rgba(244,63,94,0.12)` | Ambient glow orbs, shadows    |
| `--text`         | `#fff1f2` | Headings, primary text                   |
| `--text-muted`   | `#6b4549` | Body text, descriptions                  |
| `--text-dim`     | `#3b1519` | Subtle labels, disabled states           |

---

## Typography

| Role       | Font   | Weight | Sizing                 |
|------------|--------|--------|------------------------|
| Headlines  | Sora   | 800    | 64px hero, 40px section, 20px card |
| Body       | Inter  | 400    | 15-18px                |
| Labels     | Inter  | 500    | 11-12px uppercase, 2-3px letter-spacing |
| Buttons    | Inter  | 700    | 14-15px                |

Letter-spacing: -2.5px on hero h1, -1.5px on section titles.

---

## Design Techniques

### 1. Ambient Glow Orbs
- Soft radial gradient circles (`--primary-glow`) positioned behind hero and final CTA sections.
- `filter: blur(120px)`, positioned absolutely, `pointer-events: none`.
- Two orbs per section: one large top-right, one smaller bottom-left.

### 2. Sora Display Font
- Google Fonts import: Sora 400, 600, 700, 800.
- Used exclusively for h1, h2, h3, and stat numbers.
- Inter for everything else (body, nav, buttons, labels).

### 3. Bento Grid Layouts
- "How It Works" section uses asymmetric grid: first card spans full width, cards 2 and 3 are side-by-side.
- Cards have subtle top-edge gradient border (`linear-gradient(90deg, transparent, rgba(244,63,94,0.2), transparent)`).
- Hover: border brightens to `rgba(244,63,94,0.2)`.

### 4. Animated Number Counters
- Stats section has 3 counters: "10+" hours saved, "30" minute call, "0" tech skills needed.
- Numbers count up from 0 when the section scrolls into viewport.
- Use `IntersectionObserver` to trigger, animate over 2 seconds with easing.
- Only animate once (first scroll into view).

### 5. Scrolling Marquee Bar
- Sits between hero and stats sections.
- Auto-scrolling horizontal strip of business types: "Agencies", "Tradespeople", "Coaches", "Clinics", "Consultants", "E-commerce", "Property", "Accountants", etc.
- Infinite loop using CSS animation (`translateX`), duplicated content for seamless wrap.
- Subtle separator dots between items.
- Muted text colour (`--text-muted`), no interaction needed.

### 6. Glassmorphism Cards
- Used for testimonial cards.
- `background: rgba(31,15,16,0.6)`, `backdrop-filter: blur(16px)`, `border: 1px solid rgba(244,63,94,0.1)`.
- Subtle inner glow on hover.

### 7. Live Spots Counter
- Appears in hero section as a badge: pulsing red dot + "Only X of 5 free spots remaining".
- Pill-shaped, `background: rgba(244,63,94,0.06)`, `border: 1px solid rgba(244,63,94,0.12)`.
- Dot uses CSS `@keyframes pulse` animation (opacity + box-shadow pulse).
- Also appears in final CTA section with visual dot indicators (filled = taken, glowing = available).

---

## Page 1: index.html — Landing Page

### Section 1: Navigation
- Fixed top, transparent background with `backdrop-filter: blur(20px)` on scroll.
- Left: Logo — "time" in white, "profit" in `--primary-light` gradient.
- Right: Links (How It Works, Quiz, Who It's For, FAQ) in `--text-muted`, hover to `--text`. Each link smooth-scrolls to the corresponding section on the page. "Quiz" links to quiz.html.
- Far right: "Book Free Call" button, `--primary` background, rounded.
- Mobile: Hamburger menu with slide-in drawer.

### Section 2: Hero
- **Badge:** Live spots counter (pulsing dot + "Only 3 of 5 free spots remaining").
- **Headline:** "Stop trading **hours** for guesswork." — "hours" uses `--primary` gradient text.
- **Sub-copy:** "We help business owners reclaim up to 10 hours a week using AI — no jargon, no courses, just results you'll see this week."
- **Buttons:** Primary "Book Your Free 30-Min Call →" with glow shadow. Secondary "Take the AI Quiz" with ghost/border style.
- **Social proof:** Avatar stack (3 coloured initials) + "Join 50+ business owners already saving 10hrs/week".
- **Ambient:** Two glow orbs behind content.

### Section 3: Marquee Strip
- Full-width scrolling bar of business categories served.
- Subtle top/bottom borders (`--border`).
- Items: Agencies | Tradespeople | Coaches | Clinics | Consultants | E-commerce | Property | Accountants | Freelancers | Startups

### Section 4: Stats
- 3-column grid with `1px` gap dividers (background trick).
- Each stat: large animated number (Sora 800, `--primary` gradient text) + label below (Inter, `--text-muted`).
- Stats: "10+" Hours saved per week | "30" Minute free assessment | "0" Technical skills needed.
- Rounded container with `--border` border.

### Section 5: How It Works
- Label: "HOW IT WORKS" (uppercase, `--primary`, letter-spaced).
- Title: "Three steps. Ten hours back." (Sora 800).
- Bento grid layout:
  - Card 1 (full width): "01 — Book Your Free 30-Min Call" — description of the audit call.
  - Card 2 (half): "02 — Get Your Action Plan" — personalised roadmap of quick wins.
  - Card 3 (half): "03 — See Results Fast" — most clients save 5-10 hours in week one.
- Cards have gradient top-edge border, step numbers in large faded gradient text.

### Section 6: Who It's For / Not For
- Two-column layout.
- Left column: "This is for you if..." with green check items:
  - You run a business with 5-50 employees
  - You're doing tasks you know could be automated
  - You've tried ChatGPT but aren't using it systematically
  - You want practical wins this week, not a 12-week course
  - You can spare 30 minutes for a call that could save you 10 hours
- Right column: "This isn't for you if..." with red cross items:
  - You want someone to do everything for you with zero input
  - You're not willing to spend 30-60 minutes learning a new tool
  - You're looking for magic, not a realistic roadmap
  - You don't have any repeatable tasks in your business
- Cards use glassmorphism styling with subtle green/red tinting.

### Section 7: Testimonials
- Section label + title: "What Business Owners Are Saying"
- 3 glassmorphism cards, each with:
  - Quote text
  - Name, role, company (placeholder)
  - Star rating (5 stars in `--primary`)
- Placeholder testimonials that sound realistic for UK business owners.

### Section 8: FAQ
- Title: "Questions? Sorted." (Sora 800)
- Accordion with 6 items, animated open/close (max-height transition):
  1. "I'm not technical — will this still work for me?"
  2. "What happens on the 30-minute call?"
  3. "Is this just ChatGPT prompts?"
  4. "What kind of businesses do you work with?"
  5. "How quickly will I see results?"
  6. "What happens after the free call?"
- Question text in `--text`, answer in `--text-muted`.
- Toggle icon (+ / −) in `--primary`.

### Section 9: Final CTA
- Ambient glow orbs behind section.
- Headline: "Ready to get 10 hours back?" (Sora 800)
- Sub-copy reinforcing urgency and value.
- Visual spots indicator (filled dots = taken, glowing dots = available).
- Calendly embed widget below.
- Fallback text: "Prefer email? Reach us at hello@timeprofit.co.uk"

### Section 10: Footer
- Dark surface background.
- 3-column layout: Navigation links | Contact info | Legal (Privacy, Terms).
- Bottom bar: Copyright "© 2026 TimeProfit. All rights reserved."
- Minimal, clean.

---

## Page 2: quiz.html — AI Readiness Quiz

### Structure
- Same nav and footer as index.html.
- Hero: "How AI-Ready Is Your Business?" + sub-copy explaining the quiz.
- Multi-step form with progress bar at top.
- 5-7 questions, one per screen:
  1. How many hours per week do you spend on admin tasks? (slider or multiple choice)
  2. How do you currently handle marketing content? (multiple choice)
  3. Do you use any AI tools right now? (yes/no/a little)
  4. How many employees do you have? (range selector)
  5. What's your biggest time drain? (multiple choice: admin, marketing, client comms, reporting, other)
  6. How comfortable are you trying new software? (scale 1-5)
  7. Would you invest 30-60 minutes to save 10+ hours per week? (yes/maybe/no)
- Results screen:
  - Score out of 100 with circular progress indicator.
  - 3 tiers: "AI Ready" (70+), "Getting There" (40-69), "Untapped Potential" (0-39).
  - 2-3 personalised recommendations based on answers.
  - CTA: "Book Your Free Call to Discuss Your Results →"

### Design
- Same Dark Rose palette.
- Progress bar uses `--primary` fill.
- Question cards are glassmorphism style.
- Smooth transitions between questions (slide left animation).

---

## Page 3: blog.html — Blog Listing

### Structure
- Same nav and footer as index.html.
- Hero: "Insights & Guides" + sub-copy.
- Grid of article cards (2 columns on desktop, 1 on mobile).
- 3-4 placeholder articles:
  - "5 AI Tools Every Small Business Should Be Using in 2026"
  - "How One Accountant Saved 12 Hours a Week with AI"
  - "The Non-Technical Guide to Automating Your Admin"
  - "Why Most Business Owners Give Up on AI (And How to Avoid It)"
- Each card: placeholder image area, title, excerpt, date, read time.
- Cards link to `#` (placeholder).

### Design
- Article cards use surface background with subtle hover border animation.
- Clean, scannable layout.

---

## Responsive Breakpoints

| Breakpoint | Behaviour |
|------------|-----------|
| Desktop    | > 1024px — full layouts, side-by-side grids |
| Tablet     | 768-1024px — stacked grids, reduced padding |
| Mobile     | < 768px — single column, hamburger nav, smaller type |

- Hero headline scales: 64px → 48px → 36px.
- Bento grid stacks to single column on mobile.
- Marquee continues at all sizes.
- Testimonials stack vertically on mobile.

---

## Performance Notes

- No JavaScript frameworks — vanilla JS only.
- Google Fonts loaded with `display=swap`.
- All animations are CSS-driven where possible (marquee, pulse, transitions).
- `IntersectionObserver` for counters (one-time trigger).
- Calendly loaded lazily (only when CTA section scrolls into view).
- Target: < 2 second load time on 3G.

---

## Content Tone Guidelines

- **Professional but warm** — not corporate, not casual. Like a smart friend who knows AI.
- **Direct** — short sentences, no filler words, no jargon.
- **UK English** — "organised" not "organized", "colour" not "color".
- **Benefit-led** — always frame features as outcomes ("save 10 hours" not "AI integration").
- **Urgency without pressure** — limited spots framing, not countdown timers or fake scarcity.
