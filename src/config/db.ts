import mysql from "mysql2/promise";
import env from "./env";

const db = mysql.createPool({
  host: env.dbHost,
  port: env.dbPort,
  user: env.dbUser,
  password: env.dbPassword,
  database: env.dbName,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  multipleStatements: false,
  allowPublicKeyRetrieval: env.nodeEnv !== "production",
} as mysql.PoolOptions);

export default db;
