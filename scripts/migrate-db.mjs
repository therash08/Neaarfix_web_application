import fs from "node:fs";
import path from "node:path";
import pg from "pg";

const MIGRATION_UP = path.resolve("db/migrations/0001_phase04_auth.sql");

async function main() {
  const databaseUrl = process.env.DATABASE_URL?.trim();

  if (databaseUrl) {
    const ddl = fs.readFileSync(MIGRATION_UP, "utf8");
    const pool = new pg.Pool({ connectionString: databaseUrl });
    try {
      await pool.query(ddl);
      console.log("PostgreSQL migration 0001_phase04_auth.sql applied successfully.");
    } finally {
      await pool.end();
    }
    return;
  }

  if (process.env.VERCEL === "1" || process.env.NODE_ENV === "production") {
    console.error("ERROR: DATABASE_URL is required to run migrations in production.");
    process.exit(1);
  }

  const targetPath =
    process.env.NEARFIX_LOCAL_DB_PATH?.trim() ||
    path.resolve(".data/nearfix-local.sqlite");
  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  const { DatabaseSync } = await import("node:sqlite");
  const db = new DatabaseSync(targetPath);
  db.exec("PRAGMA foreign_keys = ON;");
  const ddl = fs
    .readFileSync(MIGRATION_UP, "utf8")
    .replace(/TIMESTAMPTZ/g, "TEXT")
    .replace(/BOOLEAN/g, "INTEGER")
    .replace(/DEFAULT FALSE/g, "DEFAULT 0")
    .replace(/DEFAULT NOW\(\)/g, "DEFAULT (datetime('now'))");
  db.exec(ddl);
  db.close();
  console.log(`Local SQLite migration applied cleanly at ${targetPath}`);
}

main().catch((err) => {
  console.error("Migration failed:", err.message);
  process.exit(1);
});
