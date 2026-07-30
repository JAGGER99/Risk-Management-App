import { Router } from "express";
import { projectRepository } from "../data/projectRepository.js";

const router = Router();

router.get("/", (_req, res) => {
  res.json({ data: projectRepository.list() });
});

router.post("/", (req, res) => {
  const project = projectRepository.create(req.body);
  res.status(201).json({ data: project });
});

export default router;
