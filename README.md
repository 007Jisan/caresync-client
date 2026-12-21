# CareSync — Client

Frontend web application for **CareSync — Next-Gen Telehealth & Specialist Care Booking Platform**, built with Next.js (App Router), TypeScript, Tailwind CSS v4, ShadCN UI, Framer Motion, Lucide-React, and Sonner.

## Live Deployment
- **Live Site URL:** _TBD_
- **API Base URL:** _TBD_

## Test Credentials
- **Admin:** _To be added after deployment_
- **Doctor / Operator:** _To be added after deployment_
- **Patient:** _To be added after deployment_

## Key Features
- Animated Home page with specialist search, featured verified doctors, department browsing, 4-step workflow, metrics & testimonials
- Comprehensive specialist directory with search, department/fee/location filters, sorting & pagination
- Specialist profile & slot booking with collision prevention
- CareSync AI Health Assistant (`/ai-assistant` + floating `<Chatbot />`) powered by Next.js server-side `/api/chat` route with `@google/genai` (`useState` + `useEffect` + native `fetch`, zero client API key exposure)
- Stripe Checkout (Test Mode) & optional SSLCommerz payment flow with webhook-verified `/payment/success`, `/payment/fail`, and `/payment/cancel` handlers (zero demo bypass)
- Role-based dashboards: Patient (`/dashboard/patient`), Operator (`/dashboard/operator`), Admin (`/dashboard/admin`)
- Optional distinction features: Dark/Light theme toggle, PDF consultation invoice, Saved Specialists wishlist

## Local Setup
1. Copy `.env.example` to `.env.local` and configure `NEXT_PUBLIC_API_URL` and `NEXT_PUBLIC_GOOGLE_CLIENT_ID`.
2. Install dependencies: `npm install`
3. Start development server: `npm run dev`
