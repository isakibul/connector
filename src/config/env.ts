import "dotenv/config";

export interface EnvConfig {
  port: number;
  nodeEnv: string;
  corsOrigin: string;
  dbHost: string;
  dbPort: number;
  dbUser: string;
  dbPassword: string;
  dbName: string;
  jwtSecret: string;
  jwtExpiresIn: string;
  adminEmail: string;
  adminPassword: string;
}

const env: EnvConfig = {
  port: Number(process.env.PORT) || 4000,
  nodeEnv: process.env.NODE_ENV || "development",
  corsOrigin: process.env.CORS_ORIGIN || "http://localhost:3000",
  dbHost: process.env.DB_HOST || "127.0.0.1",
  dbPort: Number(process.env.DB_PORT) || 3307,
  dbUser: process.env.DB_USER || "root",
  dbPassword: process.env.DB_PASSWORD || "connectpub_root",
  dbName: process.env.DB_NAME || "connectpub",
  jwtSecret: process.env.JWT_SECRET || "connectpub-dev-jwt-secret-change-me",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "7d",
  adminEmail: process.env.ADMIN_EMAIL || "admin@connectpub.edu",
  adminPassword: process.env.ADMIN_PASSWORD || "Admin@12345",
};

export default env;
