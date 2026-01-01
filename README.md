# Kasparro Frontend Engineering Assignment (V1)

**Live Demo:** [Insert Vercel Link Here]

## Overview
Kasparro is an AI-native SEO & Brand Intelligence platform. This project implements the frontend system for:
1.  **Public Website:** Marketing narrative and product explanation.
2.  **Product Dashboard (`/app`):** Authenticated shell for the AI-SEO Audit tools.

## Tech Stack
-   **Framework:** Next.js 14+ (App Router)
-   **Language:** TypeScript
-   **Styling:** Tailwind CSS (with CSS Variables for theming)
-   **Icons:** Lucide React
-   **Animation:** Framer Motion (Subtle, purposeful interactions)
-   **Data:** Typed Mock JSON Data (No backend required)

## Folder Structure
```
src/
├── app/
│   ├── (public)/          # Marketing pages (Home, Platform, About)
│   │   └── layout.tsx     # Public layout (Navbar/Footer)
│   ├── (app)/             # Product App Group
│   │   └── app/           # App routes namespace (/app/...)
│   │       ├── layout.tsx # App layout (Sidebar)
│   │       ├── dashboard/ # Brand Snapshot
│   │       ├── audit/     # Audit Analysis Modules
│   │       └── architecture/
│   └── layout.tsx         # Root layout (Theme/Providers)
├── components/
│   ├── error-boundary.tsx # Production error handling
│   ├── features/          # Feature-specific complex components (AuditView)
│   ├── layout/            # Layout components (Sidebar, Navbar)
│   └── ui/                # Reusable primitives (Buttons, Cards - shadcn-like)
├── data/                  # Structured Mock Data & Types
└── lib/                   # Utilities (cn, formatters)
```

## Architectural Decisions

### 1. Modular "Features" vs "UI"
I separated generic UI components (Buttons) from Feature components (AuditView). This ensures that the design system remains pure while complex business logic (like handling the selected audit module state) is encapsulated within feature directories.

### 2. Type-Safe Data Layer
All data is driven by strict TypeScript interfaces (`BrandProfile`, `AuditModule`, etc.) defined in `src/data/audit-data.ts`. This simulates a real GraphQL/API response structure and prevents "ad-hoc" object shapes in components.

### 3. Route Grouping
Used Next.js Route Groups `(public)` and `(app)` to apply distinct layouts without affecting the URL structure.
-   `(public)` gets the Marketing Navbar/Footer.
-   `(app)` gets the Persistent Sidebar and Dashboard Shell.

### 4. Component Composition
The Audit view uses a "Sidebar + Detail" pattern. I chose to implement this as a single split-pane view (`AuditView`) rather than nested routes for the modules, as it provides a faster, "app-like" feel without full page reloads, which is critical for a "data-heavy" product.

### 5. Production Error Handling
Implemented a comprehensive error boundary system that:
-   Catches React errors at the root level
-   Displays user-friendly error messages
-   Includes hooks for production error logging (Sentry-ready)
-   Provides error recovery options
-   Shows detailed stack traces in development mode

### 6. Granular Component Architecture (P1 Fix)
Refactored the audit feature into highly reusable sub-components for better maintainability:
-   `ModuleSidebar` - Reusable module navigation component
-   `ModuleHeader` - Isolated header with score display
-   `InsightsSection` - Standalone insights display
-   `IssuesSection` - Reusable issues list with severity indicators
-   `RecommendationsSection` - Action items display
-   `ActivityChart` - Detailed SVG-based trend visualization with historical data

This modular approach allows each component to be:
-   Tested in isolation
-   Reused across different views
-   Modified without affecting other components
-   Easier to understand and maintain


## Tradeoffs

-   **Mock Data retrieval:** Data is imported directly from a constant file. in a real app, this would be fetched via React Server Components (RSC) or SWR/TanStack Query.
-   **Styling:** I used Tailwind utility classes extensively. For a larger team scaling this, I would enforce more strict "layer" extractions or use a library like `cva` (which I installed and used for Buttons) for all components to ensure consistency.

## Premium Aesthetics
-   Implemented a deep dark mode by default (`zinc` + `violet` palette).
-   Used `backdrop-blur` and glassmorphism for a modern "AI" feel.
-   Added micro-interactions (hover states, subtle entry animations) using `framer-motion`.

## AI-SEO Benefits & Examples
The public pages now include specific, measurable examples of AI-SEO benefits:
-   **+340% average citation rate increase** - Concrete metrics showing platform impact
-   **92% positive sentiment rate** - Demonstrating brand reputation management
-   **Real-world use cases** - SaaS, E-commerce, Healthcare, and Local Business examples
-   **Detailed methodology** - Semantic entity mapping, citation analysis, hallucination detection, EEAT optimization
-   **Quantifiable outcomes** - Specific numbers and timeframes for expected results

## Getting Started

1.  `npm install`
2.  `npm run dev`
