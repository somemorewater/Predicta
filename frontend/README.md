# Predicta — Solana Prediction Market Frontend

A production-quality **frontend-only** implementation of a decentralized prediction market dApp, built for Solana. This repository contains no smart contract / Anchor code — every on-chain interaction is routed through a mock service layer that mirrors the shape of a real Anchor client, so the swap-in later is a drop-in replacement rather than a rewrite.

## Tech Stack

- **React 19** + **TypeScript** (strict mode)
- **Vite** — build tooling
- **React Router v6** — routing, with lazy-loaded route chunks
- **TanStack Query** — async state, caching, and data fetching
- **Zustand** — global client state (wallet, markets, portfolio, UI, notifications)
- **Solana Wallet Adapter** (`@solana/wallet-adapter-react` + `-react-ui`) — wallet connection scaffolding
- **@solana/web3.js** / **@solana/spl-token** — installed and ready for on-chain integration
- **React Hook Form + Zod** — form state and schema validation
- **Framer Motion** — page transitions and micro-interactions
- **Recharts** — probability, price, volume, allocation, and performance charts
- **Lucide React** — icon set
- **CSS Modules + vanilla CSS variables** — no Tailwind; a full dark/light theme system built on CSS custom properties

## Getting Started

```bash
npm install
npm run dev
```

The app will be available at `http://localhost:5173`.

### Other scripts

```bash
npm run build      # type-check (tsc -b) + production build to dist/
npm run preview    # preview the production build locally
npm run lint        # eslint
```

## Project Structure

```
src/
  api/                  # reserved for a future real API client
  components/
    common/              # Button, Input, Select, Modal, Toast, Tabs, Dropdown,
                          # Tooltip, StatsCard, Badge, Pagination, SearchBar,
                          # Skeleton loaders, EmptyState / ErrorState
    layout/              # Navbar, Sidebar (mobile), Footer, Layout, PageTransition
    market/              # MarketCard, ProbabilityBar, CategoryList
    trading/              # TradePanel, ProbabilityChart, PriceHistoryChart,
                          # VolumeChart, ActivityFeed, HoldersList
    portfolio/           # PositionCard, AllocationChart, PerformanceChart
    wallet/               # WalletButton, WalletModal (mock connect flow)
  hooks/                 # useMarkets, useMarket, usePortfolio, useLeaderboard, useDebounce
  pages/                 # Landing, ExploreMarkets, MarketDetails, Portfolio,
                          # CreateMarket, Leaderboard, Settings, NotFound
  providers/             # SolanaProvider (Wallet Adapter context)
  routes/                # AppRoutes.tsx — route table with lazy imports
  services/               # MarketService, TradeService, PortfolioService,
                          # WalletService, LeaderboardService — all mocked & async
  store/                  # walletStore, marketStore, portfolioStore, uiStore,
                          # notificationStore (Zustand)
  styles/                # global.css, variables.css (theme tokens)
  types/                  # market.ts, portfolio.ts, wallet.ts, user.ts
  utils/                  # format.ts (currency/date/percent helpers), mockData.ts
```

## Pages

| Route | Description |
|---|---|
| `/` | Landing — hero, stats, featured markets, how it works, CTA |
| `/explore` | Explore Markets — search, category filter, trending / closing soon / recent rails, paginated grid |
| `/market/:id` | Market Details — banner, probability bar, probability/price/volume charts, trade panel, holders, activity feed, rules, resolution source |
| `/portfolio` | Portfolio — summary stats, performance chart, allocation chart, open/closed positions, trade history |
| `/create` | Create Market — validated form (title, description, category, banner, end date, initial liquidity, resolution method) |
| `/leaderboard` | Leaderboard — top traders / liquidity providers / highest ROI / most accurate, with podium + table |
| `/settings` | Settings — theme, notifications, wallet preferences, language, security |

## Wallet Integration

The app integrates `@solana/wallet-adapter-react` (`SolanaProvider`, wrapping `ConnectionProvider` → `WalletProvider` → `WalletModalProvider`) so the real wallet-adapter context is present and ready to use.

For the actual connect/disconnect UX in this build, a custom `WalletButton` + `WalletModal` pair drives a Zustand `walletStore` with **mocked** addresses and balances — this keeps the whole app fully interactive without needing a live RPC endpoint, a browser wallet extension, or a deployed program. Phantom, Solflare, and Backpack all appear as connect options in the modal.

To switch to real wallet connections later: swap the mock `handleConnect` in `WalletModal.tsx` for the Wallet Adapter's `useWallet()` hook (`select`, `connect`, `publicKey`), and replace `WalletService.getBalance` with a real `Connection.getBalance` + SPL token account lookup.

## Mock Service Layer (→ Anchor integration point)

Every "blockchain" interaction lives in `src/services/*` as an async function that resolves after an artificial delay, matching the latency feel of a real RPC round trip:

- `MarketService` — list/filter markets, fetch by id, activity, holders, create market
- `TradeService` — place buy/sell orders, estimate slippage
- `PortfolioService` — positions, summary, allocation, performance history, trade history
- `WalletService` — balance, airdrop
- `LeaderboardService` — ranked user lists by category

Each service file has a docblock noting exactly what Anchor call it should be replaced with (e.g. "replace with Anchor program account fetch + deserialize", "replace with `buildBuySharesIx` + `sendTransaction`"). Because pages and components consume these services only through TanStack Query hooks (`src/hooks/*`), swapping an implementation never requires touching UI code — only the function body inside the relevant service file.

## Theming

Dark and light themes are implemented with CSS custom properties in `src/styles/variables.css`, toggled by setting `data-theme="dark" | "light"` on `<html>` (see `ThemeSync` in `App.tsx`). Preference persists to `localStorage`. All components consume theme tokens (`--bg-card`, `--text-primary`, `--accent`, `--yes-color`, `--no-color`, etc.) rather than hardcoded colors.

## Notes on Data

All market, position, trade, and leaderboard data is deterministically generated in `src/utils/mockData.ts` using a seeded PRNG, so the app looks populated and consistent across reloads without a backend. Market images are sourced from Unsplash.

## Next Steps (Anchor Integration)

1. Deploy the prediction market program and note its program ID / IDL.
2. Replace `MarketService`, `TradeService`, and `PortfolioService` method bodies with Anchor `Program` calls (account fetches, PDA derivation, instruction building).
3. Replace the mock wallet flow in `WalletModal.tsx` with `useWallet()` from `@solana/wallet-adapter-react` for real signing.
4. Point `SolanaProvider`'s `endpoint` at your target cluster (localnet / devnet / mainnet-beta) via `VITE_SOLANA_RPC_URL`.
5. Wire `TradeService.placeOrder` to build + send a versioned transaction, and surface the real `txSignature` in the UI (already displayed via toasts).
