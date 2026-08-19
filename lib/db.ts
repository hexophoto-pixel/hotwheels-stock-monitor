import Database from 'better-sqlite3';
import fs from 'node:fs';
import path from 'node:path';

const dbPath = process.env.DATABASE_PATH || path.join(process.cwd(), 'data', 'hotwheels.db');
fs.mkdirSync(path.dirname(dbPath), { recursive: true });

declare global {
  var __hw_db: Database.Database | undefined;
}

export const db = global.__hw_db || new Database(dbPath);
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');
if (!global.__hw_db) global.__hw_db = db;

export function ensureSchema() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS records (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      network TEXT NOT NULL CHECK(network IN ('Alfamart','Alfamidi','Indomaret')),
      location TEXT NOT NULL,
      stock INTEGER NOT NULL DEFAULT 0,
      note TEXT DEFAULT '',
      recorded_at TEXT NOT NULL,
      custom_data TEXT NOT NULL DEFAULT '{}'
    );
    CREATE TABLE IF NOT EXISTS columns (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE,
      field_key TEXT NOT NULL UNIQUE,
      type TEXT NOT NULL DEFAULT 'text',
      created_at TEXT NOT NULL
    );
  `);
}
ensureSchema();
