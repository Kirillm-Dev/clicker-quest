# Overview

This is an idle/incremental clicker game called "Idle Empire" built as a full-stack web application. The game features a modern React frontend with a comprehensive UI component system, backed by an Express.js server with PostgreSQL database integration using Drizzle ORM. Players can click to earn coins, purchase upgrades and auto-clickers, unlock achievements, and progress through a prestige system for long-term gameplay progression.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: Zustand with persistence middleware for game state management
- **UI Components**: Comprehensive component library based on Radix UI primitives with shadcn/ui styling
- **Styling**: Tailwind CSS with CSS variables for theming and dark mode support
- **Build System**: Vite for fast development and optimized production builds
- **Game Engine**: Custom game loop with requestAnimationFrame for smooth gameplay and real-time updates

## Backend Architecture
- **Runtime**: Node.js with Express.js framework for REST API endpoints
- **Language**: TypeScript with ES modules for modern JavaScript features
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Storage Layer**: Abstracted storage interface supporting both in-memory (development) and database (production) implementations
- **Session Management**: Express session handling with PostgreSQL session store
- **Development**: Hot module replacement and live reloading via Vite integration

## Data Storage Solutions
- **Primary Database**: PostgreSQL configured via Neon serverless driver
- **ORM**: Drizzle ORM with schema-first approach and automatic TypeScript type generation
- **Game State Schema**: Comprehensive game state tracking including coins, energy, upgrades, buildings, achievements, and player statistics
- **Migrations**: Database migrations managed through Drizzle Kit
- **Session Storage**: PostgreSQL-backed session storage for user persistence

## Game Architecture Patterns
- **State Management**: Centralized Zustand store with persistence for offline capability
- **Component Structure**: Modular game components (GameHeader, MainClickArea, UpgradeShop, PrestigePanel, AchievementSystem)
- **Real-time Updates**: Game loop handling passive income calculation, achievement checking, and auto-save functionality
- **Upgrade System**: Flexible upgrade data structure supporting multiple categories and unlock requirements
- **Achievement System**: Event-driven achievement unlocking with notification system

# External Dependencies

## Frontend Dependencies
- **UI Framework**: React with Radix UI component primitives for accessibility and functionality
- **State Management**: Zustand for lightweight state management with persistence
- **HTTP Client**: TanStack Query for server state management and caching
- **Styling**: Tailwind CSS with class-variance-authority for component variants
- **Icons**: Lucide React for consistent iconography
- **Form Handling**: React Hook Form with Zod validation resolvers
- **Utilities**: date-fns for date manipulation, clsx for conditional classes

## Backend Dependencies
- **Database**: Neon PostgreSQL serverless database with connection pooling
- **ORM**: Drizzle ORM for type-safe database queries and schema management
- **Session Management**: connect-pg-simple for PostgreSQL session storage
- **Validation**: Zod for runtime type checking and schema validation
- **Development**: tsx for TypeScript execution, esbuild for production builds

## Development Tools
- **Build System**: Vite with React plugin and runtime error overlay
- **TypeScript**: Full type checking with strict configuration
- **Database Tools**: Drizzle Kit for schema migrations and database management
- **Development Environment**: Replit-specific plugins for cartographer and error handling