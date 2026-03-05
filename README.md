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

- **React 19** + **TypeScript** + **React Router**
- **Vite** (dev/build tooling)
- **Tailwind CSS** (styling, dark mode via `class`)
- **Lucide React** (icons)
- **Google Gemini AI** (`@google/genai`) for the pricing estimator
- **Backend:** Express, Prisma, PostgreSQL (JWT auth, bcrypt)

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

**Prerequisites:** Node.js, PostgreSQL (or Render Postgres)

### Frontend

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create `.env.local` for the frontend:
   ```
   GEMINI_API_KEY=your_gemini_api_key_here
   VITE_API_URL=http://localhost:3001
   ```

3. Start the dev server:
   ```bash
   npm run dev
   ```

The app runs at `http://localhost:3000`.

### Backend

1. Copy `.env.example` to `.env` and set:
   ```
   DATABASE_URL=postgresql://user:password@localhost:5432/rese_rese_db
   JWT_SECRET=your-secret-key
   PORT=3001
   ```

2. Generate Prisma client and push schema:
   ```bash
   npm run db:generate
   npm run db:push
   ```

3. Start the API server:
   ```bash
   npm run dev:server
   ```

The API runs at `http://localhost:3001`.

### Scripts

- `npm run dev` — Frontend dev server
- `npm run dev:server` — Backend API server
- `npm run build` — Production build (frontend)
- `npm run preview` — Preview production build
- `npm run db:generate` — Generate Prisma client
- `npm run db:push` — Push schema to database

---

## Environment Variables

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | PostgreSQL connection string (backend) |
| `JWT_SECRET` | Secret for JWT signing (backend) |
| `PORT` | Backend server port (default 3001) |
| `VITE_API_URL` | API base URL for frontend (default http://localhost:3001) |
| `GEMINI_API_KEY` | Google Gemini API key (AI Valuation Engine) |

---

## Project Structure

```
├── App.tsx              # Root: AuthProvider + Router
├── router.tsx           # React Router config
├── index.tsx            # Entry point
├── index.html           # HTML shell, Tailwind, fonts
├── contexts/
│   └── AuthContext.tsx  # Auth state (login, signup, logout)
├── lib/
│   └── api.ts           # API helpers (auth, tasks)
├── pages/
│   ├── LandingPage.tsx  # Home (Hero, Features, etc.)
│   ├── Login.tsx        # Login form
│   ├── Signup.tsx       # Signup form (poster/pro role)
│   ├── poster/          # Task poster dashboard
│   │   ├── PosterLayout.tsx
│   │   ├── PosterDashboard.tsx
│   │   └── PostTask.tsx
│   └── pro/             # Pro/worker dashboard
│       ├── ProLayout.tsx
│       ├── ProDashboard.tsx
│       └── FindWork.tsx
├── components/
│   ├── ProtectedRoute.tsx
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   └── ...              # Features, Footer, etc.
├── server/              # Express API
│   ├── index.js
│   ├── db.js
│   ├── middleware/auth.js
│   └── routes/
│       ├── auth.js      # POST signup, login; GET me
│       └── tasks.js      # GET, POST tasks
├── prisma/
│   └── schema.prisma   # User, Task models
└── vite.config.ts
```

---

## Links

- **AI Studio:** [View in AI Studio](https://ai.studio/apps/drive/19FyivCrZ2iHVw4dkmfZweMHWCQfG8XQa)

---

© 2024 Rese Rese RR. Harare, Zimbabwe. | Powered by Gemini AI | Handcrafted in the Sunshine City.
