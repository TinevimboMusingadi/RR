<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Rese Rese RR

**Gig work for Harare — Work Unbound.**

A premium SaaS platform connecting skilled workers with local opportunities across Harare's high-density suburbs. We don't just find jobs; we build economies.

---

## About the Site

Rese Rese RR is the digital infrastructure for the Zimbabwean hustle. It serves both **task posters** (people who need work done) and **pros** (verified workers) in 24+ suburbs—from Mbare to Chitungwiza, Budiriro to Warren Park, and beyond.

### What It Does

- **Instant matching** — Finds the nearest skilled person in your suburb within minutes.
- **Trusted locals** — Every worker is community-verified.
- **Any type of work** — Cleaning, construction, tech repair, deliveries, errands, creative gigs.
- **Community-driven** — Keeps money flowing within local economies.
- **AI pricing** — Real-time estimates for tasks based on Harare market rates via Gemini.

### Target Audience

- **Task posters:** Residents and businesses needing local help.
- **Pros:** Skilled workers seeking gigs in their area.

---

## Site Structure & Sections

| Section | Description |
|---------|-------------|
| **Hero** | Main landing with "WORK UNBOUND", CTA buttons (Post a Task / Join as Pro), active suburbs badge. |
| **Features** | Instant Matching, Trusted Locals, Any Type of Work, Community Driven. |
| **How It Works** | 3-step process: REQUEST → SELECT → EXECUTE. |
| **Categories** | Handyman, Deliveries, House Cleaning, Tech Support, Creative Gigs, Errands. |
| **AI Valuation Engine** | Enter a task → receive suggested category and fair price estimate (Gemini AI). |
| **Community** | Stats (24 suburbs, $3M+ turnover, 10k+ users), Harare-focused messaging. |
| **Footer** | Platform links, Company info, social links, credits. |

---

## Tech Stack

- **React 19** + **TypeScript**
- **Vite** (dev/build tooling)
- **Tailwind CSS** (styling, dark mode via `class`)
- **Lucide React** (icons)
- **Google Gemini AI** (`@google/genai`) for the pricing estimator

---

## Design & UX

- **Dark / light mode** — Toggle in navbar.
- **Custom cursor** — Desktop-only retro-style cursor with follower.
- **Scroll progress bar** — Fixed bar at top showing read progress.
- **Retro aesthetic** — Bold typography, grain overlay, marquee banners, labels.
- **Scroll reveal** — Sections animate into view.
- **Responsive** — Mobile-friendly with floating CTA for small screens.
- **Fonts** — Inter (body), Space Grotesk (headings).

---

## Run Locally

**Prerequisites:** Node.js

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create `.env.local` and set your Gemini API key:
   ```
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

3. Start the dev server:
   ```bash
   npm run dev
   ```

The app runs at `http://localhost:3000`.

### Other Scripts

- `npm run build` — Production build.
- `npm run preview` — Preview production build locally.

---

## Environment Variables

| Variable | Description |
|----------|-------------|
| `GEMINI_API_KEY` | Google Gemini API key (required for the AI Valuation Engine). |

---

## Project Structure

```
├── App.tsx           # Main app layout, dark mode, scroll progress
├── index.tsx         # Entry point
├── index.html        # HTML shell, Tailwind, fonts, scripts
├── components/
│   ├── Navbar.tsx    # Logo, nav links, dark toggle, Get Started
│   ├── Hero.tsx      # Hero section with CTAs, marquee
│   ├── Features.tsx   # Four feature cards
│   ├── HowItWorks.tsx # 3-step process
│   ├── Categories.tsx # Service categories
│   ├── AIEstimator.tsx # Gemini-powered price estimator
│   ├── Community.tsx # Stats and Harare branding
│   ├── Footer.tsx    # Footer content
│   ├── CustomCursor.tsx # Custom cursor (desktop)
│   └── AIGeneratedWorker.tsx # Hero visual element
├── metadata.json     # App metadata
├── types.ts          # Shared types
└── vite.config.ts    # Vite config, env handling
```

---

## Links

- **AI Studio:** [View in AI Studio](https://ai.studio/apps/drive/19FyivCrZ2iHVw4dkmfZweMHWCQfG8XQa)

---

© 2024 Rese Rese RR. Harare, Zimbabwe. | Powered by Gemini AI | Handcrafted in the Sunshine City.
