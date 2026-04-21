# Claude Custom Instructions for NovaHire Frontend & Backend

When generating code or reviewing PRs for the NovaHire full-stack app, strictly adhere to the following guidelines:

## 1. Code Style & Standards
- Use **TypeScript** strictly. Avoid using `any` unless absolutely necessary.
- Use **functional components** with React Hooks in the Next.js frontend.
- Backend uses **Node.js, Express, and Mongoose**. Controller and routes must be cleanly separated.

## 2. Tailwind CSS Guidelines
- Build complex layouts using Flexbox and CSS Grid natively via Tailwind.
- Ensure responsive design using `sm:`, `md:`, `lg:` breakpoints. Mobile-first is required.
- Maintain Dark Mode compatibility.

## 3. Animations & Interactions
- Always wrap interactive elements with Tailwind hover states.
- For page transitions, list entrances, and modals, strictly use `framer-motion`.

## 4. State Management & API
- All data requests MUST go through `src/lib/api.ts` which connects to the real `http://localhost:5000/api` Express backend.
- `mockData.ts` has been fully removed. Do not reference it.
- JWT tokens are stored in `localStorage` and attached to `Authorization: Bearer <token>` automatically in `api.ts`.

## 5. File Structure Enforcement
- **Frontend Pages:** `frontend/src/app/...`
- **Shared UI:** `frontend/src/components/shared/...`
- **API Client:** `frontend/src/lib/api.ts`
- **Backend Controllers:** `backend-node/src/controllers/...`
- **Backend Models:** `backend-node/src/models/...`
