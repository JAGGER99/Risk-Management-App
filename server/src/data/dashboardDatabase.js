import { mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { DatabaseSync } from "node:sqlite";

const defaultDatabasePath = fileURLToPath(
  new URL("./risk-history.sqlite", import.meta.url),
);

const resolvedDatabasePath = process.env.DATABASE_PATH
  ? path.resolve(process.env.DATABASE_PATH)
  : defaultDatabasePath;

mkdirSync(path.dirname(resolvedDatabasePath), { recursive: true });

export const dashboardDatabase = new DatabaseSync(resolvedDatabasePath);

dashboardDatabase.exec(`
  CREATE TABLE IF NOT EXISTS dashboard_snapshots (
    snapshot_id TEXT PRIMARY KEY,
    project_reference TEXT NOT NULL,
    snapshot_date TEXT NOT NULL,
    saved_at TEXT NOT NULL,
    assessment_json TEXT NOT NULL
  );

  CREATE INDEX IF NOT EXISTS dashboard_snapshots_project_date_idx
  ON dashboard_snapshots (project_reference, snapshot_date, saved_at);
`);
