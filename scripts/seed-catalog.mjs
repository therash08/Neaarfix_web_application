import "./register-ts-alias.mjs";
import fs from "node:fs";
import path from "node:path";
import pg from "pg";

const {
  CATALOG_SUBCATEGORIES,
  MOCK_SAMPLE_SERVICES,
  MOCK_SERVICE_CATEGORIES,
} = await import("../src/data/mock-services.ts");

const isDryRun = process.argv.includes("--dry-run");
const allowProd = process.argv.includes("--allow-production");

function mapPricingMode(svc) {
  if (svc.pricingMode) return svc.pricingMode;
  return svc.pricingModel === "quote" ? "QUOTE_ONLY" : "FIXED";
}

async function seedSqlite(targetPath) {
  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  const { DatabaseSync } = await import("node:sqlite");
  const db = new DatabaseSync(targetPath);
  db.exec("PRAGMA foreign_keys = ON;");

  // Ensure both Phase 04 and Phase 05 schemas exist
  const migrationsDir = path.resolve("db/migrations");
  const files = fs
    .readdirSync(migrationsDir)
    .filter((f) => /^\d+_.*\.sql$/.test(f) && !f.endsWith(".down.sql"))
    .sort();
  for (const f of files) {
    const ddl = fs
      .readFileSync(path.join(migrationsDir, f), "utf8")
      .replace(/TIMESTAMPTZ/g, "TEXT")
      .replace(/BOOLEAN/g, "INTEGER")
      .replace(/DEFAULT FALSE/g, "DEFAULT 0")
      .replace(/DEFAULT NOW\(\)/g, "DEFAULT (datetime('now'))");
    db.exec(ddl);
  }

  let catsInserted = 0;
  let catsUpdated = 0;
  let catsSkippedAdmin = 0;
  let svcsInserted = 0;
  let svcsUpdated = 0;
  let svcsSkippedAdmin = 0;
  let variantsUpserted = 0;

  const catIdBySlug = new Map();

  db.exec("BEGIN IMMEDIATE");
  try {
    for (const cat of MOCK_SERVICE_CATEGORIES) {
      const catId = cat.id || `cat-${cat.slug}`;
      catIdBySlug.set(cat.slug, catId);
      const existing = db
        .prepare("SELECT id, is_admin_edited FROM service_categories WHERE id = ? OR slug = ?")
        .get(catId, cat.slug);
      if (existing) {
        if (existing.is_admin_edited) {
          catsSkippedAdmin++;
          continue;
        }
        db.prepare(
          `UPDATE service_categories
           SET name_en=?, name_bn=?, description_en=?, description_bn=?, icon_name=?,
               accent_hex=?, soft_bg_hex=?, image_src=?, display_order=?, updated_at=datetime('now')
           WHERE id=?`,
        ).run(
          cat.name,
          cat.nameBn,
          cat.shortDescription,
          cat.shortDescriptionBn ?? "",
          cat.iconName ?? "Wrench",
          cat.accentHex ?? "#2D6CDF",
          cat.softBgHex ?? "#E0F2FE",
          cat.imageSrc,
          cat.displayOrder ?? 0,
          existing.id,
        );
        catsUpdated++;
      } else {
        db.prepare(
          `INSERT INTO service_categories
            (id, slug, name_en, name_bn, description_en, description_bn, icon_name, accent_hex, soft_bg_hex, image_src, display_order, publication_status)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'PUBLISHED')`,
        ).run(
          catId,
          cat.slug,
          cat.name,
          cat.nameBn,
          cat.shortDescription,
          cat.shortDescriptionBn ?? "",
          cat.iconName ?? "Wrench",
          cat.accentHex ?? "#2D6CDF",
          cat.softBgHex ?? "#E0F2FE",
          cat.imageSrc,
          cat.displayOrder ?? 0,
        );
        catsInserted++;
      }
    }

    const subIdByKey = new Map();
    for (const sub of CATALOG_SUBCATEGORIES) {
      const catId = catIdBySlug.get(sub.categorySlug);
      if (!catId) continue;
      subIdByKey.set(`${sub.categorySlug}:${sub.slug}`, sub.id);
      db.prepare(
        `INSERT INTO service_subcategories (id, category_id, slug, name_en, name_bn, display_order)
         VALUES (?, ?, ?, ?, ?, ?)
         ON CONFLICT(id) DO UPDATE SET
           name_en=excluded.name_en,
           name_bn=excluded.name_bn,
           display_order=excluded.display_order,
           updated_at=datetime('now')`,
      ).run(sub.id, catId, sub.slug, sub.name, sub.nameBn, sub.displayOrder);
    }

    for (const svc of MOCK_SAMPLE_SERVICES) {
      const catId = catIdBySlug.get(svc.category);
      const subId = svc.subcategorySlug
        ? subIdByKey.get(`${svc.category}:${svc.subcategorySlug}`) ?? null
        : null;
      const pricingMode = mapPricingMode(svc);
      const minBdt = pricingMode === "QUOTE_ONLY" ? null : svc.estimatedMinBDT;
      const maxBdt = pricingMode === "QUOTE_ONLY" ? null : svc.estimatedMaxBDT;

      const existing = db
        .prepare("SELECT id, is_admin_edited FROM services WHERE id = ? OR slug = ?")
        .get(svc.id, svc.slug);

      if (existing) {
        if (existing.is_admin_edited) {
          svcsSkippedAdmin++;
        } else {
          db.prepare(
            `UPDATE services
             SET primary_category_id=?, subcategory_id=?, title_en=?, title_bn=?,
                 summary_en=?, summary_bn=?, description_en=?, description_bn=?,
                 secondary_categories_json=?, rooms_json=?, included_json=?, excluded_json=?,
                 search_aliases_json=?, image_src=?, duration_minutes=?, pricing_mode=?,
                 pricing_unit=?, approved_min_bdt=?, approved_max_bdt=?, fulfillment_state=?,
                 is_featured=?, requires_qualification=?, updated_at=datetime('now')
             WHERE id=?`,
          ).run(
            catId,
            subId,
            svc.title,
            svc.titleBn,
            svc.summary,
            svc.summaryBn ?? "",
            svc.detailedDescription,
            svc.detailedDescriptionBn ?? "",
            JSON.stringify(svc.secondaryCategories ?? []),
            JSON.stringify(svc.rooms ?? []),
            JSON.stringify(svc.included),
            JSON.stringify(svc.notIncluded),
            JSON.stringify(svc.searchAliases ?? []),
            svc.imageSrc,
            svc.durationMinutes,
            pricingMode,
            svc.pricingUnit ?? "CUSTOM_ASSESSMENT",
            minBdt,
            maxBdt,
            svc.fulfillmentState ?? "REQUEST_ONLY",
            svc.featured ? 1 : 0,
            svc.requiresQualification ? 1 : 0,
            existing.id,
          );
          svcsUpdated++;
        }
      } else {
        db.prepare(
          `INSERT INTO services
            (id, slug, primary_category_id, subcategory_id, title_en, title_bn,
             summary_en, summary_bn, description_en, description_bn,
             secondary_categories_json, rooms_json, included_json, excluded_json,
             search_aliases_json, image_src, duration_minutes, pricing_mode,
             pricing_unit, approved_min_bdt, approved_max_bdt, fulfillment_state,
             publication_status, is_featured, requires_qualification)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'PUBLISHED', ?, ?)`,
        ).run(
          svc.id,
          svc.slug,
          catId,
          subId,
          svc.title,
          svc.titleBn,
          svc.summary,
          svc.summaryBn ?? "",
          svc.detailedDescription,
          svc.detailedDescriptionBn ?? "",
          JSON.stringify(svc.secondaryCategories ?? []),
          JSON.stringify(svc.rooms ?? []),
          JSON.stringify(svc.included),
          JSON.stringify(svc.notIncluded),
          JSON.stringify(svc.searchAliases ?? []),
          svc.imageSrc,
          svc.durationMinutes,
          pricingMode,
          svc.pricingUnit ?? "CUSTOM_ASSESSMENT",
          minBdt,
          maxBdt,
          svc.fulfillmentState ?? "REQUEST_ONLY",
          svc.featured ? 1 : 0,
          svc.requiresQualification ? 1 : 0,
        );
        svcsInserted++;
      }

      for (const v of svc.variants ?? []) {
        db.prepare(
          `INSERT INTO service_variants
            (id, service_id, slug, name_en, name_bn, description_en, description_bn, duration_minutes, pricing_mode, pricing_unit, price_bdt, max_price_bdt)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
           ON CONFLICT(id) DO UPDATE SET
             name_en=excluded.name_en,
             name_bn=excluded.name_bn,
             description_en=excluded.description_en,
             description_bn=excluded.description_bn,
             duration_minutes=excluded.duration_minutes,
             pricing_mode=excluded.pricing_mode,
             pricing_unit=excluded.pricing_unit,
             price_bdt=excluded.price_bdt,
             max_price_bdt=excluded.max_price_bdt,
             updated_at=datetime('now')`,
        ).run(
          v.id,
          svc.id,
          v.slug,
          v.name,
          v.nameBn,
          v.description,
          v.descriptionBn,
          v.durationMinutes ?? svc.durationMinutes,
          v.pricingMode,
          v.pricingUnit,
          v.priceBDT,
          v.maxPriceBDT ?? null,
        );
        variantsUpserted++;
      }
    }

    db.exec("COMMIT");
  } catch (err) {
    db.exec("ROLLBACK");
    throw err;
  }

  const counts = {
    categories: db.prepare("SELECT COUNT(*) AS c FROM service_categories").get().c,
    subcategories: db.prepare("SELECT COUNT(*) AS c FROM service_subcategories").get().c,
    services: db.prepare("SELECT COUNT(*) AS c FROM services").get().c,
    variants: db.prepare("SELECT COUNT(*) AS c FROM service_variants").get().c,
  };
  db.close();
  console.log(
    `SQLite idempotent seed complete at ${targetPath}: ` +
      `cats(+${catsInserted}/~${catsUpdated}/skipAdmin:${catsSkippedAdmin}), ` +
      `svcs(+${svcsInserted}/~${svcsUpdated}/skipAdmin:${svcsSkippedAdmin}), ` +
      `variants(${variantsUpserted}). Totals: ${JSON.stringify(counts)}`,
  );
}

