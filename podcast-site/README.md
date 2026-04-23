# SIGNAL — Full-Stack Podcast Platform

A bold, modern, fully responsive podcast platform with a React + Vite frontend and a Node.js + Express backend API.

## 🎙️ Features

- **7 Pages**: Home, Episodes, Episode Detail, Guests, About, Subscribe, Contact
- **Custom Audio Player** with play/pause, scrubbing, skip, volume, and playback speed
- **Dynamic Filtering** on Episodes and Guests pages (search + tag/topic filters)
- **API-integrated Contact Form** with validation and backend submission
- **API-integrated Newsletter Subscription** from footer and subscribe flows
- **Authentication API** with register/login/refresh/logout/me endpoints
- **Protected Admin Routes** for content creation and message/subscription listing
- **Dark Theme** with acid-green accents and clean typography
- **Fully Responsive** — mobile, tablet, desktop
- **SEO-ready** page titles via React Helmet Async
- **Vercel-ready** with SPA routing config

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm 9+

### Install Dependencies
```bash
npm install
```

### Frontend Environment
Create a `.env` in the project root:

```bash
VITE_API_BASE_URL=http://localhost:4000/api
```

You can copy from `.env.example`.

### Backend Setup
```bash
cd server
npm install
```

Create `server/.env` from `server/.env.example`.

Required values:
- `PORT=4000`
- `CORS_ORIGIN=http://localhost:5173`
- `JWT_ACCESS_SECRET=...`
- `JWT_REFRESH_SECRET=...`

### Run Development Server
```bash
npm run dev
```
Opens at `http://localhost:5173`

### Run Backend API
```bash
cd server
npm run dev
```
API runs at `http://localhost:4000`.

### Build for Production
```bash
npm run build
```
Output goes to `/dist`

### Preview Production Build
```bash
npm run preview
```

### Backend Quality Checks
```bash
cd server
npm run lint
npm test
```

## 📁 Folder Structure

```
src/
├── components/       # Reusable UI components
├── config/           # Frontend environment helpers
├── services/         # API client + service layer
├── pages/            # Route-level page components
├── layouts/
├── data/             # Frontend mock data (legacy/fallback)
├── App.jsx
├── main.jsx
└── index.css

server/
├── src/
│   ├── config/       # Backend env configuration
│   ├── controllers/  # Request handlers
│   ├── data/         # In-memory datastore
│   ├── errors/       # AppError helpers
│   ├── middlewares/  # Auth, validation, error handling
│   ├── routes/       # API routing modules
│   ├── schemas/      # Zod validation schemas
│   ├── tests/        # API tests
│   ├── utils/        # JWT, pagination, async helpers
│   ├── app.js
│   └── server.js
├── .env.example
└── package.json
```

## 🔌 API Endpoints

Base URL: `http://localhost:4000/api`

### Auth
- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/refresh`
- `POST /auth/logout`
- `GET /auth/me` (Bearer token)

### Content
- `GET /episodes`
- `GET /episodes/:id`
- `POST /episodes` (admin)
- `GET /guests`
- `GET /guests/:id`
- `POST /guests` (admin)

### Engagement
- `POST /contact`
- `GET /contact` (admin)
- `POST /subscriptions`
- `GET /subscriptions` (admin)

## 🌐 Deployment on Vercel

1. Push this repo to GitHub
2. Import into Vercel
3. Framework preset: **Vite**
4. Build command: `npm run build`
5. Output directory: `dist`

The included `vercel.json` handles SPA client-side routing automatically.

## 🎨 Design System

| Token | Value |
|-------|-------|
| `ink` | `#0A0A0F` (background) |
| `surface` | `#1E1E2E` (cards) |
| `acid` | `#C8FF00` (primary accent) |
| `sky` | `#5CE1FF` (secondary accent) |
| `coral` | `#FF5C5C` (error/danger) |
| `muted` | `#6B6B85` (muted text) |
| Display font | Bebas Neue |
| Body font | DM Sans |
| Mono font | JetBrains Mono |

## 📝 Tech Stack

- **React 18** — UI library
- **Vite 5** — Build tool
- **React Router 6** — Client-side routing
- **Tailwind CSS 3** — Utility-first CSS
- **React Helmet Async** — Document head management
- **Node.js + Express** — API server
- **Zod** — Schema validation
- **JWT + bcryptjs** — Authentication and password hashing
- **Supertest + Node test runner** — API tests
