# Motivational Quote Generator

A simple web app that generates motivational quotes from a user-provided theme using the OpenAI API.

## Setup
- Install dependencies: `npm install`
- Create `.env` with:
  - `OPENAI_API_KEY=sk-...`
  - `PORT=3000`

## Run (Next.js)
- Dev: `npm run dev`
- Build: `npm run build`
- Start: `npm start`

Open `http://localhost:3000`.

API: `POST /api/generate` with `{ "theme": "discipline" }` → `{ "quote": "..." }`.
