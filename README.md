# GraduateConnect Platform (MERN-style, Next.js App Router)

Alumni networking and job-connect platform with authentication (JWT + Google OAuth), alumni directory, job portal with applications, events, news/blog, and a contact form using Gmail SMTP.

## Tech

- Next.js App Router (Next-lite runtime)
- Tailwind CSS (dark theme ready)
- MongoDB Atlas with Mongoose
- Auth.js (NextAuth) with Credentials + Google OAuth 2.0
- Nodemailer (Gmail SMTP)
- SWR for client data fetching
- Socket.io client scaffold (server guidance below)

## Features

- JWT-based auth with Google login
- Roles: Admin, Job Poster, Alumni/Student
- Alumni profiles and searchable directory
- Job portal (post, list, apply)
- Events (list, RSVP)
- News/Blog
- Contact form via Gmail SMTP
- Profile editing: `/profile` with `/api/users/me` (GET/PUT).
- Messaging (polling-based): `/messages` with `/api/messages` (GET/POST). Start a chat from the Directory “Message” link.
- Admin authoring UI:
  - Events: Create events on `/events` when signed in as Admin.
  - News: Publish posts on `/news` when signed in as Admin.
- Donation/Pledge simulation: `/donate` with `/api/donations` (POST, admin GET).

## Environment Variables

Copy `.env.example` to your environment (in Vercel, set these in Project Settings → Environment Variables). The Next-lite runtime does not load .env files automatically.

- MONGO_URI
- GOOGLE_CLIENT_ID
- GOOGLE_CLIENT_SECRET
- SMTP_USER
- SMTP_PASS
- ADMIN_EMAIL
- JWT_SECRET

All server-side code reads from `process.env`. Do not expose secrets to the client.

## Running

- In v0, click Publish or Preview. Ensure environment variables are set in Project Settings.
- For local Next.js dev (outside v0), install dependencies and set up `.env` from `.env.example`.

## Socket.io (Chat) Note

This scaffold includes the data model for messages. Running a true Socket.io server typically requires a custom Node server (not serverless-only). For production-ready real-time messaging, consider:
- Hosting a small Node server using Socket.io, or
- Using a managed WebSocket service (e.g., Ably/Pusher)

You can still build chat UI and persist messages via REST in this repo.

## Admin

`ADMIN_EMAIL` gets the admin role on first registration/login. Admin can manage jobs, events, and news via the provided APIs/sections.
