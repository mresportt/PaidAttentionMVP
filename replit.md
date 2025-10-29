# Paid Attention Platform

## Overview
Paid Attention is a QR code-based advertisement engagement platform that rewards users for scanning advertisements, provides advertisers with campaign management tools, and includes an admin dashboard for platform oversight.

## Purpose
- **Users**: Earn $0.25 per verified QR code scan
- **Advertisers**: Create campaigns, generate QR codes, and track engagement
- **Admins**: Monitor platform activity and manage users/campaigns

## Recent Changes
- **2025-01-29**: Initial project setup with complete schema and frontend implementation
  - Defined PostgreSQL database schema with users, campaigns, scans, and transactions tables
  - Built authentication system with role-based access (user, advertiser, admin)
  - Created landing page with hero section and feature showcase
  - Implemented user dashboard with wallet display and QR scanning interface
  - Built advertiser dashboard with campaign management
  - Created admin dashboard for platform oversight
  - Added theme toggle for light/dark mode support
  - Configured design system with Inter font and professional color scheme

## Project Architecture

### Tech Stack
- **Frontend**: React + Vite, TailwindCSS, Shadcn UI, Wouter (routing), TanStack Query
- **Backend**: Node.js + Express, PostgreSQL (Drizzle ORM), JWT authentication, bcrypt
- **Additional**: QR code generation, real-time validation

### Database Schema
- **Users**: id, username, email, password, role, balance, createdAt
- **Campaigns**: id, advertiserId, title, description, imageUrl, qrCodeData, qrCodeImageUrl, rewardAmount, budget, spent, status, startDate, endDate, createdAt
- **Scans**: id, userId, campaignId, rewardAmount, verified, scannedAt
- **Transactions**: id, userId, type, amount, description, relatedId, createdAt

### User Roles
1. **User**: Scan QR codes and earn rewards
2. **Advertiser**: Create campaigns and track performance
3. **Admin**: Platform oversight and management

### Key Features (MVP)
- User registration and JWT authentication with bcrypt
- QR code scanning for ad engagement verification
- User wallet system tracking earnings
- Advertiser campaign creation and management
- Campaign analytics and reporting
- Admin dashboard for platform oversight
- QR code generation for campaigns
- Scan verification to prevent duplicates
- Responsive UI with dark mode support

## User Preferences
- Professional fintech-inspired design
- Clean, modern interface with trust signals
- Mobile-first responsive design
- Accessible and keyboard-friendly

## Project Structure
```
/client                 # Frontend React application
  /src
    /components         # Reusable UI components
      /ui              # Shadcn UI components
      ThemeProvider.tsx
      ThemeToggle.tsx
    /lib               # Utilities
      auth.tsx         # Authentication context
      queryClient.ts   # TanStack Query setup
    /pages             # Application pages
      landing.tsx      # Public landing page
      login.tsx        # Login page
      register.tsx     # Registration page
      user-dashboard.tsx
      scan.tsx
      advertiser-dashboard.tsx
      campaign-create.tsx
      campaign-detail.tsx
      admin-dashboard.tsx
    App.tsx            # Main app with routing
    index.css          # Global styles
  index.html

/server                # Backend Express application
  db.ts               # Database connection
  storage.ts          # Storage interface
  routes.ts           # API routes
  index.ts            # Server entry point

/shared               # Shared code
  schema.ts           # Database schema and types

design_guidelines.md  # UI/UX design system
```

## Development Workflow
1. Frontend components use Shadcn UI and follow design_guidelines.md
2. All data flows through TanStack Query with type safety
3. Authentication via JWT stored in localStorage
4. Database operations through Drizzle ORM
5. QR code generation using qrcode library

## API Endpoints (To be implemented)
- POST `/api/auth/register` - User registration
- POST `/api/auth/login` - User login
- GET `/api/user/profile` - Get user profile
- GET `/api/user/scans` - Get user scans
- GET `/api/user/transactions` - Get user transactions
- POST `/api/scans/verify` - Verify QR code scan
- GET `/api/campaigns` - Get campaigns (advertiser)
- POST `/api/campaigns` - Create campaign
- GET `/api/campaigns/:id` - Get campaign details
- GET `/api/advertiser/campaigns` - Get advertiser's campaigns
- GET `/api/admin/users` - Get all users (admin)
- GET `/api/admin/campaigns` - Get all campaigns (admin)
- GET `/api/admin/scans` - Get all scans (admin)

## Next Steps
- Implement backend API routes with JWT authentication
- Set up PostgreSQL database with Drizzle
- Implement QR code generation for campaigns
- Add scan verification logic
- Implement wallet transaction system
- Connect frontend to backend APIs
- Add analytics and reporting features
- Implement payment processing for withdrawals
