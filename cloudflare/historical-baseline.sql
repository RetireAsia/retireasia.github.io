-- Historical snapshot supplied by owner, 2026-12-21.
-- Visitors: last 90 days; events: last 30 days.
-- Historical completed calculations are not V2.6 qualified uses.
CREATE TABLE IF NOT EXISTS historical_baseline (
 id INTEGER PRIMARY KEY CHECK(id=1),
 visitors INTEGER NOT NULL,
 completed_calculations INTEGER NOT NULL,
 snapshot_date TEXT NOT NULL
);
INSERT OR IGNORE INTO historical_baseline VALUES (1,99,50,'2026-12-21');
CREATE TABLE IF NOT EXISTS historical_countries (
 country_code TEXT PRIMARY KEY
);
INSERT OR IGNORE INTO historical_countries VALUES ('MY'),('ID'),('KR');
-- Public totals must union country codes, not add country counts.
-- Historical visitor overlap cannot be deduplicated from aggregates.
