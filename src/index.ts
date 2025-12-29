import express, { Request, Response } from "express";
import env from "./config/env";
import db from "./config/db";
import { applySecurityMiddleware } from "./config/security";
import { initializeDatabaseSchema } from "./db/schema";
import seniorsRoutes from "./routes/seniors";
import opportunitiesRoutes from "./routes/opportunities";
import resourcesRoutes from "./routes/resources";
import applicationsRoutes from "./routes/applications";
import authRoutes from "./routes/auth";
import adminRoutes from "./routes/admin";

const app = express();

applySecurityMiddleware(app);
app.use(express.json({ limit: "256kb" }));

app.get("/health", async (_req: Request, res: Response) => {
  try {
    await db.query("SELECT 1");
    res.status(200).json({
      status: "ok",
      database: "connected",
      uptime: Math.floor(process.uptime()),
    });
  } catch {
    res.status(503).json({
      status: "degraded",
      database: "disconnected",
    });
  }
});

app.use("/api/auth", authRoutes);
app.use("/api/seniors", seniorsRoutes);
app.use("/api/opportunities", opportunitiesRoutes);
app.use("/api/resources", resourcesRoutes);
app.use("/api/applications", applicationsRoutes);
app.use("/api/admin", adminRoutes);

app.use((req: Request, res: Response) => {
  res.status(404).json({
    status: 404,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

const startServer = async () => {
  try {
    await initializeDatabaseSchema();
    app.listen(env.port, () => {
      console.log(`PUB Connector API running on http://localhost:${env.port}`);
    });
  } catch (error) {
    console.error("Failed to start PUB Connector server:", error);
    process.exit(1);
  }
};

void startServer();

export default app;
