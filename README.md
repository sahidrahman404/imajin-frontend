# Imajin Marketplace

A modern e-commerce frontend application built with React, TanStack Router, and shadcn/ui.

## Features

- 🔐 User authentication (register/login)
- 🛍️ Product browsing with search and filtering
- 🛒 Shopping cart management
- 💳 Checkout process (full cart + partial selection)
- 📦 Order history and tracking
- 📱 Responsive design

## Tech Stack

- **Frontend**: React 19 + TypeScript
- **Routing**: TanStack Router
- **State Management**: TanStack Query + React Context
- **UI Components**: shadcn/ui + TailwindCSS
- **Forms**: React Hook Form + Zod validation
- **Notifications**: Sonner

## Prerequisites

- Node.js 22
- pnpm
- Backend API server running on `http://localhost:3000`

## Quick Start

1. **Install dependencies**

   ```bash
   pnpm install
   ```

2. **Start development server**

   ```bash
   pnpm dev
   ```

   The app will run on `http://localhost:3001`

3. **Ensure backend is running**
   The frontend expects the API server to be running on `http://localhost:3000`

## Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm serve` - Preview production build
- `pnpm test` - Run tests

## Backend Requirements

The frontend integrates with a REST API that should provide:

- User authentication endpoints (`/api/v1/auth/users/session`)
- Product management (`/api/v1/products`, `/api/v1/categories`)
- Shopping cart (`/api/v1/carts`, `/api/v1/carts/items`)
- Order management (`/api/v1/orders`)

All API responses should follow the OpenAPI spec format with `{ success: boolean, data: {...} }` structure.
