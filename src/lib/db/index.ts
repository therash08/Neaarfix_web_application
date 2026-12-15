import fs from "node:fs";
import path from "node:path";
import { Pool } from "pg";

export class DatabaseNotConfiguredError extends Error {
  constructor() {
    super(
      "DATABASE_URL is not configured for production. Configure a PostgreSQL DATABASE_URL in Vercel Environment Variables.",
    );
    this.name = "DatabaseNotConfiguredError";
  }
}

export type SqlParam = string | number | boolean | null | Date;

export interface DbRow {
  [key: string]: unknown;
}

export interface DbAdapter {
  driver: "postgres" | "sqlite";
  query<T extends DbRow = DbRow>(sql: string, params?: SqlParam[]): Promise<T[]>;
  queryOne<T extends DbRow = DbRow>(
    sql: string,
    params?: SqlParam[],
  ): Promise<T | null>;
  execute(sql: string, params?: SqlParam[]): Promise<{ rowCount: number }>;
  withTransaction<T>(fn: (tx: DbAdapter) => Promise<T>): Promise<T>;
}

const SQLITE_SCHEMA_STATEMENTS = [
  `CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    phone TEXT UNIQUE,
    password_hash TEXT,
    role TEXT NOT NULL DEFAULT 'CUSTOMER' CHECK (role IN ('CUSTOMER', 'PROVIDER', 'ADMIN')),
    account_status TEXT NOT NULL DEFAULT 'ACTIVE' CHECK (account_status IN ('ACTIVE', 'DISABLED', 'SUSPENDED')),
    email_verified_at TEXT,
    avatar_url TEXT,
    mfa_enabled INTEGER NOT NULL DEFAULT 0,
    mfa_secret_encrypted TEXT,
    mfa_recovery_hashes TEXT,
    google_sub TEXT UNIQUE,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`,
  `CREATE TABLE IF NOT EXISTS sessions (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    token_hash TEXT NOT NULL UNIQUE,
    remember_me INTEGER NOT NULL DEFAULT 0,
    mfa_verified_at TEXT,
    expires_at TEXT NOT NULL,
    revoked_at TEXT,
    ip_address TEXT,
    user_agent TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`,
  `CREATE TABLE IF NOT EXISTS provider_applications (
    id TEXT PRIMARY KEY,
    reference_code TEXT NOT NULL UNIQUE,
    user_id TEXT NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    status TEXT NOT NULL DEFAULT 'DRAFT' CHECK (status IN ('DRAFT', 'PENDING', 'APPROVED', 'REJECTED', 'SUSPENDED')),
    primary_profession TEXT NOT NULL DEFAULT '',
    years_experience INTEGER NOT NULL DEFAULT 0,
    bio TEXT NOT NULL DEFAULT '',
    provider_type TEXT NOT NULL DEFAULT 'INDIVIDUAL' CHECK (provider_type IN ('INDIVIDUAL', 'BUSINESS')),
    business_name TEXT,
    service_categories TEXT NOT NULL DEFAULT '[]',
    working_areas TEXT NOT NULL DEFAULT '[]',
    profile_photo_url TEXT,
    certifications_summary TEXT,
    rejection_reason TEXT,
    admin_notes TEXT,
    reviewed_by_user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
    submitted_at TEXT,
    reviewed_at TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`,
  `CREATE TABLE IF NOT EXISTS admin_invitations (
    id TEXT PRIMARY KEY,
    email TEXT NOT NULL,
    token_hash TEXT NOT NULL UNIQUE,
    invited_by_user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
    status TEXT NOT NULL DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'ACCEPTED', 'REVOKED', 'EXPIRED')),
    expires_at TEXT NOT NULL,
    accepted_at TEXT,
    revoked_at TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`,
  `CREATE TABLE IF NOT EXISTS auth_tokens (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    type TEXT NOT NULL CHECK (type IN ('EMAIL_VERIFY', 'PASSWORD_RESET')),
    token_hash TEXT NOT NULL UNIQUE,
    expires_at TEXT NOT NULL,
    used_at TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`,
  `CREATE TABLE IF NOT EXISTS auth_audit_logs (
    id TEXT PRIMARY KEY,
    actor_user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
    target_user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
    event_type TEXT NOT NULL,
    previous_state TEXT,
    new_state TEXT,
    reason TEXT,
    ip_address TEXT,
    metadata_json TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`,
];

