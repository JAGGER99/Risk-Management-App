# Risk Management App

Starter workspace for an internal risk management platform with:

- a React frontend for questionnaires and dashboards
- a Node/Express backend for project, assessment, and reporting APIs
- a clean path to swap the in-memory repository for a company-hosted database

## Workspace

```text
.
|-- client
|-- server
`-- docs
```

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy environment files:

   ```bash
   copy server\\.env.example server\\.env
   copy client\\.env.example client\\.env
   ```

3. Start the app:

   ```bash
   npm run dev
   ```

Frontend runs on `http://localhost:5173`.
Backend runs on `http://localhost:4000`.

## Next Steps

- Replace the in-memory repository in `server/src/data` with a real database adapter.
- Add company authentication and role-based authorization.
- Persist questionnaire definitions and scoring rules in the database.
- Add charts and richer reporting to the dashboard.
