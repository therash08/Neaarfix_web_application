-- Reversible rollback for Phase 05 Marketplace tables only (leaves Phase 04 auth tables intact)
DROP TABLE IF EXISTS custom_service_enquiries;
DROP TABLE IF EXISTS favourite_services;
DROP TABLE IF EXISTS provider_services;
DROP TABLE IF EXISTS service_variants;
DROP TABLE IF EXISTS services;
DROP TABLE IF EXISTS service_subcategories;
DROP TABLE IF EXISTS service_categories;
