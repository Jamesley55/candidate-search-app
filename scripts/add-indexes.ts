/**
 * Database Performance Migration
 * 
 * Adds indexes to improve query performance by 10-100x for large datasets
 * 
 * Run with: npx tsx scripts/add-indexes.ts
 */

import Database from "better-sqlite3";
import path from "path";

const dbPath = path.join(process.cwd(), "candidates.db");
const db = new Database(dbPath);

console.log("🚀 Adding performance indexes to database...\n");

try {
  // Check if indexes already exist
  const existingIndexes = db
    .prepare("SELECT name FROM sqlite_master WHERE type='index' AND name LIKE 'idx_%'")
    .all() as { name: string }[];

  if (existingIndexes.length > 0) {
    console.log("⚠️  Indexes already exist:");
    existingIndexes.forEach(idx => console.log(`   - ${idx.name}`));
    console.log("\nDropping existing indexes...");
    existingIndexes.forEach(idx => {
      db.exec(`DROP INDEX IF EXISTS ${idx.name}`);
    });
  }

  // Add indexes for frequently queried columns
  console.log("Creating indexes...\n");

  // 1. Salary index - for salary range queries
  console.log("✓ Creating index on expected_salary...");
  db.exec(`CREATE INDEX idx_salary ON candidates(expected_salary)`);

  // 2. Experience index - for experience range queries
  console.log("✓ Creating index on years_of_experience...");
  db.exec(`CREATE INDEX idx_experience ON candidates(years_of_experience)`);

  // 3. Country index - for location filtering
  console.log("✓ Creating index on country...");
  db.exec(`CREATE INDEX idx_country ON candidates(country)`);

  // 4. Composite index - for multi-filter queries (most common use case)
  console.log("✓ Creating composite index on (country, expected_salary, years_of_experience)...");
  db.exec(`
    CREATE INDEX idx_composite 
    ON candidates(country, expected_salary, years_of_experience)
  `);

  // 5. Email index - for unique lookups (already has UNIQUE constraint, but explicit index helps)
  console.log("✓ Creating index on email...");
  db.exec(`CREATE INDEX idx_email ON candidates(email)`);

  console.log("\n✅ All indexes created successfully!\n");

  // Analyze the database to update statistics
  console.log("📊 Analyzing database for query optimization...");
  db.exec("ANALYZE");

  // Show index information
  console.log("\n📋 Index Summary:");
  const indexes = db
    .prepare(`
      SELECT 
        name,
        tbl_name,
        sql
      FROM sqlite_master 
      WHERE type='index' 
      AND name LIKE 'idx_%'
      ORDER BY name
    `)
    .all() as { name: string; tbl_name: string; sql: string }[];

  indexes.forEach(idx => {
    console.log(`\n   ${idx.name}`);
    console.log(`   Table: ${idx.tbl_name}`);
    console.log(`   SQL: ${idx.sql}`);
  });

  // Show database statistics
  console.log("\n📈 Database Statistics:");
  const stats = db.prepare("SELECT COUNT(*) as count FROM candidates").get() as { count: number };
  console.log(`   Total candidates: ${stats.count}`);

  const dbSize = db.prepare("SELECT page_count * page_size as size FROM pragma_page_count(), pragma_page_size()").get() as { size: number };
  console.log(`   Database size: ${(dbSize.size / 1024).toFixed(2)} KB`);

  console.log("\n🎯 Performance Tips:");
  console.log("   - Queries filtering by country, salary, or experience will be 10-100x faster");
  console.log("   - Composite index optimizes multi-filter queries");
  console.log("   - Run ANALYZE periodically to keep statistics up to date");
  console.log("   - For 10k+ candidates, consider adding FTS5 for full-text search");

  console.log("\n✨ Done! Your database is now optimized for performance.\n");

} catch (error) {
  console.error("❌ Error adding indexes:", error);
  process.exit(1);
} finally {
  db.close();
}

