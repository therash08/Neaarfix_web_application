import fs from "node:fs";
import path from "node:path";

const TRANSLATIONS_DIR = path.resolve("src/i18n/translations");
const ALLOW_EMPTY_EN = new Set(["fromSuffixBn"]);

function extractPlaceholders(str) {
  return Array.from(str.matchAll(/\{([a-zA-Z0-9_]+)\}/g))
    .map((m) => m[1])
    .sort();
}

function main() {
  const files = fs
    .readdirSync(TRANSLATIONS_DIR)
    .filter((f) => f.endsWith(".ts"))
    .sort();

  let totalKeys = 0;
  const errors = [];
  const seenKeys = new Set();

  for (const file of files) {
    const namespace = file.replace(/\.ts$/, "");
    const content = fs.readFileSync(path.join(TRANSLATIONS_DIR, file), "utf8");

    // Match key: { en: "...", bn: "..." } blocks across single or multiple lines
    const entryRegex =
      /([a-zA-Z0-9_]+)\s*:\s*\{\s*en\s*:\s*"([^"]*)"\s*,\s*bn\s*:\s*"([^"]*)"\s*,?\s*\}/g;

    let fileCount = 0;
    let match;
    while ((match = entryRegex.exec(content)) !== null) {
      const [, key, enVal, bnVal] = match;
      const fullKey = `${namespace}.${key}`;
      fileCount++;
      totalKeys++;

      if (seenKeys.has(fullKey)) {
        errors.push(`Duplicate key: ${fullKey}`);
      }
      seenKeys.add(fullKey);

      if (!enVal.trim() && !ALLOW_EMPTY_EN.has(key)) {
        errors.push(`Missing/empty English value for ${fullKey}`);
      }
      if (!bnVal.trim()) {
        errors.push(`Missing/empty Bengali value for ${fullKey}`);
      }

      const enPlaceholders = extractPlaceholders(enVal).join(",");
      const bnPlaceholders = extractPlaceholders(bnVal).join(",");
      if (enPlaceholders !== bnPlaceholders) {
        errors.push(
          `Mismatched placeholders in ${fullKey}: en=[${enPlaceholders}] vs bn=[${bnPlaceholders}]`,
        );
      }
    }

    if (fileCount === 0) {
      errors.push(`No translation entries parsed in ${file}`);
    }
  }

  if (errors.length > 0) {
    console.error("i18n validation FAILED:");
    for (const err of errors) {
      console.error(`  - ${err}`);
    }
    process.exit(1);
  }

  console.log(
    `i18n validation PASSED: ${totalKeys} translation keys across ${files.length} modules verified (0 missing, 0 duplicates, 0 placeholder mismatches).`,
  );
}

main();
