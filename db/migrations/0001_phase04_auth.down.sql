-- =============================================================================
-- NearFix Phase 04 Migration (DOWN / Rollback)
-- Reverses 0001_phase04_auth.sql cleanly in dependency order.
-- WARNING: Only execute in non-production or after verified database backup.
-- =============================================================================

DROP TABLE IF EXISTS auth_audit_logs;
DROP TABLE IF EXISTS auth_tokens;
DROP TABLE IF EXISTS admin_invitations;
DROP TABLE IF EXISTS provider_applications;
DROP TABLE IF EXISTS sessions;
DROP TABLE IF EXISTS users;
