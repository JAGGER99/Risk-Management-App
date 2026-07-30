import { Router } from "express";
import { dashboardSnapshotRepository } from "../data/dashboardSnapshotRepository.js";

const router = Router();

router.get("/", (_req, res) => {
  res.json({ data: dashboardSnapshotRepository.list() });
});

router.get("/:snapshotId", (req, res) => {
  const snapshot = dashboardSnapshotRepository.getById(req.params.snapshotId);

  if (!snapshot) {
    res.status(404).json({ error: "Dashboard snapshot not found" });
    return;
  }

  res.json({ data: snapshot });
});

router.post("/", (req, res) => {
  if (!req.body?.assessment) {
    res.status(400).json({ error: "A dashboard assessment payload is required" });
    return;
  }

  const snapshot = dashboardSnapshotRepository.create(req.body);
  res.status(201).json({ data: snapshot });
});

router.delete("/:snapshotId", (req, res) => {
  const deletedSnapshot = dashboardSnapshotRepository.delete(req.params.snapshotId);

  if (!deletedSnapshot) {
    res.status(404).json({ error: "Dashboard snapshot not found" });
    return;
  }

  res.json({ data: deletedSnapshot });
});

export default router;
