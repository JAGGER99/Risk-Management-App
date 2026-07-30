const assessments = [];

export const assessmentRepository = {
  getById(assessmentId) {
    return assessments.find((assessment) => assessment.id === assessmentId);
  },

  create(input) {
    const assessment = {
      id: `assessment-${String(assessments.length + 1).padStart(3, "0")}`,
      projectId: input.projectId || null,
      questionnaireId: input.questionnaireId || "default-risk-assessment",
      submittedBy: input.submittedBy || "anonymous",
      submittedAt: new Date().toISOString(),
      responses: input.responses || [],
      riskSummary: input.riskSummary
    };

    assessments.push(assessment);

    return assessment;
  }
};
