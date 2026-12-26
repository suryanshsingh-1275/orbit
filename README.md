# Orbit

A mini social feed inspired by the TaskPlanet Social page, built for the 3W Full Stack Internship (Task 1).

- **Live app:** https://orbit-six-neon.vercel.app
- **API:** https://orbit-mecc.onrender.com

The free backend sleeps when idle, so the first request may take about a minute.

## Features
- Signup and login with email and password (bcrypt, JWT)
- Post text, an image, or both
- Public feed with All, Most Liked and Most Commented tabs
- Likes and comments with usernames, updated instantly
- Pagination with Load more
- Share posts and double-click an image to like
- Light and dark mode
- Responsive layout with loading skeletons

## Tech stack
| Layer | Tools |
|---|---|
| Frontend | React, Vite, Material UI |
| Backend | Node.js, Express |
| Database | MongoDB Atlas (`users` and `posts`) |
| Hosting | Vercel, Render |

## Structure
```
orbit/
├── backend/    # config, models, middleware, routes
└── frontend/   # React app
```

## API
| Method | Route | Login needed |
|---|---|---|
| POST | /api/auth/signup | No |
| POST | /api/auth/login | No |
| GET | /api/posts?sort=&cursor= | No |
| POST | /api/posts | Yes |
| POST | /api/posts/:id/like | Yes |
| POST | /api/posts/:id/comments | Yes |

## Run locally
Copy `.env.example` to `.env` in both folders, then run in each:

```bash
npm install
npm run dev
```

| Variable | Folder |
|---|---|
| MONGO_URI, JWT_SECRET, CLIENT_URL, PORT | backend |
| VITE_API_URL | frontend |

## Author
Suryansh Singh ([GitHub](https://github.com/suryanshsingh-1275))