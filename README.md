# Worker Monorepo Template

A pnpm monorepo with three apps and a shared types package, ready to go.

## Structure

```
apps/
  api/       Hono on Cloudflare Workers
  web/       React + Vite
  mobile/    Expo (React Native) + NativeWind
packages/
  types/     Shared TypeScript types (@worker-monorepo/types)
```

## Stack

| App | Key Tech |
|-----|----------|
| **API** | Hono, Wrangler, Vitest |
| **Web** | React 19, Vite 7, TypeScript |
| **Mobile** | Expo SDK 54, Expo Router, NativeWind, TanStack Query |

## Getting Started

```bash
# Clone and install
git clone https://github.com/Octagram-Solutions/worker-monorepo-template.git
cd worker-monorepo-template
pnpm install

# Run API + Web together
pnpm dev

# Or run individually
pnpm dev:api      # http://localhost:8787
pnpm dev:web      # http://localhost:5173
pnpm dev:mobile   # Expo dev server

# Run tests
pnpm test
```

## Shared Types

All three apps import from `@worker-monorepo/types`. Define your API contracts once in `packages/types/src/index.ts` and use them everywhere.

```ts
import type { ApiResponse, HelloResponse } from "@worker-monorepo/types";
```

## Customizing

1. Find-and-replace `worker-monorepo` with your project name
2. Update `wrangler.toml` with your Cloudflare project name
3. Update `apps/mobile/app.json` with your app name and slug
4. Replace placeholder assets in `apps/mobile/assets/`
5. Set your local IP in `apps/mobile/lib/api.ts` for device testing
