import Database from 'better-sqlite3';
import path from 'path';

let db;

try {
  const dbPath = path.resolve(process.cwd(), 'database.db');
  db = new Database(dbPath);
  console.log('Connected to the SQLite database.');

  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL UNIQUE,
      password TEXT NOT NULL,
      role TEXT NOT NULL
    )
  `);
} catch (error) {
  console.error('Could not connect to the database.', error);
  // In a real app, you'd want to handle this more gracefully.
  // For this context, we'll let the app fail to start if the DB is not available.
  process.exit(1);
}

export default db;
