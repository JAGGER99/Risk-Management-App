import { Router } from "express";
import { assessmentRepository } from "../data/assessmentRepository.js";
import { calculateRiskSummary } from "../services/riskScoring.js";

const router = Router();

router.get("/:assessmentId", (req, res) => {
  const assessment = assessmentRepository.getById(req.params.assessmentId);

  if (!assessment) {
    res.status(404).json({ error: "Assessment not found" });
    return;
  }

  res.json({ data: assessment });
});

router.post("/", (req, res) => {
  const assessmentInput = req.body;
  const riskSummary = calculateRiskSummary(assessmentInput.responses || []);
  const assessment = assessmentRepository.create({
    ...assessmentInput,
    riskSummary
  });

  res.status(201).json({ data: assessment });
});

export default router;
