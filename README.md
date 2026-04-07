# Task Management Project

This repository contains a full-stack task management app:

- Backend: Django + Django REST Framework + JWT
- Frontend: React + Redux Toolkit + Material UI

## Project Structure

```text
Task_Management_Project/
|-- task_management_backend/
|-- task-manager-frontend/task-manager-frontend/
```

## Quick Start

### 1) Start Backend

```bash
cd task_management_backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

Backend runs at `http://localhost:8000`.

### 2) Start Frontend

```bash
cd task-manager-frontend/task-manager-frontend
npm install
npm start
```

Frontend runs at `http://localhost:3000` by default.

## API Docs

- Swagger UI: `http://localhost:8000/api/docs/`
- ReDoc: `http://localhost:8000/api/redoc/`

## Detailed Docs

- Backend README: `task_management_backend/README.md`
- Frontend README: `task-manager-frontend/task-manager-frontend/README.md`
