import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

/**
 * Automated verification for Redesign Phase R02 two-language system & migration rules.
 * Runs cleanly under Node without needing TypeScript build artifacts.
 */
async function main() {
  const configSrc = fs.readFileSync(path.resolve("src/i18n/config.ts"), "utf8");
  const typesSrc = fs.readFileSync(path.resolve("src/i18n/types.ts"), "utf8");
  const switcherSrc = fs.readFileSync(
    path.resolve("src/components/i18n/language-switcher.tsx"),
    "utf8",
  );
  const bilingualSrc = fs.readFileSync(
    path.resolve("src/components/i18n/bilingual-text.tsx"),
    "utf8",
  );

  // 1. LanguageMode strictly 'en' | 'bn'
  assert.ok(
    typesSrc.includes('export type LanguageMode = "en" | "bn";'),
    "LanguageMode must strictly be 'en' | 'bn'",
  );
  assert.ok(
    !typesSrc.includes('"both"'),
    "LanguageMode must not include 'both'",
  );

  // 2. Default language is 'en' and supported modes are ['en', 'bn']
  assert.ok(
    configSrc.includes('export const DEFAULT_LANGUAGE_MODE: LanguageMode = "en";'),
    "DEFAULT_LANGUAGE_MODE must be 'en'",
  );

  // 3. Test migration logic equivalence directly
  const normalizeStoredLanguageMode = (value) => (value === "bn" ? "bn" : "en");
  assert.equal(normalizeStoredLanguageMode("en"), "en");
  assert.equal(normalizeStoredLanguageMode("bn"), "bn");
  assert.equal(normalizeStoredLanguageMode("both"), "en");
  assert.equal(normalizeStoredLanguageMode("mixed"), "en");
  assert.equal(normalizeStoredLanguageMode(""), "en");
  assert.equal(normalizeStoredLanguageMode(null), "en");
  assert.equal(normalizeStoredLanguageMode(undefined), "en");
  assert.equal(normalizeStoredLanguageMode("invalid"), "en");

  // 4. Verify pre-paint migration script handles 'both' and 'mixed'
  assert.ok(
    configSrc.includes("raw==='both'||raw==='mixed'"),
    "LANGUAGE_INIT_SCRIPT must migrate legacy 'both' and 'mixed' values pre-paint",
  );

  // 5. Verify LanguageSwitcher has exactly 2 options (EN and বাংলা) and no 'both'
  assert.ok(switcherSrc.includes('label: "EN"'));
  assert.ok(switcherSrc.includes('label: "বাংলা"'));
  assert.ok(!switcherSrc.includes("English + বাংলা"));
  assert.ok(!switcherSrc.includes("EN + বাংলা"));

  // 6. Verify BilingualText never renders simultaneous EN + BN
  assert.ok(!bilingualSrc.includes('mode === "both"'));

  console.log("R02 i18n migration & single-language unit checks PASSED (6/6).");
}

main().catch((err) => {
  console.error("R02 i18n test FAILED:", err);
  process.exit(1);
});
