# Claude Custom Instructions for NovaHire Frontend

When generating code or reviewing PRs for the NovaHire frontend, strictly adhere to the following guidelines:

## 1. Code Style & Standards
- Use **TypeScript** strictly. Avoid using `any` unless absolutely necessary (e.g., interacting with the current `mockData.ts` setup). Prefer explicit interfaces for Jobs, Candidates, and Users.
- Use **functional components** with React Hooks.
- Ensure all pages in the `app` directory include the `"use client";` directive at the top if they utilize hooks (`useState`, `useEffect`, `useRouter`) or `framer-motion`.

## 2. Tailwind CSS Guidelines
- Build complex layouts using Flexbox and CSS Grid natively via Tailwind.
- Ensure responsive design using `sm:`, `md:`, `lg:` breakpoints. Mobile-first is required.
- Maintain Dark Mode compatibility. Every background, border, and text color must have a `dark:` variant (e.g., `bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white`).
- Avoid arbitrary Tailwind values (`w-[314px]`) when standard spacing tokens (`w-80`) suffice.

## 3. Animations & Interactions
- Always wrap interactive elements (buttons, links, cards) with Tailwind hover states (`hover:bg-zinc-50 transition-colors`).
- For page transitions, list entrances, and modals, strictly use `framer-motion`. Use standard spring animations for a premium feel.
- When elements are added or removed from the DOM (like the Application Modal or AI Analysis loader), wrap them in `<AnimatePresence>` for smooth exit animations.

## 4. State Management & Data Fetching
- For now, all data requests MUST go through `src/lib/mockData.ts`. 
- Simulate async loading states using `useState` (`isLoading`, `isSubmitting`) to show spinners (`Loader2` from `lucide-react` with `animate-spin` class).
- Handle errors gracefully in the UI. If a mock function throws, display it in a red error banner, do not just `console.log` it.

## 5. File Structure Enforcement
- **Pages:** `src/app/...`
- **Shared UI:** `src/components/shared/...`
- **Mock DB:** `src/lib/mockData.ts`
- **Do not** create auxiliary components in the same file as the Page component unless it's a very small, single-use sub-component. Extract larger repeating chunks.
