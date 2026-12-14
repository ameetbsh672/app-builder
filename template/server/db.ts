import { DatabaseSync } from 'node:sqlite';
export const db = new DatabaseSync(process.env.DB_FILE ?? 'app.db');
db.exec(`
  PRAGMA foreign_keys = ON;
  CREATE TABLE IF NOT EXISTS items(id INTEGER PRIMARY KEY, name TEXT NOT NULL);
`);

// Local calendar date. toISOString() would give the UTC date, which is wrong for part of the day.
export const day = (daysAgo = 0) => new Date(Date.now() - daysAgo * 864e5).toLocaleDateString('sv');
