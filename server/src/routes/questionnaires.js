import { Router } from "express";
import { defaultQuestionnaire } from "../data/defaultQuestionnaire.js";

const router = Router();

router.get("/default", (_req, res) => {
  res.json({ data: defaultQuestionnaire });
});

export default router;
