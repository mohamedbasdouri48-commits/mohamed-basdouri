# NexusLearn — AI-Powered E-Learning Platform

A production-quality, full-stack e-learning platform with a futuristic UI inspired by Coursera, Udemy, and Duolingo.

![NexusLearn](https://img.shields.io/badge/React-19-61DAFB?style=flat-square)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=flat-square)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-14+-336791?style=flat-square)

## Features

- **Modern Landing Page** — Glassmorphism, gradients, Framer Motion animations
- **JWT Authentication** — Student, Teacher, and Admin roles
- **Student Dashboard** — Progress tracking, XP charts, enrolled courses
- **Teacher Dashboard** — Course analytics, enrollment charts
- **Admin Panel** — User management, platform stats
- **Video Course Player** — Embedded lessons with progress tracking
- **AI Chatbot (NexusAI)** — Context-aware learning assistant
- **AI-Generated Quizzes** — Dynamic quiz generation per course
- **Certificates** — Auto-issued on 100% course completion
- **Leaderboard & Gamification** — XP, streaks, rankings
- **Real-time Chat** — Socket.io powered community chat
- **Notes System** — Per-lesson note taking
- **Search & Categories** — Filter courses by topic and level
- **Notifications** — In-app notification center
- **Dark/Light Mode** — Theme toggle with persistence
- **Fully Responsive** — Mobile-first design

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, Vite, TailwindCSS v4, Framer Motion, Recharts |
| Backend | Node.js, Express 5, Socket.io |
| Database | PostgreSQL |
| Auth | JWT (jsonwebtoken + bcryptjs) |

## Project Structure

```
nexus-learn/
├── client/                 # React + Vite frontend
│   └── src/
│       ├── components/     # Reusable UI components
│       ├── context/        # Auth, Theme, Socket providers
│       ├── pages/          # Route pages
│       └── services/       # API client
├── server/                 # Express API
│   ├── database/           # schema.sql, seed.sql, seed.js
│   ├── middleware/         # JWT auth middleware
│   └── routes/             # API route handlers
└── README.md
```

## Prerequisites

- **Node.js** 18+ ([download](https://nodejs.org))
- **PostgreSQL** 14+ ([download](https://www.postgresql.org/download/))
- **npm** (comes with Node.js)

## Installation

### 1. Clone and install dependencies

```bash
cd nexus-learn
npm install --prefix server
npm install --prefix client
```

### 2. Configure PostgreSQL

Create a database:

```sql
CREATE DATABASE nexuslearn;
```

Copy the environment file and update your credentials:

```bash
cd server
cp .env.example .env
```

Edit `server/.env`:

```env
PORT=5000
DATABASE_URL=postgresql://YOUR_USER:YOUR_PASSWORD@localhost:5432/nexuslearn
JWT_SECRET=your-super-secret-jwt-key-change-in-production
CLIENT_URL=http://localhost:5173
```

### 3. Seed the database

```bash
cd server
npm run db:seed
```

### 4. Start development servers

**Terminal 1 — API Server:**
```bash
cd server
npm run dev
```

**Terminal 2 — React Client:**
```bash
cd client
npm run dev
```

Open **http://localhost:5173** in your browser.

## Demo Accounts

All accounts use password: **`Password123!`**

| Email | Role |
|-------|------|
| admin@nexuslearn.com | Admin |
| sarah@nexuslearn.com | Teacher |
| mike@nexuslearn.com | Teacher |
| emma@student.com | Student |
| james@student.com | Student |
| lisa@student.com | Student |

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | Login |
| POST | `/api/auth/register` | Register |
| GET | `/api/courses` | List courses |
| GET | `/api/courses/:slug` | Course details |
| POST | `/api/courses/:id/enroll` | Enroll in course |
| POST | `/api/progress/lesson` | Update lesson progress |
| POST | `/api/ai/chat` | AI assistant chat |
| POST | `/api/ai/generate-quiz` | Generate AI quiz |
| GET | `/api/leaderboard` | XP leaderboard |
| GET | `/api/certificates` | User certificates |
| GET | `/api/chat/rooms` | Chat rooms |
| GET | `/api/search?q=` | Search courses |

## Production Build

```bash
cd client
npm run build
```

Serve the `client/dist` folder with any static host. Run the API server with `NODE_ENV=production`.

## Environment Variables

| Variable | Description |
|----------|-------------|
| `PORT` | API server port (default: 5000) |
| `DATABASE_URL` | PostgreSQL connection string |
| `JWT_SECRET` | Secret for signing JWT tokens |
| `CLIENT_URL` | Frontend URL for CORS |

## License

MIT — Built for educational purposes.
