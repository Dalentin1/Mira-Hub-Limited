import fs from "node:fs";
import path from "node:path";
import dotenv from "dotenv";
import { Pool } from "pg";

dotenv.config({ path: ".env.local" });

async function runMigrations() {
  const connectionString = process.env.DATABASE_URL;

  if (!connectionString) {
    console.error("DATABASE_URL not found in environment");
    process.exit(1);
  }

  const pool = new Pool({
    connectionString,
  });

  try {
    const migrationFile = path.join(
      process.cwd(),
      "db/migrations/001_init.sql",
    );
    const migrationSQL = fs.readFileSync(migrationFile, "utf-8");

    console.log("Running migrations...");
    await pool.query(migrationSQL);
    console.log("Migrations completed successfully.");
    process.exit(0);
  } catch (error) {
    console.error("Migration failed:", error);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

runMigrations();
