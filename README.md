# Lifedrop: Blood Donation Platform (Client)

Lifedrop connects blood donors with patients across all 64 districts of Bangladesh. Families post a donation request, nearby donors with the matching blood group respond, and volunteers and admins keep everything moving.

**Live site:** _add your deployed URL here_
**Server repository:** _add the server repo URL here_

## Key features

- **Accounts with Better Auth.** Email and password sign-up stores the avatar (uploaded to ImgBB), blood group, district and upazila in MongoDB. New users get the role `donor` and the status `active`.
- **Roles.** Donors manage their own requests. Volunteers see every request and can update its status. Admins manage everything, including users.
- **Protected routes.** A Next.js proxy checks for the session cookie, so reloading a private page while logged in never sends you to the login page.
- **JWT-secured API.** The client gets a short-lived JWT from Better Auth (`/api/auth/token`). The Express API checks it against the public keys at `/api/auth/jwks`.
- **Donation requests.** Create, edit, delete and view requests. Filter by status and page through results. Donors confirm with a modal (pending → in progress), and requesters mark a request done or canceled.
- **Admin tools.** Users table with an active/blocked filter. A three-dot menu blocks, unblocks, makes a volunteer or makes an admin.
- **Dashboard.** Full-width layout with a responsive sidebar and a profile card. Shows stat cards (donors, funding, requests), plus a daily, weekly and monthly requests chart and a status breakdown.
- **Profile page.** The form is read-only until you click Edit. Email can never be changed.
- **Donor search.** Search by blood group, district and upazila, then download the results as a PDF.
- **Funding.** Stripe payments for the community fund, with a table of every fund given.
- **AI chatbot ("Ask Drop").** Answers questions about eligibility, preparation, the donation process and aftercare.
- **Design.** Custom daisyUI theme, the Instrument Sans font, and Motion animations. Responsive on mobile, tablet and desktop.

## Tech stack

Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · daisyUI 5 · Better Auth (MongoDB adapter + JWT plugin) · TanStack Query · Axios

## npm packages

| Package | Purpose |
| --- | --- |
| `next`, `react`, `react-dom` | Framework |
| `better-auth`, `mongodb` | Authentication and sessions in MongoDB |
| `@tanstack/react-query`, `axios` | Data fetching and caching |
| `tailwindcss`, `daisyui` | Styling and components |
| `motion` | Animations |
| `recharts` | Dashboard charts |
| `@stripe/stripe-js`, `@stripe/react-stripe-js` | Payments |
| `jspdf`, `jspdf-autotable` | PDF export of search results |
| `react-hot-toast` | Notifications |
| `react-icons` | Icons (including the X logo) |

## Run locally

```bash
cp .env.example .env.local   # then fill in the values
npm install
npm run dev
```

| Variable | Description |
| --- | --- |
| `MONGODB_URI`, `DB_NAME` | MongoDB Atlas connection (same database as the server) |
| `BETTER_AUTH_SECRET` | Long random string |
| `BETTER_AUTH_URL` | Public URL of this app |
| `NEXT_PUBLIC_API_URL` | Express API URL |
| `NEXT_PUBLIC_IMGBB_API_KEY` | ImgBB API key for avatars |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe publishable key |

**Make an admin:** register normally, then in MongoDB set `role: "admin"` on that document in the `user` collection.
