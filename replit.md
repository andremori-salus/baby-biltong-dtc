# Billies - Baby-Safe Biltong Marketing Website

## Overview

Billies is a modern direct-to-consumer (DTC) marketing website for baby-safe biltong, a teething product adapted from traditional South African butchery techniques. The product is positioned as a teething aid rather than a snack, targeting parents with babies 6+ months old who are teething.

The website is a single-page application built with React, featuring multiple sections that educate parents about the product's safety features, manufacturing process, and brand story. The design emphasizes trust-building through clarity, warmth, and paediatric-informed messaging.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System:**
- React 18 with TypeScript for type safety
- Vite as the build tool and development server
- Wouter for lightweight client-side routing
- Single-page application (SPA) architecture with component-based design

**UI Component Library:**
- shadcn/ui components (Radix UI primitives) for accessible, customizable UI elements
- Tailwind CSS for utility-first styling with custom design system
- Class Variance Authority (CVA) for variant-based component styling

**State Management:**
- TanStack Query (React Query) for server state management and API data fetching
- Local component state with React hooks for UI interactions

**Design System:**
- Custom color palette with HSL-based CSS variables for theming
- Soft pastel primary colors (mint/blue/blush options) with warm neutral backgrounds
- Responsive typography using DM Sans and other Google Fonts
- Mobile-first responsive design with Tailwind breakpoints (sm: 640px, md: 768px, lg: 1024px, xl: 1280px)

### Backend Architecture

**Server Framework:**
- Express.js server running on Node.js
- TypeScript for type safety across the stack
- RESTful API architecture for newsletter subscriptions

**Development Environment:**
- Development mode uses Vite dev server with HMR (Hot Module Replacement)
- Production mode serves pre-built static assets
- Custom middleware for logging and request handling

**Storage Layer:**
- In-memory storage implementation (MemStorage class) for development
- Designed to be easily swapped with persistent database storage
- Prepared for PostgreSQL integration with Drizzle ORM (schema defined but not actively used)

### Data Storage Solutions

**Current Implementation:**
- In-memory Map-based storage for users and newsletter subscribers
- No persistent database in current setup

**Prepared Infrastructure:**
- Drizzle ORM configured for PostgreSQL
- Database schema defined in `shared/schema.ts`:
  - `users` table with username/password authentication
  - `newsletter_subscribers` table with email and subscription timestamp
- Zod schemas for runtime validation of inputs
- Migration system configured via `drizzle-kit`

**Data Models:**
- User: id, username, password
- Newsletter Subscriber: id, email, subscribedAt timestamp

### API Structure

**Endpoints:**
- `POST /api/newsletter/subscribe` - Newsletter subscription with email validation
  - Request: `{ email: string }`
  - Response: Success message or error
  - Handles duplicate email detection
  - Validates email format using Zod schema

**API Client:**
- Custom `apiRequest` function in `lib/queryClient.ts` for typed API calls
- Automatic error handling with status code checking
- Integration with TanStack Query for mutations and caching

### External Dependencies

**Core Framework Dependencies:**
- React ecosystem: `react`, `react-dom`, `@tanstack/react-query`
- Build tools: `vite`, `tsx`, `esbuild`
- Routing: `wouter`

**UI Component Libraries:**
- Radix UI primitives (30+ components including accordion, dialog, dropdown, toast, etc.)
- Tailwind CSS with PostCSS and Autoprefixer
- Lucide React for icons
- React Icons for additional icon sets

**Form Handling & Validation:**
- React Hook Form with Hookform Resolvers
- Zod for schema validation
- Drizzle-Zod for database schema to Zod schema conversion

**Database & ORM:**
- Drizzle ORM for PostgreSQL interactions
- Drizzle Kit for migrations
- PostgreSQL driver (`pg`)
- `connect-pg-simple` for session storage (prepared but not actively used)

**Utility Libraries:**
- `date-fns` for date formatting
- `clsx` and `class-variance-authority` for conditional class management
- `nanoid` for unique ID generation

**Third-Party Services:**
- Google Fonts API for typography (DM Sans, Fira Code, etc.)
- Asset management through Vite's static file handling

**Replit-Specific Integrations:**
- `@replit/vite-plugin-runtime-error-modal` for development error overlays
- `@replit/vite-plugin-cartographer` for development tooling
- `@replit/vite-plugin-dev-banner` for development environment indicators

**Build & Deployment:**
- Custom build script using esbuild for server bundling
- Vite for client bundling with optimization
- Server dependencies bundled to reduce cold start times
- Static asset serving from `dist/public` directory