import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import pg from "pg";

/**
 * Owner-operated CLI to safely create a single-use expiring first-administrator
 * invitation without hardcoded passwords or public bootstrap web routes.
 *
 * Usage:
 *   npm run admin:bootstrap -- --email owner@example.com
 */
function parseEmailArg() {
  const idx = process.argv.indexOf("--email");
  const raw = idx >= 0 ? process.argv[idx + 1] : null;
  if (!raw || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw.trim())) {
    console.error("Usage: npm run admin:bootstrap -- --email <admin-email>");
    process.exit(1);
  }
  return raw.trim().toLowerCase();
}

async function main() {
  const email = parseEmailArg();
  const rawToken = crypto.randomBytes(32).toString("base64url");
  const tokenHash = crypto.createHash("sha256").update(rawToken).digest("hex");
  const inviteId = crypto.randomUUID();
  const auditId = crypto.randomUUID();
  const nowIso = new Date().toISOString();
  const expiresAtIso = new Date(Date.now() + 24 * 3600 * 1000).toISOString();
  const appOrigin = (
    process.env.NEXT_PUBLIC_APP_URL?.trim() || "http://localhost:3000"
  ).replace(/\/$/, "");

  const databaseUrl = process.env.DATABASE_URL?.trim();

  if (databaseUrl) {
    const pool = new pg.Pool({ connectionString: databaseUrl });
    try {
      const existingAdmins = await pool.query(
        `SELECT COUNT(*)::int AS cnt FROM users WHERE role = 'ADMIN' AND account_status = 'ACTIVE'`,
      );
      if ((existingAdmins.rows[0]?.cnt ?? 0) > 0) {
        console.error(
          "Bootstrap blocked: an active ADMIN already exists. Invite additional administrators from /admin/security.",
        );
        process.exit(1);
      }

      await pool.query(
        `INSERT INTO admin_invitations (id, email, token_hash, status, expires_at, created_at)
         VALUES ($1, $2, $3, 'PENDING', $4, $5)`,
        [inviteId, email, tokenHash, expiresAtIso, nowIso],
      );
      await pool.query(
        `INSERT INTO auth_audit_logs (id, event_type, new_state, reason, created_at)
         VALUES ($1, 'ADMIN_BOOTSTRAP_INVITE_CREATED', 'PENDING', 'Owner CLI bootstrap', $2)`,
        [auditId, nowIso],
      );
    } finally {
      await pool.end();
    }
  } else {
    const targetPath =
      process.env.NEARFIX_LOCAL_DB_PATH?.trim() ||
      path.resolve(".data/nearfix-local.sqlite");
    fs.mkdirSync(path.dirname(targetPath), { recursive: true });
    const { DatabaseSync } = await import("node:sqlite");
    const db = new DatabaseSync(targetPath);
    db.exec("PRAGMA foreign_keys = ON;");
    const existing = db
      .prepare(
        `SELECT COUNT(*) AS cnt FROM users WHERE role = 'ADMIN' AND account_status = 'ACTIVE'`,
      )
      .get();
    if (Number(existing?.cnt ?? 0) > 0) {
      db.close();
      console.error(
        "Bootstrap blocked: an active ADMIN already exists. Invite additional administrators from /admin/security.",
      );
      process.exit(1);
    }
    db.prepare(
      `INSERT INTO admin_invitations (id, email, token_hash, status, expires_at, created_at)
       VALUES (?, ?, ?, 'PENDING', ?, ?)`,
    ).run(inviteId, email, tokenHash, expiresAtIso, nowIso);
    db.prepare(
      `INSERT INTO auth_audit_logs (id, event_type, new_state, reason, created_at)
       VALUES (?, 'ADMIN_BOOTSTRAP_INVITE_CREATED', 'PENDING', 'Owner CLI bootstrap', ?)`,
    ).run(auditId, nowIso);
    db.close();
  }

  console.log("First-administrator invitation created (expires in 24 hours).");
  console.log(`Target email: ${email}`);
  console.log(
    `Open this single-use link to set your password and activate admin access:`,
  );
  console.log(`${appOrigin}/admin/accept-invitation?token=${rawToken}`);
}

main().catch((err) => {
  console.error("Admin bootstrap failed:", err.message);
  process.exit(1);
});
