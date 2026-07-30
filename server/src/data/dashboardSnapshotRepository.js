import crypto from "node:crypto";
import { dashboardDatabase } from "./dashboardDatabase.js";

function normalizeProjectReference(projectReference) {
  const trimmedReference = String(projectReference || "").trim();
  return trimmedReference || "Untitled Project";
}

function cloneAssessment(assessment) {
  return JSON.parse(JSON.stringify(assessment || {}));
}

function normalizeAssessment(assessment, projectReference, snapshotDate) {
  const normalizedAssessment = cloneAssessment(assessment);

  normalizedAssessment.projectReference = projectReference;
  normalizedAssessment.date = snapshotDate;
  normalizedAssessment.mitigationSteps = Array.isArray(
    normalizedAssessment.mitigationSteps,
  )
    ? normalizedAssessment.mitigationSteps.map((step) => ({ ...step }))
    : [];
  normalizedAssessment.riskMatrixColors = Array.isArray(
    normalizedAssessment.riskMatrixColors,
  )
    ? normalizedAssessment.riskMatrixColors.map((row) =>
        Array.isArray(row) ? [...row] : [],
      )
    : [];

  return normalizedAssessment;
}

function toSnapshot(row) {
  return {
    snapshotId: row.snapshot_id,
    projectReference: row.project_reference,
    snapshotDate: row.snapshot_date,
    savedAt: row.saved_at,
    assessment: JSON.parse(row.assessment_json)
  };
}

const listSnapshotsStatement = dashboardDatabase.prepare(`
  SELECT snapshot_id, project_reference, snapshot_date, saved_at, assessment_json
  FROM dashboard_snapshots
  ORDER BY snapshot_date DESC, saved_at DESC
`);

const getSnapshotByIdStatement = dashboardDatabase.prepare(`
  SELECT snapshot_id, project_reference, snapshot_date, saved_at, assessment_json
  FROM dashboard_snapshots
  WHERE snapshot_id = ?
`);

const deleteSnapshotStatement = dashboardDatabase.prepare(`
  DELETE FROM dashboard_snapshots
  WHERE snapshot_id = ?
`);

const insertSnapshotStatement = dashboardDatabase.prepare(`
  INSERT INTO dashboard_snapshots (
    snapshot_id,
    project_reference,
    snapshot_date,
    saved_at,
    assessment_json
  ) VALUES (?, ?, ?, ?, ?)
`);

export const dashboardSnapshotRepository = {
  list() {
    return listSnapshotsStatement.all().map(toSnapshot);
  },

  getById(snapshotId) {
    const row = getSnapshotByIdStatement.get(snapshotId);
    return row ? toSnapshot(row) : null;
  },

  delete(snapshotId) {
    const snapshot = this.getById(snapshotId);

    if (!snapshot) {
      return null;
    }

    deleteSnapshotStatement.run(snapshotId);
    return snapshot;
  },

  create(input) {
    const projectReference = normalizeProjectReference(
      input.projectReference ?? input.assessment?.projectReference,
    );
    const snapshotDate =
      input.snapshotDate ??
      input.assessment?.date ??
      new Date().toISOString().slice(0, 10);
    const savedAt = new Date().toISOString();
    const snapshotId = input.snapshotId || `snapshot-${crypto.randomUUID()}`;
    const assessment = normalizeAssessment(
      input.assessment,
      projectReference,
      snapshotDate,
    );

    insertSnapshotStatement.run(
      snapshotId,
      projectReference,
      snapshotDate,
      savedAt,
      JSON.stringify(assessment),
    );

    return {
      snapshotId,
      projectReference,
      snapshotDate,
      savedAt,
      assessment
    };
  }
};
