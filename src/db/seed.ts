import bcrypt from "bcryptjs";
import { RowDataPacket } from "mysql2";
import db from "../config/db";
import env from "../config/env";
import { initializeDatabaseSchema } from "./schema";

interface CountRow extends RowDataPacket {
  total: number;
}

const seedSeniors = [
  [
    "Tanvir Ahmed",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    "Dhaka, Bangladesh",
    "Senior Software Engineer",
    "Software Engineering",
    "CSE Batch 12",
    "TypeScript, Next.js, Node.js, System Design",
    "8801711223344",
    "tanvir.ahmed@connectpub.edu",
    "https://www.linkedin.com",
  ],
  [
    "Nusrat Jahan",
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
    "Bogura, Bangladesh",
    "Lead UX Designer",
    "UI/UX Design",
    "CSE Batch 11",
    "Figma, Design Systems, User Research",
    "8801711223355",
    "nusrat.jahan@connectpub.edu",
    "https://www.linkedin.com",
  ],
  [
    "Mahmudul Hasan",
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
    "Dhaka, Bangladesh",
    "Data Scientist",
    "Data & AI",
    "CSE Batch 10",
    "Python, PyTorch, SQL, Analytics",
    "8801711223366",
    "mahmudul.hasan@connectpub.edu",
    "https://www.linkedin.com",
  ],
  [
    "Farhana Yasmin",
    "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=80",
    "Chattogram, Bangladesh",
    "Cybersecurity Analyst",
    "Cybersecurity",
    "CSE Batch 13",
    "AppSec, Cloud Security, Penetration Testing",
    "8801711223377",
    "farhana.yasmin@connectpub.edu",
    "https://www.linkedin.com",
  ],
  [
    "Rakibul Islam",
    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80",
    "Remote / Berlin",
    "DevOps & Cloud Architect",
    "Cloud & DevOps",
    "CSE Batch 09",
    "Docker, Kubernetes, AWS, Terraform",
    "8801711223388",
    "rakibul.islam@connectpub.edu",
    "https://www.linkedin.com",
  ],
  [
    "Sadia Afrin",
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
    "Dhaka, Bangladesh",
    "Product Manager",
    "Product Management",
    "BBA Batch 14",
    "Roadmaps, Growth Strategy, Agile",
    "8801711223399",
    "sadia.afrin@connectpub.edu",
    "https://www.linkedin.com",
  ],
];

const seedOpportunities = [
  [
    "Junior Full-Stack Engineer",
    "Lancepilot Ltd",
    "Dhaka (Niketan) · Hybrid",
    "Full-time",
    "0–1 year (Freshers welcome)",
    "15 December",
    "https://jobs.bdjobs.com",
  ],
  [
    "Software Engineer Intern (Next.js & Node)",
    "Jence Technologies",
    "Dhaka · Remote",
    "Internship",
    "Final year students",
    "20 December",
    "https://jobs.bdjobs.com",
  ],
  [
    "Associate UI/UX Designer",
    "CraftStudio BD",
    "Bogura / Remote",
    "Full-time",
    "Portfolio required",
    "28 December",
    "https://jobs.bdjobs.com",
  ],
  [
    "Junior Data Analyst",
    "MetricPulse Analytics",
    "Dhaka (Banani)",
    "Full-time",
    "SQL & Python basics",
    "10 January",
    "https://jobs.bdjobs.com",
  ],
];

