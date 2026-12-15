-- NearFix Phase 05: Complete Household Service Marketplace Schema (Additive)
-- Preserves all Phase 04 authentication tables and existing IDs/slugs.

CREATE TABLE IF NOT EXISTS service_categories (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  name_en TEXT NOT NULL,
  name_bn TEXT NOT NULL,
  description_en TEXT NOT NULL DEFAULT '',
  description_bn TEXT NOT NULL DEFAULT '',
  icon_name TEXT NOT NULL DEFAULT 'Wrench',
  accent_hex TEXT NOT NULL DEFAULT '#2D6CDF',
  soft_bg_hex TEXT NOT NULL DEFAULT '#E0F2FE',
  image_src TEXT NOT NULL DEFAULT '',
  display_order INTEGER NOT NULL DEFAULT 0,
  publication_status TEXT NOT NULL DEFAULT 'PUBLISHED' CHECK (publication_status IN ('PUBLISHED', 'DRAFT', 'ARCHIVED')),
  is_admin_edited BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS service_subcategories (
  id TEXT PRIMARY KEY,
  category_id TEXT NOT NULL REFERENCES service_categories(id) ON DELETE CASCADE,
  slug TEXT NOT NULL,
  name_en TEXT NOT NULL,
  name_bn TEXT NOT NULL,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (category_id, slug)
);

CREATE TABLE IF NOT EXISTS services (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  primary_category_id TEXT NOT NULL REFERENCES service_categories(id) ON DELETE RESTRICT,
  subcategory_id TEXT REFERENCES service_subcategories(id) ON DELETE SET NULL,
  title_en TEXT NOT NULL,
  title_bn TEXT NOT NULL,
  summary_en TEXT NOT NULL DEFAULT '',
  summary_bn TEXT NOT NULL DEFAULT '',
  description_en TEXT NOT NULL DEFAULT '',
  description_bn TEXT NOT NULL DEFAULT '',
  secondary_categories_json TEXT NOT NULL DEFAULT '[]',
  rooms_json TEXT NOT NULL DEFAULT '[]',
  included_json TEXT NOT NULL DEFAULT '[]',
  excluded_json TEXT NOT NULL DEFAULT '[]',
  search_aliases_json TEXT NOT NULL DEFAULT '[]',
  image_src TEXT NOT NULL DEFAULT '',
  duration_minutes INTEGER NOT NULL DEFAULT 60,
  pricing_mode TEXT NOT NULL DEFAULT 'QUOTE_ONLY' CHECK (pricing_mode IN ('FIXED', 'STARTING_FROM', 'INSPECTION', 'QUOTE_ONLY')),
  pricing_unit TEXT NOT NULL DEFAULT 'CUSTOM_ASSESSMENT',
  approved_min_bdt INTEGER,
  approved_max_bdt INTEGER,
  fulfillment_state TEXT NOT NULL DEFAULT 'REQUEST_ONLY' CHECK (fulfillment_state IN ('AVAILABLE', 'REQUEST_ONLY', 'UNAVAILABLE', 'COMING_SOON')),
  publication_status TEXT NOT NULL DEFAULT 'PUBLISHED' CHECK (publication_status IN ('PUBLISHED', 'DRAFT', 'ARCHIVED')),
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  requires_qualification BOOLEAN NOT NULL DEFAULT FALSE,
  is_admin_edited BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_services_primary_category ON services(primary_category_id);
CREATE INDEX IF NOT EXISTS idx_services_pricing_mode ON services(pricing_mode);
CREATE INDEX IF NOT EXISTS idx_services_publication ON services(publication_status);

CREATE TABLE IF NOT EXISTS service_variants (
  id TEXT PRIMARY KEY,
  service_id TEXT NOT NULL REFERENCES services(id) ON DELETE CASCADE,
  slug TEXT NOT NULL,
  name_en TEXT NOT NULL,
  name_bn TEXT NOT NULL,
  description_en TEXT NOT NULL DEFAULT '',
  description_bn TEXT NOT NULL DEFAULT '',
  duration_minutes INTEGER NOT NULL DEFAULT 60,
  pricing_mode TEXT NOT NULL DEFAULT 'QUOTE_ONLY' CHECK (pricing_mode IN ('FIXED', 'STARTING_FROM', 'INSPECTION', 'QUOTE_ONLY')),
  pricing_unit TEXT NOT NULL DEFAULT 'CUSTOM_ASSESSMENT',
  price_bdt INTEGER,
  max_price_bdt INTEGER,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (service_id, slug)
);

CREATE INDEX IF NOT EXISTS idx_service_variants_service ON service_variants(service_id);

CREATE TABLE IF NOT EXISTS provider_services (
  id TEXT PRIMARY KEY,
  provider_user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  service_id TEXT NOT NULL REFERENCES services(id) ON DELETE CASCADE,
  category_slug TEXT NOT NULL,
  approval_status TEXT NOT NULL DEFAULT 'REQUESTED' CHECK (approval_status IN ('REQUESTED', 'APPROVED', 'SUSPENDED')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (provider_user_id, service_id)
);

CREATE INDEX IF NOT EXISTS idx_provider_services_provider ON provider_services(provider_user_id);
CREATE INDEX IF NOT EXISTS idx_provider_services_service ON provider_services(service_id);

CREATE TABLE IF NOT EXISTS favourite_services (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  service_id TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, service_id)
);

CREATE INDEX IF NOT EXISTS idx_favourite_services_user ON favourite_services(user_id);

CREATE TABLE IF NOT EXISTS custom_service_enquiries (
  id TEXT PRIMARY KEY,
  reference_code TEXT NOT NULL UNIQUE,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  category_slug TEXT,
  service_slug TEXT,
  area_id TEXT NOT NULL DEFAULT 'zindabazar',
  problem_description TEXT NOT NULL,
  preferred_note TEXT,
  status TEXT NOT NULL DEFAULT 'OPEN' CHECK (status IN ('OPEN', 'REVIEWED', 'QUOTED', 'CLOSED')),
  admin_notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_enquiries_user ON custom_service_enquiries(user_id);
CREATE INDEX IF NOT EXISTS idx_enquiries_status ON custom_service_enquiries(status);
