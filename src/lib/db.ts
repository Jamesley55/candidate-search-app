import Database from "better-sqlite3";
import path from "path";

const dbPath = path.join(process.cwd(), "candidates.db");
const db = new Database(dbPath);

// Enable foreign keys
db.pragma("foreign_keys = ON");

export interface Candidate {
  id: number;
  name: string;
  email: string;
  country: string;
  yearsOfExperience: number;
  expectedSalary: number;
  skills: string; // JSON array of skills
  resume: string;
  resumeEmbedding?: string; // JSON array of embedding vector
}

export function initializeDatabase() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS candidates (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      country TEXT NOT NULL,
      years_of_experience INTEGER NOT NULL,
      expected_salary INTEGER NOT NULL,
      skills TEXT NOT NULL,
      resume TEXT NOT NULL,
      resume_embedding TEXT
    )
  `);
}

export function getDatabase() {
  return db;
}

export default db;

