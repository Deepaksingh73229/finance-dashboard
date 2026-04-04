# Finance Dashboard

A full-featured, production-grade personal finance dashboard built with **Next.js 16**, **React 19**, **Zustand**, **Recharts**, and **shadcn/ui**. Track income and expenses, visualise spending patterns, manage transactions with full CRUD, and control granular viewer permissions — all persisted to localStorage with dark mode support.

---

## Screenshots

> Open `http://localhost:3000` after running the dev server.

| Page | Description |
|------|-------------|
| `/` | Dashboard — summary cards, area chart, pie chart, recent transactions |
| `/transactions` | Full transaction table with filters, search, sort, and CRUD |
| `/insights` | Monthly comparison, category breakdown, savings analysis |
| `/notifications` | Role-aware activity feed |
| `/settings` | Admin-only viewer permission toggles |

---

## Features

### Dashboard Overview
- **4 Summary Cards** — Net Balance, Total Income, Total Expenses, Savings Rate — each with month-over-month percentage change and trend icons
- **Animated Counters** — Numbers count up smoothly on load using `requestAnimationFrame` with cubic ease-out
- **Balance Trend Chart** — Area chart showing Income vs Expenses for the last 6 months (Recharts)
- **Category Pie Chart** — Donut chart of top spending categories with colour-coded legend

### Transaction Management
- **Full CRUD** — Add, edit, and delete transactions via a modal dialog with form validation
- **Real-time Search** — Filter by title or category name instantly
- **Multi-filter** — Filter by transaction type (income/expense), category, and date range (week / month / year / all time)
- **CSV Export** — Download filtered transactions as a `.csv` file
- **Undo Delete** — 5-second undo window via Sonner toast after any deletion
- **60 Sample Transactions** — Realistic mock data spanning 6 months across 13 categories

### Insights & Analytics
- **Monthly Comparison** — This month vs last month for income, expenses, and net balance
- **Top Expense Categories** — Ranked list with percentage bars
- **Savings Rate Tracking** — Displayed with a 20% target benchmark

### Role-Based Access Control
Two roles are available and can be switched live from the sidebar user menu:

| Permission | Admin | Viewer (default) |
|---|:---:|:---:|
| View dashboard & charts | ✅ | ✅ |
| Add transactions | ✅ | Configurable |
| Edit transactions | ✅ | Configurable |
| Delete transactions | ✅ | Configurable |
| Export CSV | ✅ | Configurable |
| View insights | ✅ | Configurable |
| Access settings | ✅ | ❌ |

### Admin Settings Page
Admins can toggle each viewer permission on/off individually via toggle switches. Every change is instantly broadcast as a notification to the activity feed.

### Notification System
- Every store action (add/edit/delete transaction, role switch, feature toggle) automatically creates a notification
- **Admins** see all activity across all types
- **Viewers** see only role changes and feature access changes
- Unread count badge appears on the Bell icon in the header and sidebar nav
- Mark all read / clear all controls

