# A Year With Me

> *"A little space to dream, grow, and remember."*

A feminine, romantic, full-stack yearly planner and self-reflection journal inspired by an heirloom burgundy-and-blush scrapbook diary.

## Features

- **Landing Page**: Hero watercolor diary illustration, tagline, purpose description, delicate seasonal emblem preview, and **Create Your Account** / **Login** actions.
- **Secure Authentication**:
  - Register with name, email, and password (passwords hashed with `bcrypt`, 12 salt rounds).
  - Sign in and sign out safely using signed **JWTs stored in HTTP-only, SameSite=Lax cookies**.
  - Express authentication middleware protecting all private journal routes.
  - Strict per-user isolation: every MongoDB query is scoped to the authenticated user's `_id`, preventing one user from accessing another user's entries or goals.
  - Rate limiting, Helmet security headers, Same-Origin CSRF guard, and client + server validation.
- **Personalized Year Dashboard**:
  - Greets each user with *"Hello, [User's Name] ♡"* and *"Let's make this year a beautiful one."*
  - Year switcher (`2000–2100`), gentle yearly keepsake summary ribbon, and **Export keepsake JSON** button.
  - Responsive grid of all **12 clickable month cards** (January–December), each featuring its month name, bespoke seasonal botanical illustration, completed goal count, and goal completion percentage bar.
- **Interactive Month Diary Chapters (`/month/:year/:month`)**:
  - **Monthly Goals**: Create intentions by category, check/uncheck completed goals, and delete goals—live updating dashboard counts and percentages.
  - **Diary Entries**: Write, edit, and delete dated journal entries on warm lined paper with mood tags and optional hashtag notes.
  - **Reflections & Gratitude**: Set a word/intention of the month, monthly mood, letter/reflection, gratitude list, and proud moments.

## Palette & Typography

- Deep Burgundy: `#651D32`
- Wine Burgundy: `#842D49`
- Blush Pink: `#F4C9D4`
- Soft Pink: `#FBE5EA`
- Cream: `#FFF8F5`
- Muted Rose: `#B77A8C`
- Dark Text: `#39232B`
- Fonts: **Great Vibes**, **Cormorant Garamond**, and **DM Sans**

## Project Structure

```text
a-year-with-me/
  package.json          # Runs server & client together via concurrently
  .env.example          # Environment configuration template
  server/               # Express + Mongoose + bcrypt + JWT cookie API
  client/               # React 19 + Vite + Tailwind CSS v4 frontend
```

## Getting Started

1. Make sure **MongoDB** is running locally (default `mongodb://127.0.0.1:27017/a-year-with-me`).
2. Install dependencies (already done if set up):
   ```bash
   npm run install:all
   ```
3. Confirm `.env` exists (copied from `.env.example` with a strong random `JWT_SECRET`).
4. Start both the backend (`http://localhost:5000`) and frontend (`http://localhost:5173`):
   ```bash
   npm run dev
   ```
5. To build for production and serve the full app from Express:
   ```bash
   npm run build
   npm start
   ```
