# Architecture Notes

## Recommended Shape

- `client`: React app for questionnaire workflows, risk dashboards, and project browsing
- `server`: Node API that handles validation, scoring, audit logging, and database access
- `database`: company-hosted relational database accessed only by the server

## Why This Shape

- Team members can access the same project records through a shared backend.
- The browser client never needs direct database credentials.
- Authentication, authorization, and audit logging stay centralized in the API layer.

## Suggested Early Tables

- `users`
- `teams`
- `projects`
- `questionnaires`
- `questions`
- `assessments`
- `responses`
- `risk_scores`
- `audit_logs`

## API Areas

- `GET /api/health`
- `GET /api/projects`
- `POST /api/projects`
- `GET /api/questionnaires/default`
- `POST /api/assessments`
- `GET /api/assessments/:assessmentId`

## Database Integration Path

Start with the repository pattern already used in the backend:

1. Keep route handlers and services stable.
2. Replace the in-memory repository with a SQL-backed repository.
3. Add migrations and a real schema once the company database choice is finalized.
