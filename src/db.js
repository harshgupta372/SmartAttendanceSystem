const sqlite3 = require('sqlite3');

const SCHEMA = `
  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY, username TEXT UNIQUE NOT NULL, password TEXT NOT NULL,
    role TEXT NOT NULL, school_id TEXT NOT NULL, profile_picture TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP);
  CREATE TABLE IF NOT EXISTS schools (
    id TEXT PRIMARY KEY, name TEXT NOT NULL, address TEXT, contact_person TEXT, phone TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP);
  CREATE TABLE IF NOT EXISTS students (
    id TEXT PRIMARY KEY, roll_number TEXT UNIQUE NOT NULL, name TEXT NOT NULL, class TEXT NOT NULL,
    section TEXT, school_id TEXT NOT NULL REFERENCES schools (id), rfid_tag TEXT, photo_path TEXT,
    parent_contact TEXT, created_at DATETIME DEFAULT CURRENT_TIMESTAMP);
  CREATE TABLE IF NOT EXISTS attendance (
    id TEXT PRIMARY KEY, student_id TEXT NOT NULL REFERENCES students (id), date DATE NOT NULL,
    time_in TIME, time_out TIME, status TEXT NOT NULL, method TEXT NOT NULL,
    marked_by TEXT REFERENCES users (id), created_at DATETIME DEFAULT CURRENT_TIMESTAMP);
  CREATE UNIQUE INDEX IF NOT EXISTS attendance_once_a_day ON attendance (student_id, date);
`;

// Promise wrapper around the callback-based sqlite3 API.
async function openDatabase(file) {
  const raw = await new Promise((resolve, reject) => {
    const db = new sqlite3.Database(file, (err) => (err ? reject(err) : resolve(db)));
  });
  const db = {
    exec: (sql) => new Promise((res, rej) => raw.exec(sql, (e) => (e ? rej(e) : res()))),
    run: (sql, params = []) => new Promise((res, rej) =>
      raw.run(sql, params, function done(e) { return e ? rej(e) : res({ changes: this.changes }); })),
    get: (sql, params = []) => new Promise((res, rej) => raw.get(sql, params, (e, row) => (e ? rej(e) : res(row)))),
    all: (sql, params = []) => new Promise((res, rej) => raw.all(sql, params, (e, rows) => (e ? rej(e) : res(rows)))),
    close: () => new Promise((res, rej) => raw.close((e) => (e ? rej(e) : res()))),
  };
  await db.exec(SCHEMA);
  return db;
}

module.exports = { openDatabase };
