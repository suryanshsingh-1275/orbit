# Orbit

A mini social feed inspired by the TaskPlanet Social page (3W Full Stack Internship, Task 1).

**Live:** _add link_ · **API:** _add link_

## Features
- Email and password signup and login (JWT, bcrypt)
- Post text, an image, or both
- Public feed with All, Most Liked and Most Commented tabs
- Likes and comments with usernames, updated instantly
- Paginated feed (cursor based for latest)

## Stack
React (Vite), Material UI, Node, Express, MongoDB (two collections: users, posts)

## Run locally
Copy `.env.example` to `.env` in both folders, then run in each:

    npm install
    npm run dev

## Deploy
1. MongoDB Atlas: create a free cluster and user, allow 0.0.0.0/0, copy the connection string.
2. Render (Web Service): root `backend`, build `npm install`, start `npm start`. Set MONGO_URI, JWT_SECRET, CLIENT_URL.
3. Vercel: root `frontend`, preset Vite. Set VITE_API_URL to the Render URL.
4. Set CLIENT_URL on Render to the Vercel URL.

## Screenshots
_To be added after deployment._