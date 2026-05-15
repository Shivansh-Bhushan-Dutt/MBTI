# MBTI

A full-stack MBTI personality test project with a Node.js backend and a Vite/React frontend.

## Project Structure

- `backend/` - Express API
- `frontend/` - React + Vite app
- `database-schema.sql` - Supabase/PostgreSQL schema

## Why the frontend may not open on GitHub

The frontend depends on Supabase environment variables at build time:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

If those values are missing in the deployed environment, the app can mount but login, registration, and data loading will fail. This repository now shows a clear warning instead of crashing.

## Local Setup

### Backend

```bash
cd backend
npm install
npm start
```

### Frontend

Create `frontend/.env` from `frontend/.env.example`, then run:

```bash
cd frontend
npm install
npm run dev
```

## Production Build

```bash
cd frontend
npm run build
```

The production output is generated in `frontend/dist`.

## Deployment Notes

- Do not commit real Supabase secrets.
- Configure `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in your deployment platform before building the frontend.
- If you use GitHub Pages, build the app first and publish the `dist` folder.

## Database

Run `database-schema.sql` in Supabase to create the required tables before using the frontend.
