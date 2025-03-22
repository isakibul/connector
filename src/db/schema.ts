import db from "../config/db";

const tableStatements: string[] = [
  `CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(120) NOT NULL UNIQUE,
    passwordHash VARCHAR(255) NOT NULL,
    role ENUM('STUDENT', 'ADMIN') DEFAULT 'STUDENT',
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  );`,
  `CREATE TABLE IF NOT EXISTS seniors (
    id INT AUTO_INCREMENT PRIMARY KEY,
    fullName VARCHAR(100) NOT NULL,
    avatar VARCHAR(500) NOT NULL,
    address VARCHAR(150) NOT NULL,
    position VARCHAR(100) NOT NULL,
    industry VARCHAR(80) NOT NULL,
    batch VARCHAR(40) DEFAULT NULL,
    skills VARCHAR(255) DEFAULT NULL,
    mobileNumber VARCHAR(25) NOT NULL,
    email VARCHAR(120) NOT NULL,
    linkedin VARCHAR(300) NOT NULL,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  );`,
  `CREATE TABLE IF NOT EXISTS opportunities (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(120) NOT NULL,
    companyName VARCHAR(120) NOT NULL,
    location VARCHAR(120) NOT NULL,
    jobType VARCHAR(50) DEFAULT 'Full-time',
    experience VARCHAR(100) NOT NULL,
    deadline VARCHAR(60) NOT NULL,
    link VARCHAR(500) NOT NULL,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  );`,
  `CREATE TABLE IF NOT EXISTS resources (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    icon VARCHAR(500) NOT NULL,
    details TEXT NOT NULL,
    connection VARCHAR(255) NOT NULL,
    certificateType VARCHAR(80) NOT NULL,
    link VARCHAR(500) NOT NULL,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  );`,
  `CREATE TABLE IF NOT EXISTS applications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    firstName VARCHAR(60) NOT NULL,
    lastName VARCHAR(60) NOT NULL,
    email VARCHAR(120) NOT NULL,
    mobileNumber VARCHAR(25) NOT NULL,
    city VARCHAR(80) NOT NULL,
    involvement VARCHAR(255) NOT NULL,
    specialties TEXT NOT NULL,
    referral TEXT NOT NULL,
    status ENUM('PENDING', 'APPROVED', 'REJECTED') DEFAULT 'PENDING',
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  );`,
];

export const initializeDatabaseSchema = async (): Promise<void> => {
  for (const sql of tableStatements) {
    await db.query(sql);
  }
  console.log("MySQL schema initialized successfully.");
};
