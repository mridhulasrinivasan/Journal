# Nightcap Journal

## Overview

A personal journal application with a "late-night café" aesthetic. Users can write daily journal entries, track their mood, and maintain writing streaks. The app emphasizes warmth, intimacy, and a comfortable writing experience inspired by Notion and Apple Notes.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight client-side routing)
- **State Management**: TanStack React Query for server state, React hooks for local state
- **Styling**: Tailwind CSS with CSS variables for theming (light/dark mode support)
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Build Tool**: Vite with hot module replacement

The frontend follows a component-based architecture with:
- Page components in `client/src/pages/`
- Reusable components in `client/src/components/`
- UI primitives in `client/src/components/ui/`
- Custom hooks in `client/src/hooks/`
- Utilities and providers in `client/src/lib/`

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript (ESM modules)
- **API Style**: RESTful JSON API under `/api/` prefix
- **Database ORM**: Drizzle ORM with PostgreSQL dialect

The server follows a modular structure:
- `server/index.ts`: Express app setup and middleware
- `server/routes.ts`: API route definitions
- `server/storage.ts`: Database access layer implementing `IStorage` interface
- `server/db.ts`: Database connection pool

### Data Models
- **Users**: Basic user table with id, username, password
- **Journal Entries**: Core content with id, title, content (rich text HTML), mood, date, word count
- **Streak Data**: Calculated from journal entries (current streak, longest streak, total entries, writing days)

### Design Patterns
- **Storage Interface**: `IStorage` interface abstracts database operations, allowing for potential alternative implementations
- **Schema Sharing**: Drizzle schemas in `shared/schema.ts` are used by both frontend and backend for type safety
- **Zod Validation**: Insert schemas generated from Drizzle for request validation

## External Dependencies

### Database
- **PostgreSQL**: Primary data store
- **Drizzle ORM**: Type-safe database queries and migrations
- **connect-pg-simple**: PostgreSQL session store for Express

### Frontend Libraries
- **@tanstack/react-query**: Server state management and caching
- **date-fns**: Date manipulation and formatting
- **Radix UI**: Accessible UI primitives (dialog, popover, tooltip, etc.)
- **class-variance-authority**: Component variant styling
- **Embla Carousel**: Carousel component
- **Recharts**: Chart components (via shadcn/ui)
- **Vaul**: Drawer component
- **cmdk**: Command menu component

### Development Tools
- **Vite**: Development server and build tool
- **esbuild**: Server bundling for production
- **drizzle-kit**: Database migration tooling
- **TypeScript**: Type checking across the stack

### Environment Variables
- `DATABASE_URL`: PostgreSQL connection string (required)