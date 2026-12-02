# Convex Task Tracker

A full-stack task and project management app built with Next.js, Convex, and Clerk.

**Live demo:** https://convex-task-tracker.vercel.app

## Stack

- **Next.js 16** (App Router, TypeScript)
- **Convex** — real-time backend, database, and serverless functions
- **Clerk** — authentication and user management
- **shadcn/ui** — component library built on Radix UI
- **Tailwind CSS** — styling
- **Vercel** — hosting

## Features

- Sign in / sign out via Clerk
- Create multiple projects
- Add tasks to projects with a kanban board (To Do / In Progress / Done)
- Move tasks between columns
- Delete tasks
- Real-time updates — changes appear instantly across tabs without refreshing
- Per-user data isolation — users only see their own projects and tasks

## Running locally

```bash
git clone https://github.com/Vukella/convex-task-tracker
cd convex-task-tracker
npm install
```

Add a `.env.local` file:

```env
NEXT_PUBLIC_CONVEX_URL=your_convex_url
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key
```

Then run:

```bash
npx convex dev   # terminal 1
npm run dev      # terminal 2
```