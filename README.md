# MentorLagbe — Smart Tuition & Mentorship Platform (Client)

**MentorLagbe** is a full-stack role-based tuition and mentorship platform built with **Next.js 15 (App Router), TypeScript, Tailwind CSS v4, BetterAuth, JWT, ImgBB, and Stripe**. It connects verified tutors offering subject-wise batches or 1-on-1 mentorship with students seeking structured academic guidance, while Admins moderate tuition posts, manage roles, and monitor Stripe subscription revenue.

## Live URL
- **Live Client Site:** `https://mentorlagbe-client.vercel.app` *(update after Vercel deployment)*
- **Live Server API:** `https://mentorlagbe-server.vercel.app` *(update after Vercel deployment)*

## Demo Credentials (Seeded Accounts)
> Seeded via `npm run seed` in `mentorlagbe-server`. Quick-fill buttons are also available on the `/sign-in` page.

| Stakeholder | Email | Password | Plan |
| --- | --- | --- | --- |
| **Admin** | `admin@mentorlagbe.com` | `Admin@1234` | Pro |
| **Tutor (Pro)** | `tutor@mentorlagbe.com` | `Tutor@1234` | Pro |
| **Tutor (Free)** | `sadia.tutor@mentorlagbe.com` | `Tutor@1234` | Free |
| **Student (Free)** | `student@mentorlagbe.com` | `Student@1234` | Free |
| **Student (Pro)** | `mehjabin.student@mentorlagbe.com` | `Student@1234` | Pro |

## Key Features
- **Role-Based Authentication (BetterAuth + JWT)**: Register as a Student or Tutor with validation, persistent JWT + BetterAuth session sync (reloading any private dashboard route preserves authentication without redirecting to login).
- **Editorial Landing Page (`/`)**: Hero Banner with live tuition search, 6 latest Admin-approved Featured Tuitions, How MentorLagbe Works workflow, Top Subjects & Live Platform Stats & Testimonials, and Stripe Free vs. Pro Pricing.
- **Server-Side Search, Filter & Pagination (`/tuitions`)**: Search by title/subject/tutor/location, filter by Subject, Class Level, and Mode (`Online`/`Offline`), sort by newest/fee/rating, and navigate server-side MongoDB pages.
- **Role-Restricted Application & Verified Reviews (`/tuitions/[id]`)**: Only Students can apply (with duplicate prevention); Tutors/Admins see a role notice. Accepted students can submit 1–5 star ratings and reviews.
- **Student Dashboard (`/dashboard/student`)**: Overview stats, My Applications table (with cancel option while `pending`), and Saved Tuitions bookmarks (`5` max on Free, Unlimited on Pro).
- **Tutor Dashboard (`/dashboard/tutor`)**: Overview stats, Post a Tuition with **direct ImgBB image upload** (2 posts max on Free, Unlimited on Pro), My Created Tuitions full CRUD (Edit modal, Delete, Active/Closed toggle), and Manage Applicants (Accept/Reject).
- **Admin Dashboard (`/dashboard/admin`)**: Platform analytics, User Role Management (`student`/`tutor`/`admin`), Tuition Moderation (`Approve`/`Reject`), and Stripe Transaction History.
- **Shared Profile & Stripe Checkout**: `/dashboard/profile` with ImgBB avatar upload, Stripe Checkout for Pro Student (`$10`) & Pro Tutor (`$15`), and `/payment/success` & `/payment/cancel` flows.
- **Dark / Light Mode Toggle**: Smooth theme switching persisted across landing pages and dashboards.
- **Custom States**: Skeleton loaders, `loading.tsx`, custom `not-found.tsx` (404), `error.tsx` boundary, and Sonner toast notifications.

## NPM Packages Used
- `next`, `react`, `react-dom`, `typescript` — Next.js 15 App Router & TypeScript
- `tailwindcss`, `@tailwindcss/postcss`, `clsx`, `tailwind-merge` — Styling & design tokens
- `better-auth` — BetterAuth React authentication client
- `lucide-react` — Crisp iconography
- `framer-motion` — Subtle hero motion
- `sonner` — Toast notifications across auth, CRUD, and payments

## Local Setup
1. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_API_URL` and `NEXT_PUBLIC_IMGBB_API_KEY`.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Production build:
   ```bash
   npm run build
   ```
