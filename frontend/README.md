# Daily Thoughts - Frontend (Vite + React)

## Run it
1. Start your backend (default expected at http://localhost:5000) and MySQL.
2. In this folder:
   npm install
   npm run dev
3. Open http://localhost:5173

If your backend uses another port, change BACKEND in vite.config.js.

## Pages
/               Landing page (about, user site, features, admin panel)
/register       Sign up (name, email, contact, password, optional profile picture)
/login          User login
/profile        After login: thoughts, tasks, edit profile
/admin/login    Admin login
/admin          Admin dashboard (total users, searchable user list)

## Where to change things to match your backend
src/api/endpoints.js      every URL and request body
src/config/constants.js   moods, task statuses, profile picture field name
vite.config.js             backend port (proxy)

## API the frontend calls (base: /api)
POST   /auth/register            JSON or multipart { name, email, contact, password, profilePicture? }
POST   /auth/login               { email, password }            -> { token }
GET    /user/profile             -> { data: user }
PUT    /user/profile             JSON or multipart { name, contact, profilePicture? }
GET    /user/thoughts            -> { data: [ { id, title, content, mood, is_pinned, created_at } ] }
POST   /user/thoughts            { title, content, mood }
PATCH  /user/thoughts/:id/pin    { is_pinned: true|false }
DELETE /user/thoughts/:id
GET    /user/tasks               -> { data: [ { id, title, description, status, due_date } ] }
POST   /user/tasks               { title, description?, due_date? }
PATCH  /user/tasks/:id/status    { status }
DELETE /user/tasks/:id
POST   /admin/login              { email, password }            -> { data: { admin, token } }
GET    /admin/dashboard          -> { data: { totalUsers } }
GET    /admin/users              -> { data: { users: [ ... ] } }

All /user and /admin routes (except login) need the header: Authorization: Bearer <token>