async function seedPostgres(databaseUrl) {
  const pool = new pg.Pool({ connectionString: databaseUrl });
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const catIdBySlug = new Map();
    for (const cat of MOCK_SERVICE_CATEGORIES) {
      const catId = cat.id || `cat-${cat.slug}`;
      catIdBySlug.set(cat.slug, catId);
      await client.query(
        `INSERT INTO service_categories
          (id, slug, name_en, name_bn, description_en, description_bn, icon_name, accent_hex, soft_bg_hex, image_src, display_order, publication_status)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,'PUBLISHED')
         ON CONFLICT (slug) DO UPDATE SET
           name_en=EXCLUDED.name_en,
           name_bn=EXCLUDED.name_bn,
           description_en=EXCLUDED.description_en,
           description_bn=EXCLUDED.description_bn,
           icon_name=EXCLUDED.icon_name,
           accent_hex=EXCLUDED.accent_hex,
           soft_bg_hex=EXCLUDED.soft_bg_hex,
           image_src=EXCLUDED.image_src,
           display_order=EXCLUDED.display_order,
           updated_at=NOW()
         WHERE service_categories.is_admin_edited = FALSE`,
        [
          catId, cat.slug, cat.name, cat.nameBn, cat.shortDescription,
          cat.shortDescriptionBn ?? "", cat.iconName ?? "Wrench",
          cat.accentHex ?? "#2D6CDF", cat.softBgHex ?? "#E0F2FE",
          cat.imageSrc, cat.displayOrder ?? 0,
        ],
      );
    }

    const subIdByKey = new Map();
    for (const sub of CATALOG_SUBCATEGORIES) {
      const catId = catIdBySlug.get(sub.categorySlug);
      if (!catId) continue;
      subIdByKey.set(`${sub.categorySlug}:${sub.slug}`, sub.id);
      await client.query(
        `INSERT INTO service_subcategories (id, category_id, slug, name_en, name_bn, display_order)
         VALUES ($1,$2,$3,$4,$5,$6)
         ON CONFLICT (category_id, slug) DO UPDATE SET
           name_en=EXCLUDED.name_en, name_bn=EXCLUDED.name_bn, display_order=EXCLUDED.display_order, updated_at=NOW()`,
        [sub.id, catId, sub.slug, sub.name, sub.nameBn, sub.displayOrder],
      );
    }

    for (const svc of MOCK_SAMPLE_SERVICES) {
      const catId = catIdBySlug.get(svc.category);
      const subId = svc.subcategorySlug ? subIdByKey.get(`${svc.category}:${svc.subcategorySlug}`) ?? null : null;
      const pricingMode = mapPricingMode(svc);
      const minBdt = pricingMode === "QUOTE_ONLY" ? null : svc.estimatedMinBDT;
      const maxBdt = pricingMode === "QUOTE_ONLY" ? null : svc.estimatedMaxBDT;

      await client.query(
        `INSERT INTO services
          (id, slug, primary_category_id, subcategory_id, title_en, title_bn,
           summary_en, summary_bn, description_en, description_bn,
           secondary_categories_json, rooms_json, included_json, excluded_json,
           search_aliases_json, image_src, duration_minutes, pricing_mode,
           pricing_unit, approved_min_bdt, approved_max_bdt, fulfillment_state,
           publication_status, is_featured, requires_qualification)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$21,$22,'PUBLISHED',$23,$24)
         ON CONFLICT (slug) DO UPDATE SET
           title_en=EXCLUDED.title_en, title_bn=EXCLUDED.title_bn,
           summary_en=EXCLUDED.summary_en, summary_bn=EXCLUDED.summary_bn,
           description_en=EXCLUDED.description_en, description_bn=EXCLUDED.description_bn,
           secondary_categories_json=EXCLUDED.secondary_categories_json,
           rooms_json=EXCLUDED.rooms_json, included_json=EXCLUDED.included_json,
           excluded_json=EXCLUDED.excluded_json, search_aliases_json=EXCLUDED.search_aliases_json,
           image_src=EXCLUDED.image_src, duration_minutes=EXCLUDED.duration_minutes,
           pricing_mode=EXCLUDED.pricing_mode, pricing_unit=EXCLUDED.pricing_unit,
           approved_min_bdt=EXCLUDED.approved_min_bdt, approved_max_bdt=EXCLUDED.approved_max_bdt,
           fulfillment_state=EXCLUDED.fulfillment_state, is_featured=EXCLUDED.is_featured,
           requires_qualification=EXCLUDED.requires_qualification, updated_at=NOW()
         WHERE services.is_admin_edited = FALSE`,
        [
          svc.id, svc.slug, catId, subId, svc.title, svc.titleBn,
          svc.summary, svc.summaryBn ?? "", svc.detailedDescription, svc.detailedDescriptionBn ?? "",
          JSON.stringify(svc.secondaryCategories ?? []), JSON.stringify(svc.rooms ?? []),
          JSON.stringify(svc.included), JSON.stringify(svc.notIncluded),
          JSON.stringify(svc.searchAliases ?? []), svc.imageSrc, svc.durationMinutes,
          pricingMode, svc.pricingUnit ?? "CUSTOM_ASSESSMENT", minBdt, maxBdt,
          svc.fulfillmentState ?? "REQUEST_ONLY", Boolean(svc.featured), Boolean(svc.requiresQualification),
        ],
      );

      for (const v of svc.variants ?? []) {
        await client.query(
          `INSERT INTO service_variants
            (id, service_id, slug, name_en, name_bn, description_en, description_bn, duration_minutes, pricing_mode, pricing_unit, price_bdt, max_price_bdt)
           VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
           ON CONFLICT (service_id, slug) DO UPDATE SET
             name_en=EXCLUDED.name_en, name_bn=EXCLUDED.name_bn,
             description_en=EXCLUDED.description_en, description_bn=EXCLUDED.description_bn,
             duration_minutes=EXCLUDED.duration_minutes, pricing_mode=EXCLUDED.pricing_mode,
             pricing_unit=EXCLUDED.pricing_unit, price_bdt=EXCLUDED.price_bdt,
             max_price_bdt=EXCLUDED.max_price_bdt, updated_at=NOW()`,
          [
            v.id, svc.id, v.slug, v.name, v.nameBn, v.description, v.descriptionBn,
            v.durationMinutes ?? svc.durationMinutes, v.pricingMode, v.pricingUnit,
            v.priceBDT, v.maxPriceBDT ?? null,
          ],
        );
      }
    }

    await client.query("COMMIT");
    console.log("PostgreSQL idempotent catalog seed completed successfully.");
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
    await pool.end();
  }
}

async function main() {
  if (isDryRun) {
    const totalVariants = MOCK_SAMPLE_SERVICES.reduce((a, s) => a + (s.variants?.length ?? 0), 0);
    console.log(
      `[DRY RUN] Would idempotently upsert ${MOCK_SERVICE_CATEGORIES.length} categories, ` +
        `${CATALOG_SUBCATEGORIES.length} subcategories, ${MOCK_SAMPLE_SERVICES.length} canonical services, ` +
        `and ${totalVariants} variants (preserving any is_admin_edited records).`,
    );
    return;
  }

  const databaseUrl = process.env.DATABASE_URL?.trim();
  if (databaseUrl) {
    if (process.env.VERCEL_ENV === "production" && !allowProd) {
      console.error("Refusing to seed production automatically without --allow-production.");
      process.exit(1);
    }
    await seedPostgres(databaseUrl);
    return;
  }

  const targetPath =
    process.env.NEARFIX_LOCAL_DB_PATH?.trim() ||
    path.resolve(".data/nearfix-local.sqlite");
  await seedSqlite(targetPath);
}

main().catch((err) => {
  console.error("Catalog seed failed:", err);
  process.exit(1);
});
