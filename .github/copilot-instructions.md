# PizzaHub Copilot Instructions

## Repository state

- This is a single-package Next.js 16.4.6 App Router application using React 19, strict TypeScript, Tailwind CSS 4, and npm.
- The main implemented areas are the public shell, email/Google auth, role-specific dashboard shells, and the vendor "Add menu item" flow.
- Several linked routes and persistence features are placeholders: `/menu`, `/dashboard/<role>/*` pages beyond the current stubs, and `saveMenuItem()` are not fully implemented yet. Preserve existing TODO boundaries instead of inventing a backend.

## Commands

- Install: `npm install`
- Development server: `npm run dev` (Turbopack); open `http://localhost:3000`
- Production build: `npm run build`
- Production server: `npm run start`
- Type check: `npx tsc --noEmit`
- Lint/check: `npm run lint` (`biome check`)
- Format: `npm run format` (`biome format --write`)

There is currently no test runner, test script, test files, or CI configuration. Do not claim a test command exists. For a new test suite, first add the runner and script; otherwise validate targeted behavior with type checking, build/type generation, and manual routes.

The existing `npm run lint` is known to fail on baseline shadcn-generated UI and other existing style findings. Do not mass-format `src/components/ui/*`; check changed files with `npx biome check <changed-files>` when focused validation is useful.

## Application architecture

- `src/app/` contains App Router pages and route handlers. `src/app/layout.tsx` supplies the global navbar, fonts, metadata, global CSS, and toast container.
- `src/components/` contains application components and shadcn/Base UI components under `src/components/ui/`.
- `src/lib/auth.ts` is the server-side better-auth configuration. It uses MongoDB via `mongodbAdapter`, the database name `b14_client`, email/password auth, Google social auth, and JWT/admin plugins.
- `src/lib/auth-client.ts` creates the browser better-auth client. `src/app/api/auth/[...all]/route.ts` forwards auth HTTP methods through `toNextJsHandler(auth)`.
- `src/components/DashboardLayout.tsx` derives the dashboard role from the session or URL and renders role-specific sidebar menus.
- `src/app/dashboard/vendor/products/new/` contains the vendor item form. `save-menu-item.ts` is an intentional persistence boundary: implement only that boundary for a backend save unless the task explicitly calls for a new API/server-action architecture.
- `src/lib/menu.ts` is the shared, client-safe source for menu categories, statuses, limits, formatting, field names, and plan usage types. Keep it free of server-only imports.

## Auth and roles

- Account roles are `customer`, `vendor`, and `admin`.
- Signup sends `accountType`; this is an additional input field with `input: true`. The database hook in `src/lib/auth.ts` copies `accountType` to the better-auth `role` field. Do not send `role` directly during signup.
- The admin plugin is active on the server and also installed in the browser client. Preserve the existing plugin setup when changing auth types or handlers.
- Use server session checks in server components/routes with `auth.api.getSession({ headers: await headers() })`. The vendor add-item page demonstrates the intended vendor-only redirect pattern.
- Use `useSession()` and `authClient` in client components. When role typing matters, guard unknown values rather than assuming `session.user.role` is a known union until `inferAdditionalFields` typing is stabilized.
- The authenticated catch-all route is `/api/auth/[...all]`.

## Vendor menu item flow

- `NewMenuItemForm` owns validation, image preview/drag/drop, field errors, pending state, limit state, success state, and toast feedback.
- Shared constraints live in `src/lib/menu.ts`: categories, 2-80 character names, 10-600 character descriptions, 2-80 character locations, maximum price 100000, JPG/PNG/WebP only, and a 5 MB image limit.
- Validation happens in the client form before `saveMenuItem()` is called. A backend implementation must also validate and enforce plan limits because client checks are not authorization.
- `saveMenuItem()` returns a discriminated result: `{ ok: true, itemName }` or `{ ok: false, message, fieldErrors? }`.
- `usage` is optional. The page currently omits it, so the plan card and free-limit banner remain hidden until real usage is loaded.
- New menu items are modeled as `pending` until approved by an admin.

## UI and styling conventions

- Use `@/*` imports for `src/*`; npm is the package manager.
- Reuse components from `src/components/ui/` instead of recreating controls. These components use Base UI, not Radix APIs.
- For a Base UI component that renders a link, use the `render` prop (for example `render={<Link href="/signin" />}`) and set `nativeButton={false}` when the rendered element is not a `<button>`.
- Use the existing `cn` helper from `@/lib/utils` for conditional classes.
- Tailwind CSS 4 is configured through `src/app/globals.css` and `next.config.ts`; there is no `tailwind.config`. Dark mode is the `.dark` class, and the root HTML sets `data-theme="light"`.
- Use Lucide icons and `react-hot-toast` for iconography and notifications, matching existing components.
- Images use Next `Image` when appropriate. `next.config.ts` permits HTTPS remote image hostnames.
- React Compiler is enabled. Avoid patterns that unnecessarily disable or fight compiler memoization.

## Environment

Do not commit `.env*` or credentials. The app reads:

- `MONGODB_URL`
- `BETTER_AUTH_SECRET`
- `BETTER_AUTH_URL`
- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`

Keep `BETTER_AUTH_URL` aligned with the local app origin (normally `http://localhost:3000`). Social auth may warn or fail if Google credentials are absent. `BASE_URL` and `IMGBB_API_KEY` currently appear in local environment files but are not wired into the reviewed application code.

## Next.js 16 constraints

- Read the relevant guide under `node_modules/next/dist/docs/` before changing framework behavior; Next 16 App Router APIs differ from older Next.js conventions.
- Preserve the generated `<!-- BEGIN:nextjs-agent-rules -->` block in `AGENTS.md` and do not remove framework guidance files regenerated by Next.
- `LayoutProps<"/">` is generated by Next and used in `src/app/layout.tsx`; run build/type checking after route additions because Next regenerates route types and `.next`.