let pgPool: Pool | null = null;
let pgSchemaReady = false;

interface SqliteStatement {
  all(...params: unknown[]): DbRow[];
  get(...params: unknown[]): DbRow | undefined;
  run(...params: unknown[]): { changes: number };
}

interface SqliteDatabaseLike {
  exec(sql: string): void;
  prepare(sql: string): SqliteStatement;
}

let sqliteInstance: SqliteDatabaseLike | null = null;
let sqliteDbPathCached: string | null = null;

function isVercelProduction(): boolean {
  return process.env.VERCEL === "1" || process.env.VERCEL_ENV === "production";
}

function normalizeParamForSqlite(p: SqlParam): string | number | null {
  if (p === null || p === undefined) return null;
  if (p instanceof Date) return p.toISOString();
  if (typeof p === "boolean") return p ? 1 : 0;
  return p;
}

/**
 * Converts PostgreSQL-style $1, $2 numbered parameters to SQLite ? placeholders
 * in exact occurrence order so every query works identically on Postgres & SQLite.
 */
function adaptSqlForSqlite(
  sql: string,
  params: SqlParam[],
): { sql: string; params: Array<string | number | null> } {
  const ordered: Array<string | number | null> = [];
  const adapted = sql.replace(/\$(\d+)/g, (_match, idxStr: string) => {
    const idx = Number(idxStr) - 1;
    ordered.push(normalizeParamForSqlite(params[idx] ?? null));
    return "?";
  });
  return { sql: adapted, params: ordered };
}

async function getSqliteAdapter(): Promise<DbAdapter> {
  const targetPath =
    process.env.NEARFIX_LOCAL_DB_PATH?.trim() ||
    path.join(process.cwd(), ".data", "nearfix-local.sqlite");

  if (!sqliteInstance || sqliteDbPathCached !== targetPath) {
    fs.mkdirSync(path.dirname(targetPath), { recursive: true });
    // Dynamic require avoids bundler warnings while loading Node 24's built-in node:sqlite
    const modName = "node:sqlite";
    const sqliteMod = (await import(/* webpackIgnore: true */ modName)) as {
      DatabaseSync: new (filename: string) => SqliteDatabaseLike;
    };
    const db = new sqliteMod.DatabaseSync(targetPath);
    db.exec("PRAGMA foreign_keys = ON;");
    db.exec("PRAGMA journal_mode = WAL;");
    for (const stmt of SQLITE_SCHEMA_STATEMENTS) {
      db.exec(stmt);
    }
    sqliteInstance = db;
    sqliteDbPathCached = targetPath;
  }

  const db = sqliteInstance;

  const adapter: DbAdapter = {
    driver: "sqlite",
    async query<T extends DbRow = DbRow>(
      sql: string,
      params: SqlParam[] = [],
    ): Promise<T[]> {
      const { sql: q, params: p } = adaptSqlForSqlite(sql, params);
      const rows = db.prepare(q).all(...p);
      return rows.map((row) => ({ ...row })) as T[];
    },
    async queryOne<T extends DbRow = DbRow>(
      sql: string,
      params: SqlParam[] = [],
    ): Promise<T | null> {
      const { sql: q, params: p } = adaptSqlForSqlite(sql, params);
      const row = db.prepare(q).get(...p);
      return row ? ({ ...row } as T) : null;
    },
    async execute(
      sql: string,
      params: SqlParam[] = [],
    ): Promise<{ rowCount: number }> {
      const { sql: q, params: p } = adaptSqlForSqlite(sql, params);
      const info = db.prepare(q).run(...p);
      return { rowCount: Number(info.changes ?? 0) };
    },
    async withTransaction<T>(fn: (tx: DbAdapter) => Promise<T>): Promise<T> {
      db.exec("BEGIN IMMEDIATE");
      try {
        const result = await fn(adapter);
        db.exec("COMMIT");
        return result;
      } catch (err) {
        db.exec("ROLLBACK");
        throw err;
      }
    },
  };

  return adapter;
}

