export const matrixColorCycle = ["empty", "green", "yellow", "red"];

export const consequenceLabels = [
  "Negligible",
  "Minor",
  "Moderate",
  "Serious",
  "Critical"
];

export const likelihoodPercentages = [
  "Near Certain (~90%)",
  "Highly Likely (~70%)",
  "Likely (~50%)",
  "Low Likelihood (~30%)",
  "Not Likely (~10%)"
];

export function createEmptyMatrix() {
  return Array.from({ length: 5 }, () => Array(5).fill("empty"));
}

export function createMitigationStep(index) {
  return {
    id: `step-${index}-${Date.now()}`,
    description: "",
    method: "",
    event: "",
    pr: "",
    cr: "",
    complete: false
  };
}

export function createInitialAssessment() {
  return {
    projectReference: "",
    date: "2026-07-29",
    riskNumber: "",
    riskName: "",
    riskType: "",
    description: "",
    impact: "",
    currentStatus: "",
    mitigationSteps: Array.from({ length: 5 }, (_, index) =>
      createMitigationStep(index),
    ),
    riskMatrixColors: createEmptyMatrix()
  };
}

export function cloneAssessment(assessment) {
  return {
    ...assessment,
    mitigationSteps: assessment.mitigationSteps.map((step) => ({ ...step })),
    riskMatrixColors: assessment.riskMatrixColors.map((row) => [...row])
  };
}

export function normalizeProjectReference(projectReference) {
  const trimmedReference = String(projectReference || "").trim();

  return trimmedReference || "Untitled Project";
}

export function createAssessmentSnapshot(assessment) {
  const assessmentCopy = cloneAssessment(assessment);
  const normalizedProjectReference = normalizeProjectReference(
    assessmentCopy.projectReference,
  );

  assessmentCopy.projectReference = normalizedProjectReference;

  return {
    snapshotId: `snapshot-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    projectReference: normalizedProjectReference,
    snapshotDate: assessmentCopy.date,
    savedAt: new Date().toISOString(),
    assessment: assessmentCopy
  };
}
