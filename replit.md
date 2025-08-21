# Blox Fruits Trade Calculator

## Overview

This is a modern web application designed for Blox Fruits trading in Roblox. The platform provides a comprehensive trading calculator and value tracker that allows users to compare trades, analyze item values, and make informed trading decisions with real-time data and trend analysis. The application focuses on gaming items including fruits, gamepasses, and limited items, with features like demand metrics, value trends, and fairness ratings for trades.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with custom gaming-themed color schemes and dark mode design
- **Component Library**: Radix UI primitives with shadcn/ui components for consistent, accessible UI elements
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Server**: Express.js with TypeScript running on Node.js
- **API Design**: RESTful endpoints for item management, trading calculations, and search functionality
- **Data Storage**: In-memory storage implementation with interface for future database integration
- **Development Setup**: Hot module replacement with Vite middleware integration for seamless development experience

### Database Schema Design
- **ORM**: Drizzle ORM configured for PostgreSQL with type-safe database operations
- **Tables**: 
  - `items` table for storing fruit/gamepass/limited item data with value tracking
  - `trades` table for storing trade calculations and history
- **Data Types**: Support for large numeric values (using decimal precision), trend tracking, and demand metrics
- **Migration System**: Drizzle Kit for schema management and database migrations

### Authentication and Data Management
- **Session Management**: Configured for connect-pg-simple session store (ready for PostgreSQL integration)
- **Data Validation**: Zod schemas for runtime type checking and API request validation
- **Error Handling**: Centralized error handling with proper HTTP status codes and user-friendly messages

### Gaming-Specific Features
- **Item Classification**: Support for different item types (fruits, gamepasses, limiteds) with rarity systems
- **Value Tracking**: Real-time value monitoring with trend analysis (overpaid, stable, underpaid, soon)
- **Demand System**: 1-10 demand rating system with visual demand meters
- **Trade Calculator**: Fairness rating system (W/F/L) with percentage-based value comparisons
- **Search and Filtering**: Advanced search capabilities with category filtering and sorting options

### Performance Optimizations
- **Caching Strategy**: React Query with 5-minute stale times for search results and infinite cache for stable data
- **Code Splitting**: Dynamic imports for development-only features (Replit cartographer)
- **Asset Optimization**: CDN integration for external fonts and icons
- **SEO Optimization**: Comprehensive meta tags, Open Graph, and structured data for search engines

## External Dependencies

### Core Runtime Dependencies
- **@neondatabase/serverless**: Serverless PostgreSQL client for Neon database integration
- **drizzle-orm**: Type-safe ORM for database operations with PostgreSQL support
- **@tanstack/react-query**: Server state management and caching solution
- **wouter**: Lightweight React router for client-side navigation
- **zod**: Schema validation library for runtime type checking

### UI and Styling
- **@radix-ui/***: Comprehensive set of accessible, unstyled UI primitives
- **tailwindcss**: Utility-first CSS framework with custom gaming theme
- **class-variance-authority**: Utility for creating component variants
- **lucide-react**: Icon library for consistent iconography

### Development and Build Tools
- **vite**: Fast build tool and development server
- **typescript**: Static type checking for enhanced development experience
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay for Replit environment
- **@replit/vite-plugin-cartographer**: Development-only code mapping for Replit

### External Services
- **Google Fonts**: Inter and JetBrains Mono fonts for typography
- **Font Awesome**: Icon library via CDN for gaming-specific icons
- **Replit Development Banner**: Development environment integration

### Gaming Data Integration
- **Real-time Value APIs**: Prepared for integration with Blox Fruits value tracking services
- **Image CDN**: External image hosting for item thumbnails and assets
- **Trend Analysis**: Market data processing for value prediction algorithms