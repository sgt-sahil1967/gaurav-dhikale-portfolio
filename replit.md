# Personal Portfolio Website

## Overview

This is a modern, responsive personal portfolio website for Gaurav Dhikale, a Digital Marketing Specialist. The application showcases his professional experience, skills, and projects through an interactive single-page application. Built with React and TypeScript, it features a clean design using shadcn/ui components and Tailwind CSS for styling.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development practices
- **Routing**: Wouter for lightweight client-side routing with support for single-page navigation
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent, accessible UI components
- **State Management**: TanStack Query (React Query) for server state management and API interactions
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js server for API endpoints
- **Language**: TypeScript throughout the entire stack for consistency
- **API Design**: RESTful API with structured error handling and request/response logging
- **Session Management**: In-memory storage with user session support (though not actively used in current implementation)

### Component Structure
- **UI Components**: Comprehensive shadcn/ui component library including forms, navigation, dialogs, and feedback components
- **Layout**: Responsive design with mobile-first approach
- **Sections**: Modular component architecture with dedicated sections for hero, about, skills, experience, projects, and contact
- **Navigation**: Smooth scrolling navigation with active state tracking

### Form Handling
- **Validation**: Zod schema validation for type-safe form data processing
- **Contact Form**: Full-stack contact form implementation with client-side validation and server-side processing
- **Error Handling**: Comprehensive error states with user-friendly feedback via toast notifications

### Development Tools
- **Type Checking**: Strict TypeScript configuration with comprehensive type coverage
- **Code Quality**: ESLint and Prettier integration for consistent code formatting
- **Hot Reload**: Vite's fast hot module replacement for efficient development
- **Path Aliases**: Clean import paths using TypeScript path mapping

## External Dependencies

### Database & ORM
- **Drizzle ORM**: Type-safe database interactions with PostgreSQL dialect
- **Neon Database**: Serverless PostgreSQL database (configured but not actively used in current portfolio)

### UI & Styling
- **Radix UI**: Unstyled, accessible UI primitives for complex components
- **Tailwind CSS**: Utility-first CSS framework with custom design system
- **Lucide React**: Modern icon library for consistent iconography
- **class-variance-authority**: Type-safe variant handling for component styling

### Development & Build
- **Vite**: Next-generation frontend build tool with React plugin
- **PostCSS**: CSS processing with Tailwind and Autoprefixer
- **esbuild**: Fast bundler for server-side code compilation

### Utilities
- **date-fns**: Date manipulation and formatting
- **clsx**: Conditional class name utility
- **nanoid**: Unique ID generation for components
- **wouter**: Minimalist routing library for React

### Validation & Forms
- **Zod**: TypeScript-first schema validation
- **React Hook Form**: Performant forms with easy validation
- **@hookform/resolvers**: Zod integration for React Hook Form

The application is designed to be easily deployable on platforms like Replit with minimal configuration, featuring environment-based database connections and production-ready build processes.