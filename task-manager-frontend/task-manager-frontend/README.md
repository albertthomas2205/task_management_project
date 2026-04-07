# Task Management Frontend

React frontend for the Task Management project.

## Stack

- React 18
- Redux Toolkit
- Material UI
- Axios

## Run Locally

```bash
npm install
npm start
```

Default app URL: `http://localhost:3000`

## Environment

Create `.env`:

```env
REACT_APP_API_URL=http://localhost:8000
```

## Backend Endpoints Used

- `POST /api/auth/register/`
- `POST /api/token/`
- `POST /api/token/refresh/`
- `GET /api/users/me/`
- `PATCH /api/users/update_profile/`
- `POST /api/users/change_password/`
- `GET /api/tasks/`
- `POST /api/tasks/`
- `GET /api/tasks/{id}/`
- `PATCH /api/tasks/{id}/`
- `DELETE /api/tasks/{id}/`
- `GET /api/tasks/summary/`
- `PATCH /api/tasks/{id}/mark_completed/`
- `PATCH /api/tasks/{id}/mark_pending/`

## Build

```bash
npm run build
```

Output is generated in `build/`.
