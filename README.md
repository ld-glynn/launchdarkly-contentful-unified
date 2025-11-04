# LaunchDarkly-Contentful Unified

A unified Next.js application combining documentation, strategic value content, and a live demonstration of the LaunchDarkly-Contentful integration.

## Overview

This project brings together:
- **Strategic Value Pages**: Business-focused content for sales, marketing, and product teams
- **Technical Documentation**: Complete implementation guides and API references
- **Live Demo**: Interactive proof of concept showcasing the integration

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- LaunchDarkly account with client-side ID
- Contentful account with space and access token

### Installation

1. Install dependencies:
```bash
npm install
```

2. Copy environment variables:
```bash
cp .env.example .env
```

3. Configure your environment variables in `.env`:
```
NEXT_PUBLIC_LD_CLIENT_SIDE_ID=your_launchdarkly_client_side_id
NEXT_PUBLIC_CONTENTFUL_SPACE_ID=your_contentful_space_id
NEXT_PUBLIC_CONTENTFUL_ACCESS_TOKEN=your_contentful_access_token
```

4. Start the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout with providers
│   ├── page.tsx                # Landing page
│   ├── globals.css             # Design system (preserved from docs)
│   ├── docs/                   # Documentation section
│   ├── strategic/              # Strategic value section
│   ├── demo/                   # Live demo section
│   └── api/                    # API routes
├── components/
│   ├── layout/                 # Layout components
│   ├── ui/                     # shadcn-ui components
│   ├── demo/                   # Demo components
│   └── providers/              # React providers
├── hooks/                      # Integration hooks
└── lib/                        # Utilities and clients
```

## Key Features

- ✅ **Preserved Design System**: Dark theme with LaunchDarkly-inspired color palette
- ✅ **Unified Navigation**: Single sidebar with three sections (Strategic, Docs, Demo)
- ✅ **Next.js App Router**: Modern Next.js 14 with App Router
- ✅ **Live Integration Demo**: Real-time LaunchDarkly-Contentful integration
- ✅ **Strategic Content**: Business value pages for enablement

## Pages Status

### ✅ Completed
- Root layout and landing page
- Docs layout and sidebar navigation
- Design system and UI components
- Integration hooks (useLaunchDarklyContentful, useFlagMetadata, etc.)
- React Query provider

### 📝 To Be Added

**Strategic Pages** (extract from INTEGRATION_BENEFITS.md):
- `/strategic/page.tsx` - Overview
- `/strategic/business-value/page.tsx` - Business benefits and ROI
- `/strategic/use-cases/page.tsx` - Use cases and examples
- `/strategic/positioning/page.tsx` - Sales/marketing positioning

**Documentation Pages** (port from contentful-launchpad-docs):
- `/docs/getting-started/page.tsx`
- `/docs/configuration/page.tsx`
- `/docs/usage/page.tsx`
- `/docs/api-reference/page.tsx`
- `/docs/examples/page.tsx`
- `/docs/troubleshooting/page.tsx`

**Demo Pages** (port from launchdarkly-contentful-showcase):
- `/demo/page.tsx` - Main demo page
- `/demo/products/page.tsx` - Products showcase
- `/demo/pricing/page.tsx` - Pricing examples
- `/demo/interactive/page.tsx` - Interactive examples

**API Routes** (port from showcase):
- `/api/content/[id]/route.ts`
- `/api/flag-metadata/[id]/route.ts`
- `/api/health/route.ts`

**Demo Components** (port and adapt from showcase):
- `DynamicHeroSection.tsx`
- `ProductShowcase.tsx`
- `PricingSection.tsx`
- `BenefitsSection.tsx`
- `DebugPanel.tsx`
- `ErrorMessage.tsx`

## Design System

The design system from `contentful-launchpad-docs` has been preserved:

- Dark theme with LaunchDarkly blue accents
- Extended color palette (blue, cyan, teal, purple, pink, etc.)
- Gradient utilities
- Glow effects
- Consistent typography (Inter, JetBrains Mono)

All colors are defined in HSL format in `src/app/globals.css`.

## Development

### Build
```bash
npm run build
```

### Start Production Server
```bash
npm start
```

### Lint
```bash
npm run lint
```

## Reference Projects

This unified project combines content from:
- `contentful-launchpad-docs` - Documentation and design system
- `launchdarkly-contentful-showcase` - Demo and integration logic

Both source projects remain as reference points.

## License

MIT
