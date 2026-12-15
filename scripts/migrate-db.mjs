import fs from "node:fs";
import path from "node:path";
import pg from "pg";

const MIGRATIONS_DIR = path.resolve("db/migrations");

function getUpMigrationFiles() {
  return fs
    .readdirSync(MIGRATIONS_DIR)
    .filter((f) => /^\d+_.*\.sql$/.test(f) && !f.endsWith(".down.sql"))
    .sort();
}

async function main() {
  const databaseUrl = process.env.DATABASE_URL?.trim();
  const files = getUpMigrationFiles();

  if (databaseUrl) {
    const pool = new pg.Pool({ connectionString: databaseUrl });
    try {
      for (const file of files) {
        const ddl = fs.readFileSync(path.join(MIGRATIONS_DIR, file), "utf8");
        await pool.query(ddl);
        console.log(`PostgreSQL migration ${file} applied successfully.`);
      }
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
  for (const file of files) {
    const ddl = fs
      .readFileSync(path.join(MIGRATIONS_DIR, file), "utf8")
      .replace(/TIMESTAMPTZ/g, "TEXT")
      .replace(/BOOLEAN/g, "INTEGER")
      .replace(/DEFAULT FALSE/g, "DEFAULT 0")
      .replace(/DEFAULT NOW\(\)/g, "DEFAULT (datetime('now'))");
    db.exec(ddl);
    console.log(`SQLite migration ${file} applied.`);
  }
  db.close();
  console.log(`Local SQLite migrations applied cleanly at ${targetPath}`);
}

main().catch((err) => {
  console.error("Migration failed:", err.message);
  process.exit(1);
});
