# Task Management Backend

Backend API for the Task Management project, built with Django REST Framework and JWT authentication.

## Tech Stack

- Python 3.9+
- Django 4.2
- Django REST Framework
- SimpleJWT
- django-filter
- drf-yasg (Swagger)

## Project Structure

```text
task_management_backend/
|-- task_management_backend/
|   |-- settings.py
|   |-- urls.py
|-- tasks/
|   |-- models.py
|   |-- serializers.py
|   |-- views.py
|   |-- urls.py
|-- users/
|   |-- models.py
|   |-- serializers.py
|   |-- views.py
|   |-- urls.py
|-- manage.py
|-- requirements.txt
```

## Setup

```bash
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

Backend URL: `http://localhost:8000`

## API Base URL

`http://localhost:8000/api/`

## API Docs

- Swagger UI: `http://localhost:8000/api/docs/`
- ReDoc: `http://localhost:8000/api/redoc/`

## Authentication

Use JWT access token in headers:

```http
Authorization: Bearer <access_token>
```

## Data Models

### Task

- `id` (read only)
- `title` (required, max 255 chars)
- `description` (optional)
- `status` (`pending` or `completed`)
- `priority` (`low`, `medium`, `high`)
- `due_date` (optional datetime)
- `created_at` (read only)
- `updated_at` (read only)
- `user_id` (read only)
- `user_email` (read only)

### User Profile

- `bio` (optional)
- `avatar` (optional image)
- `created_at` (read only)
- `updated_at` (read only)

## API Endpoints With Payload

### 1) Register

`POST /api/auth/register/`

Request payload:

```json
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "StrongPass123!",
  "password2": "StrongPass123!",
  "first_name": "John",
  "last_name": "Doe"
}
```

Success response (`201`):

```json
{
  "message": "User registered successfully",
  "user": {
    "id": 1,
    "username": "john_doe",
    "email": "john@example.com",
    "first_name": "John",
    "last_name": "Doe",
    "profile": {
      "bio": null,
      "avatar": null,
      "created_at": "2026-04-07T06:30:00Z",
      "updated_at": "2026-04-07T06:30:00Z"
    }
  }
}
```

### 2) Login (Get JWT)

`POST /api/token/`

Request payload:

```json
{
  "username": "john_doe",
  "password": "StrongPass123!"
}
```

Success response (`200`):

```json
{
  "access": "<jwt_access_token>",
  "refresh": "<jwt_refresh_token>"
}
```

### 3) Refresh Token

`POST /api/token/refresh/`

Request payload:

```json
{
  "refresh": "<jwt_refresh_token>"
}
```

Success response (`200`):

```json
{
  "access": "<new_jwt_access_token>"
}
```

### 4) Get Current User

`GET /api/users/me/`

Headers:

```http
Authorization: Bearer <access_token>
```

Success response (`200`):

```json
{
  "id": 1,
  "username": "john_doe",
  "email": "john@example.com",
  "first_name": "John",
  "last_name": "Doe",
  "profile": {
    "bio": null,
    "avatar": null,
    "created_at": "2026-04-07T06:30:00Z",
    "updated_at": "2026-04-07T06:30:00Z"
  }
}
```

### 5) Update Profile

`PATCH /api/users/update_profile/`

Headers:

```http
Authorization: Bearer <access_token>
Content-Type: application/json
```

Request payload (all fields optional):

```json
{
  "first_name": "John",
  "last_name": "Thomas",
  "email": "john_new@example.com",
  "bio": "I manage product tasks."
}
```

Success response (`200`):

```json
{
  "message": "Profile updated successfully",
  "user": {
    "id": 1,
    "username": "john_doe",
    "email": "john_new@example.com",
    "first_name": "John",
    "last_name": "Thomas",
    "profile": {
      "bio": "I manage product tasks.",
      "avatar": null,
      "created_at": "2026-04-07T06:30:00Z",
      "updated_at": "2026-04-07T07:10:00Z"
    }
  }
}
```

