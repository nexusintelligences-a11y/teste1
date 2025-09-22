# Lipi - Notion Clone

## Overview
Lipi is a SaaS web application and Notion.so replica featuring real-time collaboration and customizable workspaces. Built using Next.js 15, shadcn/ui, TailwindCSS, and PostgreSQL with Drizzle ORM.

## Project Status 
✅ **Successfully imported and configured for Replit environment**

## Recent Changes (September 22, 2025)
- ✅ **Fresh Import Completed**: Successfully imported project from GitHub and configured for Replit environment
- ✅ **Dependencies Installed**: All bun packages installed successfully
- ✅ **Environment Configuration**: Created lib/env.ts for environment variable validation
- ✅ **Import Path Issues Fixed**: Resolved @ alias configuration and import paths in tsconfig.json and layout.tsx
- ✅ **Development Workflow**: Configured Frontend Server workflow running on port 5000 with proper host settings
- ✅ **Deployment Ready**: Configured autoscale deployment with bun build and run commands
- ✅ **Application Tested**: Homepage and dashboard loading successfully with HTTP 200 responses

## Architecture
- **Frontend**: Next.js 15 with React 19 RC and Turbopack
- **Backend**: Next.js API routes with NextAuth.js authentication
- **Database**: PostgreSQL with Drizzle ORM
- **UI**: shadcn/ui components with TailwindCSS
- **Authentication**: NextAuth.js with Google, GitHub, and credentials providers
- **Deployment**: Configured for Replit autoscale deployment

## Key Features
- User authentication (OAuth + credentials)
- Workspace management
- File and folder organization
- Collaborative editing capabilities
- Subscription management integration
- Real-time updates

## Environment Configuration
The application requires several environment variables:
- `DATABASE_URL`: PostgreSQL connection (automatically configured)
- `NEXTAUTH_*`: Authentication configuration
- OAuth provider credentials (Google, GitHub)
- Optional: Redis for rate limiting

## Current State
- ✅ Dependencies installed
- ✅ Database schema created and migrated
- ✅ Development server running on port 5000
- ✅ Authentication system configured
- ✅ Ready for development and deployment

## Technology Stack
- Next.js 15.0.4-canary with App Router
- React 19 RC with React Compiler
- TypeScript
- TailwindCSS + shadcn/ui
- Drizzle ORM + PostgreSQL
- NextAuth.js
- Bun as package manager

## Development Notes
- Uses Turbopack for faster development builds
- Environment validation can be skipped with SKIP_ENV_VALIDATION=true
- Redis rate limiting is optional and disabled by default
- Font optimization includes custom Cal Sans and Virgil fonts