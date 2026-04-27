# Private Credit AI — Project Brief

## What this is
A lead generation website for privatecreditai.com — a platform that applies AI to private credit deal flow, due diligence, and portfolio monitoring. The site is the front-end of a future full CRM product.

## Current phase
Phase 1: Static HTML/CSS/JS site hosted on GitHub Pages. No build tools, no frameworks. Pure HTML files the team can edit directly.

## Target audience
- Direct lenders and private debt fund managers
- Family offices evaluating private credit strategies
- BDCs, credit analysts, institutional credit investors
- Borrowers in middle-market or sponsor-backed situations

## Primary goal of the site
Collect leads (name, email, company, role, interest type). Send an email notification to both partners on every submission. Build credibility and rank for private credit AI keywords.

## Lead form
- Fields: Full Name, Work Email, Company, Role (dropdown: Fund Manager / Direct Lender / Family Office / Borrower / Advisor / Other), Interest (dropdown: Deal Sourcing / Due Diligence Automation / Portfolio Monitoring / Compliance / General)
- On submit: POST to Formspree endpoint (replace FORMSPREE_ID placeholder with real ID)
- Success message shown inline — no redirect
- Both partner emails receive notification on every submission
- Formspree is a TEMPORARY solution — will be replaced with our own API endpoint later. The form action URL should be a single constant at top of the JS so it's easy to swap.

## Email recipients for lead notifications
- REPLACE: partner1@example.com
- REPLACE: partner2@example.com
(Update these in Formspree dashboard — not in code)

## File structure
```
/
├── index.html          # Main landing page
├── blog/
│   ├── index.html      # Blog listing page
│   └── posts/
│       └── *.html      # Individual blog posts
├── assets/
│   ├── style.css       # Global styles
│   └── main.js         # Form logic + interactions
├── CLAUDE.md           # This file — project memory
└── README.md
```

## Design direction
- Dark navy background (#0a1628), gold accents (#c9a84c), cream text
- Font: DM Serif Display (headings) + DM Sans (body) — loaded from Google Fonts
- Tone: premium, institutional, credible — not startup-flashy
- No purple gradients. No generic AI aesthetics.

## SEO + AEO requirements
- Every page needs: title tag, meta description, canonical URL, og: tags
- index.html needs: SoftwareApplication schema, FAQPage schema, Organization schema
- Blog posts need: Article schema with datePublished, author
- FAQ section on index.html written in natural Q&A format for AI answer engine pickup
- Target keywords: "private credit AI", "direct lending software", "AI due diligence private credit", "private debt fund intelligence"

## Blog section
- Blog listing at /blog/index.html — shows post cards with title, date, excerpt
- Each post is a standalone HTML file at /blog/posts/[slug].html
- Posts use consistent Article schema markup
- Topics: private credit market insights, AI in credit, deal flow trends, compliance automation

## Phase 2 (coming soon)
- Replace static HTML with a proper framework (TBD — React or SvelteKit)
- Replace Formspree with own API endpoint (backend TBD)
- Add authentication, CRM dashboard, deal pipeline

## What NOT to do
- Do not add npm, webpack, or any build tools in Phase 1
- Do not use a CSS framework — write clean custom CSS
- Do not add cookie consent, analytics, or tracking scripts until explicitly asked
- Do not use placeholder lorem ipsum — all copy should be real and relevant to private credit AI

## Claude Code instructions
- Always read this file at the start of each session
- When editing HTML, preserve all schema markup
- When adding new blog posts, copy the post template and update all meta fields
- The form Formspree endpoint is a placeholder — never hardcode real email addresses in source files
- Commit message format: "feat: [what]" / "fix: [what]" / "content: [what]"
