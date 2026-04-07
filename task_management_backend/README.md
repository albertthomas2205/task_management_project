# Task Management Backend

Simple Django REST API for authentication, users, and tasks.

## Stack

- Django 4.2
- Django REST Framework
- SimpleJWT
- drf-yasg (Swagger)

## Run Locally

```bash
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

Server: `http://localhost:8000`

## API Base

`http://localhost:8000/api/`

## API Documentation

- Swagger UI: `http://localhost:8000/api/docs/`
- ReDoc: `http://localhost:8000/api/redoc/`

## Main Endpoints

### Auth

- `POST /api/auth/register/`
- `POST /api/token/`
- `POST /api/token/refresh/`

### Users

- `GET /api/users/me/`
- `PATCH /api/users/update_profile/`
- `POST /api/users/change_password/`

### Tasks

- `GET /api/tasks/`
- `POST /api/tasks/`
- `GET /api/tasks/{id}/`
- `PATCH /api/tasks/{id}/`
- `DELETE /api/tasks/{id}/`
- `GET /api/tasks/summary/`
- `PATCH /api/tasks/{id}/mark_completed/`
- `PATCH /api/tasks/{id}/mark_pending/`

## Notes

- There is no `/api/health/` endpoint.
- CORS should allow your frontend origin (for example `http://localhost:3000`).
