# Public Blog Project

Beginner-friendly full-stack blog platform with Vite + React frontend and PHP + MySQL backend.

## Folder Structure

- `frontend/`
  - `src/components` (`Navbar.jsx`, `BlogCard.jsx`, `Loader.jsx`, `ProtectedRoute.jsx`)
  - `src/pages` (`Home.jsx`, `Login.jsx`, `Signup.jsx`, `Dashboard.jsx`, `BlogDetail.jsx`)
  - `src/context/AuthContext.jsx`
  - `src/services/authService.js`
  - `src/services/postService.js`
  - `src/hooks/useAuth.js`
  - `src/utils/formatDate.js`
  - `src/App.jsx`, `src/main.jsx`, `src/routes.jsx`
- `backend/`
  - `config/db.php`
  - `api/signup.php`, `api/login.php`, `api/logout.php`, `api/posts.php`, `api/post.php`, `api/create-post.php`, `api/update-post.php`, `api/me.php`
  - `middleware/auth.php`
  - `models/User.php`, `models/Post.php`
  - `helpers/response.php`, `helpers/upload.php`
  - `uploads/`
  - `migration_add_post_image.sql`
  - `index.php`, `.htaccess`

## Authentication

- Signup, login, logout
- Secure password handling with `password_hash` and `password_verify`
- Session-based authentication using PHP sessions
- Protected React dashboard route
- User session state persisted in `localStorage` and synced with backend via `/api/me.php`
- Create post with optional image upload
- Author-only post editing with optional image replacement

## API Endpoints

- `POST /backend/api/signup.php`
- `POST /backend/api/login.php`
- `POST /backend/api/logout.php`
- `GET /backend/api/me.php`
- `GET /backend/api/posts.php`
- `GET /backend/api/post.php?id=1`
- `POST /backend/api/create-post.php`
- `POST /backend/api/update-post.php`

## Setup

1. Create/import your initial `users` and `posts` tables.
2. Run this migration for image support:
   - `backend/migration_add_post_image.sql`
3. Ensure Apache and MySQL are running in XAMPP.
4. Keep project at `htdocs/public-blogs`.
5. Start frontend:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`.

## Optional DB Environment Variables

- `DB_HOST` (default `127.0.0.1`)
- `DB_PORT` (default `3306`)
- `DB_NAME` (default `public_blogs`)
- `DB_USER` (default `root`)
- `DB_PASS` (default empty)
