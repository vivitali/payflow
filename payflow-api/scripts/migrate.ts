/* eslint-disable no-console */
import 'dotenv/config';
import path from 'path';
import fs from 'fs';
import { Pool } from 'pg';

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 5432,
  database: process.env.DB_NAME || 'payflow_development',
  user: process.env.DB_USER || 'payflow_user',
  password: process.env.DB_PASSWORD || 'payflow_password',
});

async function ensureMigrationsTable(client: Pool): Promise<void> {
  await client.query(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      id SERIAL PRIMARY KEY,
      filename VARCHAR(255) UNIQUE NOT NULL,
      applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);
}

async function getAppliedMigrations(client: Pool): Promise<Set<string>> {
  const result = await client.query<{ filename: string }>(
    'SELECT filename FROM schema_migrations ORDER BY applied_at',
  );
  return new Set(result.rows.map((row) => row.filename));
}

async function applyMigration(client: Pool, filename: string, sql: string): Promise<void> {
  const pgClient = await pool.connect();
  try {
    await pgClient.query('BEGIN');
    await pgClient.query(sql);
    await pgClient.query('INSERT INTO schema_migrations (filename) VALUES ($1)', [filename]);
    await pgClient.query('COMMIT');
    console.log(`  Applied: ${filename}`);
  } catch (error) {
    await pgClient.query('ROLLBACK');
    throw error;
  } finally {
    pgClient.release();
  }
}

async function migrate(): Promise<void> {
  const migrationsDir = path.join(__dirname, '..', 'migrations');

  if (!fs.existsSync(migrationsDir)) {
    console.error(`Migrations directory not found: ${migrationsDir}`);
    process.exit(1);
  }

  const migrationFiles = fs
    .readdirSync(migrationsDir)
    .filter((f) => f.endsWith('.sql'))
    .sort();

  if (migrationFiles.length === 0) {
    console.log('No migration files found.');
    return;
  }

  await ensureMigrationsTable(pool);
  const applied = await getAppliedMigrations(pool);

  const pending = migrationFiles.filter((f) => !applied.has(f));

  if (pending.length === 0) {
    console.log('All migrations are up to date.');
    return;
  }

  console.log(`Running ${pending.length} pending migration(s)...`);

  for (const filename of pending) {
    const filepath = path.join(migrationsDir, filename);
    const sql = fs.readFileSync(filepath, 'utf-8');
    await applyMigration(pool, filename, sql);
  }

  console.log('Migrations complete.');
}

migrate()
  .catch((err) => {
    console.error('Migration failed:', err);
    process.exit(1);
  })
  .finally(() => pool.end());
