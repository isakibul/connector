import { Express, NextFunction, Request, Response } from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import env from "./env";

const sanitizeStrings = (value: unknown): unknown => {
  if (typeof value === "string") {
    return value.replace(/[<>]/g, "").trim();
  }
  if (Array.isArray(value)) {
    return value.map(sanitizeStrings);
  }
  if (value !== null && typeof value === "object") {
    const clean: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      if (k === "__proto__" || k === "constructor" || k === "prototype") continue;
      clean[k] = sanitizeStrings(v);
    }
    return clean;
  }
  return value;
};

export const applySecurityMiddleware = (app: Express): void => {
  app.disable("x-powered-by");
  app.use(
    cors({
      origin: env.corsOrigin === "*" ? true : env.corsOrigin.split(","),
      credentials: true,
    })
  );
  app.use(helmet());

  app.use((req: Request, _res: Response, next: NextFunction) => {
    if (req.body && typeof req.body === "object") {
      req.body = sanitizeStrings(req.body);
    }
    next();
  });

  const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 300,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
      status: 429,
      message: "Too many requests from this IP, please try again later.",
    },
  });

  app.use(limiter);
};