const seedResources = [
  [
    "Digital Marketing & E-commerce",
    "/course-icons/Digital_Marketing.png",
    "Digital marketers use online tools to reach customers. E-commerce specialists grow online sales.",
    "connecting with people online, building an online presence",
    "FOUNDATIONAL",
    "https://www.coursera.org/google-certificates/digital-marketing-certificate",
  ],
  [
    "IT Support",
    "/course-icons/IT_Support.png",
    "IT Specialists troubleshoot problems so computers and networks run correctly.",
    "solving problems, helping others",
    "ADVANCED",
    "https://www.coursera.org/google-certificates/it-support-certificate",
  ],
  [
    "Data Analytics",
    "/course-icons/Data_Analytics.png",
    "Data analysts collect, transform, and organize data in order to help make informed business decisions.",
    "uncovering trends and patterns, visualizations",
    "INDUSTRY SPECIALIZATIONS",
    "https://www.coursera.org/google-certificates/data-analytics-certificate",
  ],
  [
    "Project Management",
    "/course-icons/Project_Management.png",
    "Project managers ensure projects within an organization are managed and completed with maximum value.",
    "solving problems, organization, working with people",
    "INDUSTRY SPECIALIZATIONS",
    "https://www.coursera.org/google-certificates/project-management-certificate",
  ],
  [
    "UX Design",
    "/course-icons/UX_Design.png",
    "UX designers make digital and physical products easier and more enjoyable to use.",
    "understanding people, drawing, thinking creatively",
    "FOUNDATIONAL",
    "https://www.coursera.org/google-certificates/ux-design-certificate",
  ],
  [
    "Cybersecurity",
    "/course-icons/Cybersecurity.png",
    "Cybersecurity analysts are responsible for monitoring and protecting information and systems.",
    "investigating, solving puzzles",
    "FOUNDATIONAL",
    "https://www.coursera.org/google-certificates/cybersecurity-certificate",
  ],
];

const seedDatabase = async () => {
  const shouldReset = process.argv.includes("--reset");
  await initializeDatabaseSchema();

  if (shouldReset) {
    await db.query("DELETE FROM seniors");
    await db.query("DELETE FROM opportunities");
    await db.query("DELETE FROM resources");
    await db.query("DELETE FROM applications");
    await db.query("DELETE FROM users");
    console.log("Cleared existing tables (--reset).");
  }

  const [adminRows] = await db.query<RowDataPacket[]>(
    "SELECT id FROM users WHERE email = ?",
    [env.adminEmail.toLowerCase()]
  );
  if (adminRows.length === 0) {
    const hash = await bcrypt.hash(env.adminPassword, 10);
    await db.query(
      "INSERT INTO users (name, email, passwordHash, role) VALUES (?, ?, ?, 'ADMIN')",
      ["ConnectPUB Admin", env.adminEmail.toLowerCase(), hash]
    );
    console.log(`Seeded admin account (${env.adminEmail}).`);
  }

  const studentEmail = "student@connectpub.edu";
  const [studentRows] = await db.query<RowDataPacket[]>(
    "SELECT id FROM users WHERE email = ?",
    [studentEmail]
  );
  if (studentRows.length === 0) {
    const hash = await bcrypt.hash("Student@12345", 10);
    await db.query(
      "INSERT INTO users (name, email, passwordHash, role) VALUES (?, ?, ?, 'STUDENT')",
      ["Arif Hossain", studentEmail, hash]
    );
    console.log(`Seeded sample student account (${studentEmail}).`);
  }

  const [seniorsCount] = await db.query<CountRow[]>(
    "SELECT COUNT(*) AS total FROM seniors"
  );
  if ((seniorsCount[0]?.total ?? 0) === 0) {
    await db.query(
      `INSERT INTO seniors (fullName, avatar, address, position, industry, batch, skills, mobileNumber, email, linkedin) VALUES ?`,
      [seedSeniors]
    );
    console.log(`Seeded ${seedSeniors.length} seniors.`);
  }

  const [oppCount] = await db.query<CountRow[]>(
    "SELECT COUNT(*) AS total FROM opportunities"
  );
  if ((oppCount[0]?.total ?? 0) === 0) {
    await db.query(
      `INSERT INTO opportunities (title, companyName, location, jobType, experience, deadline, link) VALUES ?`,
      [seedOpportunities]
    );
    console.log(`Seeded ${seedOpportunities.length} opportunities.`);
  }

  const [resCount] = await db.query<CountRow[]>(
    "SELECT COUNT(*) AS total FROM resources"
  );
  if ((resCount[0]?.total ?? 0) === 0) {
    await db.query(
      `INSERT INTO resources (title, icon, details, connection, certificateType, link) VALUES ?`,
      [seedResources]
    );
    console.log(`Seeded ${seedResources.length} learning resources.`);
  }

  console.log("ConnectPUB database seed completed.");
  await db.end();
};

seedDatabase().catch(async (error) => {
  console.error("Database seed failed:", error);
  await db.end();
  process.exit(1);
});
