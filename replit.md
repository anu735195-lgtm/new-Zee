# XeeTrack - Project Management Platform

## Overview
XeeTrack is a comprehensive role-based project management system built with React, TypeScript, and Vite. It supports different user roles (Manager, Employee, Client) with specialized dashboards and features for brochure design, project tracking, file management, and client collaboration.

## Project Architecture
- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS + Lucide React icons
- **Rich Text**: Quill editor with react-quill
- **Routing**: React Router DOM v7
- **State Management**: React Context API for auth and data

## Current Status
- ✅ Project successfully migrated from GitHub import
- ✅ Dependencies installed and configured  
- ✅ Vite configured for Replit environment (0.0.0.0:5000)
- ✅ Development workflow active and running
- ✅ Deployment configuration set up for production
- ✅ Authentication system with demo users

## Key Features
- Role-based authentication (Manager, Employee, Client dashboards)
- Brochure design and review system
- Project management with stages and tasks
- File management and download center
- Comment and feedback system
- Storage management
- Client feedback reports

## Demo Accounts
- Manager: manager@xeetrack.com
- Employee: employee@xeetrack.com  
- Client: client@xeetrack.com
- Password: demo123 (for all accounts)

## Development Setup
- Server runs on port 5000 via `npm run dev`
- Hot module replacement enabled
- TypeScript compilation active

## Recent Changes (Sept 18, 2025)
- Migrated project from GitHub import subfolder to root
- Configured Vite for Replit proxy environment  
- Set up autoscale deployment configuration
- **Connected to Supabase Database**
  - Installed @supabase/supabase-js client library
  - Created Supabase client configuration in src/lib/supabase.ts  
  - Updated AuthContext to use real Supabase authentication
  - Replaced mock users with Supabase Auth system
  - Added environment variables for Supabase URL and anon key
  - Implemented sign up, sign in, and logout functionality
  - Added proper loading states and session management

## User Preferences
- Project prefers existing file structure and conventions
- Now uses **real Supabase authentication** instead of mock data
- Maintains role-based access patterns with user metadata in Supabase
- Supports email/password authentication with user roles (manager, employee, client)