# Connecting a real API

The demo reads data through a typed async layer in `src/lib/api/`. Pages and
features call these functions; they do **not** import `src/data` directly.

## How it works now

- `src/lib/api/client.ts` wraps every call with simulated latency and occasional
  failures (`request(...)`) to exercise loading/error states.
- `src/lib/api/index.ts` loads the seeded dataset from `src/data/demo-dataset.ts`
  and exposes functions such as `getOverviewReport`, `getEvents`, `getFunnels`,
  `getUsers`, `getPlans`, etc.
- Types for inputs/outputs live in `src/types` (notably `src/types/api.ts`).

## Replacing the demo with a real backend

1. **Keep the function signatures** in `src/lib/api/index.ts` (or evolve them)
   so components keep working. The return types are the contract.
2. **Replace the implementation** of each function with a real request (e.g.
   `fetch` to your backend). Remove `loadDataset()`/`request()` demo wiring when
   no longer needed.
3. **Map backend responses** to the existing domain types in `src/types`. If your
   backend shape differs, adapt it in the API layer—not inside components.
4. **Auth:** the demo auth is simulated in `src/features/auth/auth-context.tsx`
   (localStorage, demo account). Replace it with your real auth provider/session
   handling and keep the route guards (`RequireAuth`, `RedirectIfAuthenticated`).
5. **Billing & API keys:** the Settings billing/keys screens are simulated UI.
   Connect them to your payment provider (e.g. Stripe) and a server-side key
   service; never expose real secrets in the client.
6. **Time zones:** timestamps are stored as ISO 8601 UTC. The workspace time zone
   (`Workspace.timeZone`) is the display/bucketing zone; see `src/lib/date.ts`
   and the analytics functions.

## Environment variables

The demo needs no secrets. For a real backend, add variables in a local `.env`
(not committed) and document them; never commit real keys.