### 6) Change Password

`POST /api/users/change_password/`

Headers:

```http
Authorization: Bearer <access_token>
Content-Type: application/json
```

Request payload:

```json
{
  "old_password": "StrongPass123!",
  "new_password": "NewStrongPass456!",
  "new_password2": "NewStrongPass456!"
}
```

Success response (`200`):

```json
{
  "message": "Password changed successfully"
}
```

### 7) List Tasks

`GET /api/tasks/`

Headers:

```http
Authorization: Bearer <access_token>
```

Query params (optional):

- `status=pending|completed`
- `priority=low|medium|high`
- `search=<text>`
- `ordering=created_at|-created_at|updated_at|due_date|priority`
- `page=<number>`

Success response (`200`, paginated):

```json
{
  "count": 2,
  "next": null,
  "previous": null,
  "results": [
    {
      "id": 11,
      "title": "Finish API docs",
      "description": "Write endpoint payloads",
      "status": "pending",
      "created_at": "2026-04-07T08:00:00Z",
      "updated_at": "2026-04-07T08:00:00Z",
      "due_date": "2026-04-10T12:00:00Z",
      "priority": "high",
      "user_id": 1,
      "user_email": "john@example.com"
    }
  ]
}
```

### 8) Create Task

`POST /api/tasks/`

Headers:

```http
Authorization: Bearer <access_token>
Content-Type: application/json
```

Request payload:

```json
{
  "title": "Prepare sprint plan",
  "description": "Finalize sprint backlog and owners",
  "status": "pending",
  "priority": "high",
  "due_date": "2026-04-12T18:30:00Z"
}
```

Success response (`201`):

```json
{
  "id": 12,
  "title": "Prepare sprint plan",
  "description": "Finalize sprint backlog and owners",
  "status": "pending",
  "created_at": "2026-04-07T08:20:00Z",
  "updated_at": "2026-04-07T08:20:00Z",
  "due_date": "2026-04-12T18:30:00Z",
  "priority": "high",
  "user_id": 1,
  "user_email": "john@example.com"
}
```

### 9) Get Task By ID

`GET /api/tasks/{id}/`

Headers:

```http
Authorization: Bearer <access_token>
```

Success response (`200`): same shape as task object above.

### 10) Update Task (Partial)

`PATCH /api/tasks/{id}/`

Headers:

```http
Authorization: Bearer <access_token>
Content-Type: application/json
```

Request payload (any editable fields):

```json
{
  "title": "Prepare sprint plan v2",
  "status": "completed",
  "priority": "medium"
}
```

Success response (`200`): updated task object.

### 11) Delete Task

`DELETE /api/tasks/{id}/`

Headers:

```http
Authorization: Bearer <access_token>
```

Success response: `204 No Content`

### 12) Task Summary

`GET /api/tasks/summary/`

Headers:

```http
Authorization: Bearer <access_token>
```

Success response (`200`):

```json
{
  "total": 10,
  "pending": 6,
  "completed": 4
}
```

### 13) Mark Task Completed

`PATCH /api/tasks/{id}/mark_completed/`

Headers:

```http
Authorization: Bearer <access_token>
```

Request payload: none

Success response (`200`): updated task object (`status` becomes `completed`).

### 14) Mark Task Pending

`PATCH /api/tasks/{id}/mark_pending/`

Headers:

```http
Authorization: Bearer <access_token>
```

Request payload: none

Success response (`200`): updated task object (`status` becomes `pending`).

## Common Error Responses

`400 Bad Request` (validation):

```json
{
  "title": [
    "Title cannot be empty."
  ]
}
```

`401 Unauthorized`:

```json
{
  "detail": "Authentication credentials were not provided."
}
```

`404 Not Found`:

```json
{
  "detail": "Not found."
}
```

## Notes

- This backend does not expose `/api/health/`.
- Use Swagger for always up-to-date endpoint testing.
