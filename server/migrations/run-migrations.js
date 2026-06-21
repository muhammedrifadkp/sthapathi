const fs = require('fs');
const path = require('path');
const db = require('../config/db');

async function runMigrations() {
  try {
    // Create migrations table if it doesn't exist
    await db.execute(`
      CREATE TABLE IF NOT EXISTS migrations (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        batch INT NOT NULL,
        migration_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        UNIQUE KEY unique_name (name)
      )
    `);

    // Get list of already run migrations
    const [completedMigrations] = await db.execute('SELECT name FROM migrations ORDER BY id');
    const completedNames = completedMigrations.map(m => m.name);

    // Get all migration files
    const migrationsDir = path.join(__dirname);
    const migrationFiles = fs.readdirSync(migrationsDir)
      .filter(file => file.endsWith('.sql') && file !== '001_create_migration_table.sql')
      .sort();

    let batch = 1;
    // Get the latest batch number
    const [latestBatchResult] = await db.execute('SELECT MAX(batch) as max_batch FROM migrations');
    if (latestBatchResult[0].max_batch) {
      batch = latestBatchResult[0].max_batch + 1;
    }

    console.log(`Running migrations batch ${batch}...`);

    // Run pending migrations
    for (const file of migrationFiles) {
      if (!completedNames.includes(file)) {
        console.log(`Running migration: ${file}`);
        const filePath = path.join(migrationsDir, file);
        const sql = fs.readFileSync(filePath, 'utf8');
        
        // Run the migration
        await db.execute(sql);
        
        // Record that this migration was run
        await db.execute(
          'INSERT INTO migrations (name, batch) VALUES (?, ?)',
          [file, batch]
        );
        
        console.log(`Completed migration: ${file}`);
      }
    }

    console.log('All migrations completed!');
    process.exit(0);
  } catch (error) {
    console.error('Migration error:', error);
    process.exit(1);
  }
}

runMigrations();