### UX Details
- **Dark Mode** — Full light/dark theme toggle via `next-themes`, persists across reloads
- **LocalStorage Persistence** — Role, feature flags, transactions, and notifications persist across browser sessions via Zustand `persist` middleware
- **Responsive Layout** — Collapsible sidebar, responsive grid using CSS container queries (`@container`)
- **Skeleton-ready** — Skeleton components available via `shadcn/ui`

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | [Next.js 16](https://nextjs.org/) (App Router) |
| UI Library | [React 19](https://react.dev/) |
| Language | TypeScript 5 |
| Styling | [Tailwind CSS v4](https://tailwindcss.com/) |
| Component Primitives | [shadcn/ui](https://ui.shadcn.com/) + [Radix UI](https://www.radix-ui.com/) |
| State Management | [Zustand 5](https://zustand-demo.pmnd.rs/) with `persist` middleware |
| Charts | [Recharts 3](https://recharts.org/) |
| Toast Notifications | [Sonner](https://sonner.emilkowal.ski/) |
| Icons | [Lucide React](https://lucide.dev/) |
| Date Utilities | Custom helpers (no external date lib) |
| Theme | [next-themes](https://github.com/pacocoursey/next-themes) |

---

## Project Structure

```
finance-dashboard/
├── app/
│   ├── layout.tsx                  # Root layout — ThemeProvider, fonts
│   ├── page.tsx                    # Dashboard (main page)
│   ├── globals.css                 # Tailwind + CSS variables (light/dark)
│   ├── transactions/
│   │   └── page.tsx                # Full transaction management page
│   ├── insights/
│   │   └── page.tsx                # Analytics and financial insights
│   ├── settings/
│   │   └── page.tsx                # Admin-only feature flag controls
│   └── notifications/
│       └── page.tsx                # Role-aware notification feed
│
├── components/
│   ├── app-sidebar.tsx             # Sidebar with nav links + unread badge
│   ├── site-header.tsx             # Top header with title + bell icon
│   ├── section-cards.tsx           # 4 summary stat cards (store-connected)
│   ├── nav-user.tsx                # User menu with role switcher
│   │
│   ├── charts/
│   │   ├── balance-trend-chart.tsx # Area chart — income vs expenses
│   │   └── category-pie-chart.tsx  # Donut chart — spending by category
│   │
│   ├── transactions/
│   │   ├── transaction-list.tsx    # Filterable list with CRUD actions
│   │   └── transaction-modal.tsx   # Add/Edit dialog with validation
│   │
│   ├── shared/
│   │   ├── animated-counter.tsx    # RAF-based smooth number animation
│   │   └── undo-toast.tsx          # Undo-delete toast coordinator
│   │
│   ├── themes/
│   │   ├── theme-provider.tsx      # next-themes provider wrapper
│   │   └── theme-toggle.tsx        # Sun/Moon toggle button
│   │
│   └── ui/                         # shadcn/ui primitives
│       ├── avatar.tsx
│       ├── badge.tsx
│       ├── button.tsx
│       ├── card.tsx
│       ├── chart.tsx
│       ├── dropdown-menu.tsx
│       ├── input.tsx
│       ├── label.tsx
│       ├── select.tsx
│       ├── separator.tsx
│       ├── sidebar.tsx
│       ├── skeleton.tsx
│       ├── sonner.tsx
│       ├── tabs.tsx
│       └── tooltip.tsx
│
├── store/
│   └── useStore.js                 # Zustand store (all global state)
│
├── utils/
│   ├── mockData.js                 # 60 sample transactions + categories
│   ├── helpers.js                  # formatCurrency, formatDate, nanoid
│   └── calculations.js             # calcSummary, calcMonthlyData, calcInsights
│
├── data/
│   ├── mockData.js                 # Source mock data (canonical)
│   └── data.json                   # Static JSON for the data table component
│
├── hooks/
│   └── use-mobile.ts               # useIsMobile hook
│
└── lib/
    └── utils.ts                    # cn() utility (clsx + tailwind-merge)
```

---

## Getting Started

### Prerequisites

- **Node.js** 18.17 or later
- **npm**, **yarn**, or **pnpm**

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/Deepaksingh73229/finance-dashboard.git
cd finance-dashboard

# 2. Install dependencies
npm install
# or
pnpm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm run start
```

### Lint

```bash
npm run lint
```

---

## State Management Architecture

All application state lives in a single Zustand store (`store/useStore.js`) with `persist` middleware syncing to `localStorage` under the key `finance-storage`.

### Store Slices

```
useStore
├── role              "admin" | "viewer"
├── featureFlags      { canAdd, canEdit, canDelete, canDownload, canViewInsights }
├── transactions      Transaction[]  (persisted)
├── filters           { search, category, type, dateRange, sortBy, sortOrder }
├── notifications     Notification[]  (persisted, max 100)
├── deletedTransaction  Transaction | null  (undo buffer)
└── isAddModalOpen / editingTransaction  (UI state)
```

### Actions

| Action | Description |
|---|---|
| `setRole(role)` | Switches role and creates a `role_change` notification |
| `setFeatureFlag(key, value)` | Toggles a viewer permission and creates a `feature_change` notification |
| `addTransaction(tx)` | Adds transaction with auto-generated ID and creates a `transaction_add` notification |
| `editTransaction(id, updates)` | Patches transaction and creates a `transaction_edit` notification |
| `deleteTransaction(id)` | Removes transaction, stores it in `deletedTransaction` buffer, creates a `transaction_delete` notification |
| `undoDelete()` | Restores `deletedTransaction` back to the list |
| `clearDeleted()` | Clears undo buffer after toast expires |
| `setFilter(key, value)` | Updates a single filter field |
| `resetFilters()` | Resets all filters to defaults |
| `markAllRead()` | Marks all notifications as read |
| `markRead(id)` | Marks a single notification as read |
| `clearNotifications()` | Empties the notification list |

### Derived Selectors

```js
// Returns filtered + sorted transactions based on current filter state
const filtered = useFilteredTransactions()

// Returns count of unread notifications
const count = useUnreadCount()
```

---

## Data Layer

### Transaction Shape

```ts
{
  id: string           // nanoid — auto-generated on create
  title: string        // e.g. "Monthly Salary"
  amount: number       // in INR (Indian Rupees), always positive
  category: string     // one of 13 categories (see below)
  type: "income" | "expense"
  date: string         // ISO 8601 string
}
```

### Categories (13 total)

`Food & Dining`, `Transportation`, `Shopping`, `Entertainment`, `Healthcare`, `Utilities`, `Rent`, `Salary`, `Freelance`, `Investment`, `Education`, `Travel`, `Others`

### Calculation Utilities

| Function | Description |
|---|---|
| `calcSummary(transactions)` | Returns `{ income, expenses, balance, savingsRate }` |
| `calcMonthlyData(transactions)` | Returns last 6 months grouped with income/expenses/balance per month |
| `calcCategoryBreakdown(transactions)` | Returns expense categories sorted by value with percentage and colour |
| `calcInsights(transactions)` | Returns this-month vs last-month comparison, top categories, savings rate |

---

## Notification System

Every mutating action in the store automatically calls `addNotification()` with a typed payload:

| Type | Triggered by | Visible to |
|---|---|---|
| `transaction_add` | Adding a transaction | Admin only |
| `transaction_edit` | Editing a transaction | Admin only |
| `transaction_delete` | Deleting a transaction | Admin only |
| `role_change` | Switching role | Admin + Viewer |
| `feature_change` | Toggling a feature flag | Admin + Viewer |

Notifications cap at **100 entries** (FIFO — oldest dropped first).

---

## Formatting Utilities (`utils/helpers.js`)

```js
// Currency formatting in INR
formatCurrency(85000)           // → "₹85,000"
formatCurrency(150000, true)    // → "₹1.5L"  (compact)
formatCurrency(5000, true)      // → "₹5.0K"  (compact)

// Date formatting
formatDate(isoString, "short")       // → "01 Jun"
formatDate(isoString, "long")        // → "01 June 2025"
formatDate(isoString, "relative")    // → "2d ago"
formatDate(isoString, "month-year")  // → "June 2025"

// Unique ID
nanoid()  // → "k3x9f2a1b" (alphanumeric, collision-safe)
```

---

## Customisation

### Adding a New Category

1. Open `utils/mockData.js`
2. Add the category name to the `CATEGORIES` array
3. Add a hex colour to `CATEGORY_COLORS`

```js
export const CATEGORIES = [
  // ...existing categories,
  "Subscriptions",   // ← add here
]

export const CATEGORY_COLORS = {
  // ...existing colours,
  "Subscriptions": "#f43f5e",   // ← add here
}
```

### Changing the Default Role

In `store/useStore.js`, change the initial `role` value:

```js
role: "viewer",  // change from "admin" to "viewer"
```

### Disabling a Feature Flag by Default

In `store/useStore.js`, set the flag to `false`:

```js
const defaultFeatureFlags = {
  canAdd: false,     // ← viewers cannot add by default
  canEdit: true,
  canDelete: false,  // ← viewers cannot delete by default
  canDownload: true,
  canViewInsights: true,
}
```

---

## Key Design Decisions

### 1. Notifications as Store Side-Effects
Every store action calls `addNotification()` internally rather than from components. This means the notification feed is always consistent and complete — no component coordination required.

### 2. Role Bypasses Feature Flags
Access checks always follow the pattern `role === "admin" || featureFlags.canX`. Admins are never affected by feature flag changes, so settings tweaks only affect viewers.

### 3. Undo Delete via Buffer
Deleted transactions are held in `deletedTransaction` state (not immediately discarded). The Sonner toast's action button calls `undoDelete()`, which moves the buffered transaction back into the list. `clearDeleted()` is called on toast dismiss or auto-close.

### 4. Derived Selectors Outside the Store
`useFilteredTransactions` and `useUnreadCount` are exported standalone hooks. They subscribe to just the slices of state they need, which avoids unnecessary re-renders across the component tree.

### 5. localStorage Persistence is Partial
Only `role`, `featureFlags`, `transactions`, and `notifications` are persisted. UI state (`isAddModalOpen`, `editingTransaction`, `filters`, `isLoading`) is intentionally excluded so the app always opens in a clean interactive state.

---

## Browser Support

Supports all modern browsers (Chrome, Firefox, Safari, Edge). Requires JavaScript enabled. Uses `localStorage` for state persistence — private/incognito browsing will reset state on each session.

---

## License

MIT