async function getPostgresAdapter(): Promise<DbAdapter> {
  const connectionString = process.env.DATABASE_URL?.trim();
  if (!connectionString) {
    throw new DatabaseNotConfiguredError();
  }

  if (!pgPool) {
    pgPool = new Pool({
      connectionString,
      max: 10,
      idleTimeoutMillis: 20_000,
      connectionTimeoutMillis: 10_000,
    });
  }

  if (!pgSchemaReady) {
    const migrationPath = path.join(
      process.cwd(),
      "db",
      "migrations",
      "0001_phase04_auth.sql",
    );
    if (fs.existsSync(migrationPath)) {
      const ddl = fs.readFileSync(migrationPath, "utf8");
      await pgPool.query(ddl);
    }
    pgSchemaReady = true;
  }

  const pool = pgPool;

  const adapter: DbAdapter = {
    driver: "postgres",
    async query<T extends DbRow = DbRow>(
      sql: string,
      params: SqlParam[] = [],
    ): Promise<T[]> {
      const res = await pool.query(sql, params);
      return res.rows as T[];
    },
    async queryOne<T extends DbRow = DbRow>(
      sql: string,
      params: SqlParam[] = [],
    ): Promise<T | null> {
      const res = await pool.query(sql, params);
      return (res.rows[0] as T | undefined) ?? null;
    },
    async execute(
      sql: string,
      params: SqlParam[] = [],
    ): Promise<{ rowCount: number }> {
      const res = await pool.query(sql, params);
      return { rowCount: res.rowCount ?? 0 };
    },
    async withTransaction<T>(fn: (tx: DbAdapter) => Promise<T>): Promise<T> {
      const client = await pool.connect();
      try {
        await client.query("BEGIN");
        const txAdapter: DbAdapter = {
          driver: "postgres",
          async query<R extends DbRow = DbRow>(
            sql: string,
            params: SqlParam[] = [],
          ): Promise<R[]> {
            const res = await client.query(sql, params);
            return res.rows as R[];
          },
          async queryOne<R extends DbRow = DbRow>(
            sql: string,
            params: SqlParam[] = [],
          ): Promise<R | null> {
            const res = await client.query(sql, params);
            return (res.rows[0] as R | undefined) ?? null;
          },
          async execute(
            sql: string,
            params: SqlParam[] = [],
          ): Promise<{ rowCount: number }> {
            const res = await client.query(sql, params);
            return { rowCount: res.rowCount ?? 0 };
          },
          async withTransaction<R>(inner: (innerTx: DbAdapter) => Promise<R>) {
            return inner(txAdapter);
          },
        };
        const result = await fn(txAdapter);
        await client.query("COMMIT");
        return result;
      } catch (err) {
        await client.query("ROLLBACK");
        throw err;
      } finally {
        client.release();
      }
    },
  };

  return adapter;
}

export function isDatabaseConfigured(): boolean {
  if (process.env.DATABASE_URL?.trim()) return true;
  if (isVercelProduction()) return false;
  return true;
}

export async function getDb(): Promise<DbAdapter> {
  if (process.env.DATABASE_URL?.trim()) {
    return getPostgresAdapter();
  }
  if (isVercelProduction()) {
    throw new DatabaseNotConfiguredError();
  }
  return getSqliteAdapter();
}
