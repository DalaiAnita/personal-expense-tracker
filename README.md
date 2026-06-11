# Personal Expense Tracker

A polished React + Vite application for tracking expenses with role-based access, authentication, reusable components, and a mock JSON Server backend.

## Features

- Authentication with email/password and localStorage persistence
- Admin and User roles with role-based access control
- Protected routes and access denied handling
- Expense CRUD operations via JSON Server
- Filters by category and date range
- Dashboard with expense summary cards
- Responsive layout using Tailwind CSS
- Clean component and hook architecture

## Setup

1. Install dependencies:

```bash
npm install
```

2. Start the mock API server:

```bash
npm run serve:api
```

3. Open the React app in another terminal:

```bash
npm run dev
```

4. Visit the app at `http://localhost:5173`

## JSON Server Mock Data

The mock backend is powered by `db.json` and includes:

- Admin user: `admin@example.com` / `admin123`
- Normal user: `user@example.com` / `user123`
- 15 sample expense records with multiple categories and dates

## Project Structure

- `src/components/` — reusable UI components
- `src/pages/` — route pages
- `src/hooks/` — custom hooks for auth and expense state
- `src/services/` — API service methods
- `src/context/` — authentication context and session state
- `src/routes/` — route protection and app routing
- `src/styles/` — Tailwind and global styling

## Notes

- `Summary` page is reserved for admin users
- Normal users can view all expenses, add new entries, and edit or delete only their own records
- Admin users can manage all expense records
