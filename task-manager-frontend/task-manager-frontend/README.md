# Task Management Frontend

React application for the Task Management project.

## Tech Stack

- React 18
- Redux Toolkit
- React Router v6
- Material UI
- Axios

## Project Structure

```text
src/
|-- components/
|   |-- layout/
|   |-- tasks/
|-- pages/
|   |-- LoginPage.jsx
|   |-- RegisterPage.jsx
|   |-- DashboardPage.jsx
|   |-- TasksPage.jsx
|   |-- ProfilePage.jsx
|-- services/
|   |-- api.js
|-- store/
|   |-- index.js
|   |-- slices/
|       |-- authSlice.js
|       |-- tasksSlice.js
|       |-- themeSlice.js
|-- theme/
|-- App.jsx
```

## Setup

```bash
npm install
npm start
```

App URL: `http://localhost:3000`

## Environment

Create `.env` file:

```env
REACT_APP_API_URL=http://localhost:8000
```

## Available Scripts

- `npm start` - run development server
- `npm run build` - create production build
- `npm test` - run tests

## App Routes

- `/login` - login page
- `/register` - registration page
- `/dashboard` - dashboard (protected)
- `/tasks` - tasks list and management (protected)
- `/profile` - user profile and password change (protected)

If user is not authenticated, protected routes redirect to `/login`.

## State Management (Redux)

### authSlice

- Login, register, fetch current user
- Update profile
- Change password
- Store auth status and messages

### tasksSlice

- Fetch tasks with filters
- Create, update, delete tasks
- Mark completed or pending
- Fetch task summary counters

### themeSlice

- Theme mode switching
- Persist theme in local storage

## API Integration

All API calls are centralized in `src/services/api.js`.

### Auth endpoints used

- `POST /api/auth/register/`
- `POST /api/token/`
- `POST /api/token/refresh/`

### User endpoints used

- `GET /api/users/me/`
- `PATCH /api/users/update_profile/`
- `POST /api/users/change_password/`

### Task endpoints used

- `GET /api/tasks/`
- `POST /api/tasks/`
- `GET /api/tasks/{id}/`
- `PATCH /api/tasks/{id}/`
- `DELETE /api/tasks/{id}/`
- `GET /api/tasks/summary/`
- `PATCH /api/tasks/{id}/mark_completed/`
- `PATCH /api/tasks/{id}/mark_pending/`

## Token Handling

- Access and refresh tokens are stored in local storage.
- Access token is attached to requests automatically.
- On `401`, the app attempts token refresh using refresh token.
- If refresh fails, user is redirected to login.

## Build

```bash
npm run build
```

Build output directory: `build/`

## Troubleshooting

- If port `3000` is busy:
  - Use another port on PowerShell:
    - `$env:PORT=3001; npm start`
- If requests fail with CORS:
  - Verify backend `CORS_ALLOWED_ORIGINS` includes `http://localhost:3000`.
- If login succeeds but pages fail to load:
  - Verify backend is running at `REACT_APP_API_URL`.
