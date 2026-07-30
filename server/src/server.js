import cors from "cors";
import express from "express";
import assessmentRouter from "./routes/assessments.js";
import healthRouter from "./routes/health.js";
import historyRouter from "./routes/history.js";
import projectRouter from "./routes/projects.js";
import questionnaireRouter from "./routes/questionnaires.js";

export function createApp() {
  const app = express();

  app.use(
    cors({
      origin: process.env.CLIENT_ORIGIN || "http://localhost:5173"
    }),
  );
  app.use(express.json());

  app.get("/", (_req, res) => {
    res.json({
      name: "Risk Management API",
      status: "ok",
      version: "0.1.0"
    });
  });

  app.use("/api/health", healthRouter);
  app.use("/api/history", historyRouter);
  app.use("/api/projects", projectRouter);
  app.use("/api/questionnaires", questionnaireRouter);
  app.use("/api/assessments", assessmentRouter);

  return app;
}
