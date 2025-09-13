# Overview

This is a Roadmap Planning Tool designed for product managers to create and visualize quarterly roadmaps. The application enables teams to manage initiatives with drag-and-drop functionality, priority management, and team collaboration features. Built as a full-stack web application with a React frontend and Express backend, it provides a professional interface for enterprise product management workflows.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **UI Library**: Shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design system following Material Design principles
- **State Management**: TanStack Query for server state management
- **Drag & Drop**: @dnd-kit library for initiative reordering and cross-quarter movement
- **Routing**: Wouter for lightweight client-side routing

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API with CRUD operations for initiatives
- **Validation**: Zod schemas for request/response validation
- **Error Handling**: Centralized error middleware with structured responses

## Data Storage
- **Database**: PostgreSQL via Neon serverless
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema**: Type-safe database schemas with automatic TypeScript inference
- **Migrations**: Drizzle Kit for database schema management

## Component Design System
- **Color Palette**: Professional blue primary, dark slate secondary, with functional colors for status indicators
- **Priority System**: Red (high), orange (medium), green (low) with consistent badge styling
- **Team Identification**: Color-coded badges for Engineering (blue), Design (purple), Marketing (teal), Sales (orange-red)
- **Typography**: Inter font family with semantic weight variations
- **Layout**: Quarterly column-based timeline with card-based initiative display

## External Dependencies

- **Database**: Neon PostgreSQL serverless database
- **Fonts**: Google Fonts CDN for Inter font family
- **Development**: Replit-specific development tooling and banner integration
- **Session Management**: Connect-pg-simple for PostgreSQL session storage
- **UI Components**: Radix UI primitives for accessible component foundation