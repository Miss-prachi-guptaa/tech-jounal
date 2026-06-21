# Tech Diary

A full-stack MERN journaling app for developers — write entries about what you're learning, with JWT auth and full CRUD.

## Stack

- **Backend:** Node.js, Express, MongoDB (Mongoose), JWT auth, bcrypt, express-validator
- **Frontend:** React (Vite), React Router, Axios, Tailwind CSS v4, react-hook-form

## Project structure

```
tech-diary/
├── backend/
│   ├── config/          # MongoDB connection
│   ├── controllers/     # Route handler logic (auth, posts)
│   ├── middleware/      # JWT auth guard, validation, error handling
│   ├── models/          # Mongoose schemas (User, Post)
│   ├── routes/          # Express routers
│   ├── utils/           # asyncHandler, ErrorResponse, generateToken
│   ├── app.js           # Express app + middleware wiring
│   └── server.js        # Entry point — connects DB, starts server
│
└── frontend/
    └── src/
        ├── components/  # Reusable UI (Button, Input, PostCard, Navbar, ProtectedRoute, Spinner)
        ├── pages/       # Route-level views (Home, Login, Register, PostDetail, etc.)
        ├── layouts/      # MainLayout, AuthLayout
        ├── context/      # AuthContext (global auth state)
        ├── services/     # Axios instance + API call functions
        ├── routes/       # React Router config
        └── App.jsx
```

## Setup

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` and set:
- `MONGO_URI` — your MongoDB Atlas connection string (or local MongoDB)
- `JWT_SECRET` — any long random string

```bash
npm run dev   # starts on http://localhost:5000
```

### 2. Frontend

```bash
cd frontend
npm install
npm run dev   # starts on http://localhost:5173
```

The Vite dev server proxies `/api/*` requests to `http://localhost:5000`, so no CORS setup is needed locally. In production, set `VITE_API_URL` to your deployed backend's base URL (see `.env.example`).

## API Endpoints

### Auth (`/api/auth`)
| Method | Route | Access | Description |
|---|---|---|---|
| POST | `/register` | Public | Create a new account |
| POST | `/login` | Public | Log in, returns JWT |
| POST | `/logout` | Private | Clear auth cookie |
| GET | `/profile` | Private | Get current user |
| PUT | `/profile` | Private | Update name/bio/avatar |
| PUT | `/profile/password` | Private | Change password |

### Posts (`/api/posts`)
| Method | Route | Access | Description |
|---|---|---|---|
| GET | `/` | Public | List posts (pagination, search, author filter) |
| GET | `/:id` | Public | Get single post |
| POST | `/` | Private | Create a post |
| PUT | `/:id` | Private | Update own post |
| DELETE | `/:id` | Private | Delete own post |
| GET | `/me/all` | Private | List logged-in user's posts |

## Auth flow

JWT is issued on login/register and returned both as an **httpOnly cookie** and in the JSON response body. The frontend stores the token in `localStorage` and sends it as a `Bearer` header (with the cookie as a fallback) — this makes the API equally easy to test in Postman (header-based) and use from the browser (cookie-based).

## Testing with Postman

1. `POST /api/auth/register` with `{ name, email, password }` → copy the returned `token`
2. Add `Authorization: Bearer <token>` header to subsequent requests
3. `POST /api/posts` with `{ title, content, tags }` to create an entry
4. `GET /api/posts` to list, `GET /api/posts/:id` to view one

## Deployment notes

- Backend: deploy to Render/Railway, set environment variables from `.env.example`
- Frontend: deploy to Vercel/Netlify, set `VITE_API_URL` to the deployed backend URL
- Update `CLIENT_URL` in the backend `.env` to match the deployed frontend's origin (for CORS)
