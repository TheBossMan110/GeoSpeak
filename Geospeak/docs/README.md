# GeoSpeak — Language Master

A production-ready Next.js app for real-time, context-aware translation with:
- Gemini AI for translation and embeddings (via the AI SDK) [^6].
- Turso (libSQL) database for users, sessions, history, and bilingual examples.
- Responsive UI using Tailwind + shadcn/ui, with mic dictation and TTS playback.
- Auth (Signup/Login/Logout) with cookie sessions.

This app uses Next.js Route Handlers to implement a Backend-for-Frontend API layer that handles HTTP requests and returns JSON [^5]. Build incrementally and manage env vars securely as you evolve the app [^1][^3].

## Quick Start

1) Clone or download this project.
2) Set environment variables:
- GOOGLE_GENERATIVE_AI_API_KEY=your_gemini_key
- TURSO_DATABASE_URL=libsql://<your-db-url>
- TURSO_AUTH_TOKEN=<your-auth-token>

3) Initialize Turso:
- Run scripts/sql/001_init_turso.sql using the Turso CLI or dashboard.

4) Install and run:
- npm install
- npm run dev
- Open http://localhost:3000

On Vercel:
- Add env vars in Project Settings and Deploy. Route Handlers power your /api/* endpoints [^5].

## Features
- Translate page with language pickers, mic, copy, TTS, and Top-K retrieval.
- History page with filtering, pagination, export CSV.
- Settings (dark mode, defaults, notifications, autosave).
- Profile page (demo fields).
- Auth: Signup, Login, Logout with secure cookies.

## Architecture
- Frontend: Next.js App Router + shadcn/ui.
- Backend-for-Frontend: Route Handlers under app/api/*:
  - /api/translate — embed (Gemini) + retrieval (Turso) + translate (Gemini).
  - /api/retrieve — nearest examples via cosine similarity in Node (embeddings stored as JSON).
  - /api/history — per-user history storage.
  - /api/auth/* — signup, login, logout, and me.
- Database: Turso (libSQL).
- Mic/TTS: Web Speech API.

## Notes
- Retrieval: Add your own bilingual examples and backfill embeddings JSON arrays to improve quality.
- Security: Passwords hashed with bcryptjs; session token in HttpOnly cookie.
- Extensibility: Add delete/edit endpoints in history, admin UI for corpus management, and RAG improvements.

References:
- App Router fundamentals and server features [^5].
- Supported browsers and modern JS support [^2].
- Getting started and environment variables best practices [^3].
- AI SDK usage for model calls (generateText, embed) [^6].
