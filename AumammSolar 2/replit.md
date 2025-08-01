# Overview

Aumamm is an innovative web application showcasing technology that transforms vegetable waste into UV-harvesting solar panels. The application serves as both an educational platform and marketing website, featuring interactive calculators, DIY guides for students, progress tracking, and contact forms. Built as a modern full-stack application with React frontend and Express backend, it demonstrates sustainable energy solutions through an engaging user interface.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The client-side is built with React 18 using TypeScript and follows a component-based architecture. The application uses Vite as the build tool and development server, providing fast hot module replacement and optimized production builds. The UI is constructed with shadcn/ui components built on Radix UI primitives, ensuring accessibility and consistent design patterns.

The frontend implements a single-page application (SPA) pattern using Wouter for lightweight client-side routing. State management is handled through React hooks and TanStack Query for server state management, providing efficient data fetching, caching, and synchronization.

The styling system uses Tailwind CSS with a custom design system that includes theme variables for colors (forest, ocean, sunshine, sage, earth) and supports both light and dark modes. The design follows a modern, clean aesthetic with gradients and custom color schemes.

## Backend Architecture
The server-side is built with Express.js and TypeScript, implementing a RESTful API architecture. The application uses a modular approach with separate route handlers and storage abstractions. Currently implemented with an in-memory storage system for development, but designed with interfaces to easily swap to database implementations.

The backend includes middleware for request logging, JSON parsing, and error handling. Routes are organized around resource-based endpoints (/api/contacts) with proper HTTP status codes and error responses.

## Data Storage Design
The application uses Drizzle ORM as the database toolkit with PostgreSQL as the target database dialect. The schema defines two main entities: users (with username/password authentication) and contacts (for form submissions). The storage layer implements an interface pattern (IStorage) allowing for different implementations - currently using MemStorage for development with easy migration to database-backed storage.

Database schemas are defined with proper constraints, default values using SQL functions, and timestamps. The contact form captures user information including names, email, organization, interests, and messages.

## Form Handling and Validation
Forms use React Hook Form with Zod schema validation, ensuring type safety from frontend to backend. The validation schemas are shared between client and server using Drizzle-Zod integration, providing consistent validation rules across the full stack.

The contact form implements optimistic updates with TanStack Query mutations, providing immediate user feedback and automatic retry logic for failed submissions.

## Build and Development Workflow
The application uses a unified development setup where both frontend and server run concurrently. Vite handles the client-side development with proxy capabilities, while the Express server provides API endpoints. The build process creates optimized static assets for the frontend and bundles the server code using esbuild.

Path aliases are configured for clean imports (@/ for client components, @shared for shared utilities), and TypeScript provides full type safety across the entire codebase.

# External Dependencies

## UI and Component Libraries
- **Radix UI**: Comprehensive set of accessible, unstyled UI primitives for building the component system
- **shadcn/ui**: Pre-built component library built on Radix UI with consistent styling
- **Tailwind CSS**: Utility-first CSS framework for styling and responsive design
- **Lucide React**: Icon library providing consistent iconography throughout the application
- **React Icons**: Additional icon sets including social media icons (FA icons)

## State Management and Data Fetching
- **TanStack Query**: Server state management with caching, synchronization, and background updates
- **React Hook Form**: Form state management with performance optimizations
- **Wouter**: Lightweight client-side routing library

## Database and Validation
- **Drizzle ORM**: Type-safe SQL toolkit and query builder
- **Zod**: Schema validation library for runtime type checking
- **@neondatabase/serverless**: PostgreSQL database driver optimized for serverless environments

## Development and Build Tools
- **Vite**: Frontend build tool and development server
- **esbuild**: JavaScript bundler for server-side code
- **TypeScript**: Static type checking and enhanced developer experience
- **PostCSS**: CSS processing with Autoprefixer for browser compatibility

## Utility Libraries
- **clsx & tailwind-merge**: Utility functions for conditional CSS class management
- **date-fns**: Date manipulation and formatting utilities
- **nanoid**: Unique ID generation for various application needs

## Replit Integration
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay for better debugging experience
- **@replit/vite-plugin-cartographer**: Development tooling specific to Replit environment