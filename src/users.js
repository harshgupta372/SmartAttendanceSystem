const bcrypt = require('bcryptjs');
const { v4: uuid } = require('uuid');

// Creates the school and first admin from environment variables, if there are no users yet.
async function ensureAdmin(db, { ADMIN_USERNAME, ADMIN_PASSWORD, SCHOOL_NAME = 'My School' }) {
  if (await db.get('SELECT 1 FROM users')) return;
  if (!ADMIN_USERNAME || !ADMIN_PASSWORD || ADMIN_PASSWORD.length < 10) {
    throw new Error('No users yet: set ADMIN_USERNAME and ADMIN_PASSWORD (10+ characters)');
  }
  const school = (await db.get('SELECT id FROM schools')) || { id: uuid() };
  await db.run('INSERT OR IGNORE INTO schools (id, name) VALUES (?, ?)', [school.id, SCHOOL_NAME]);
  await db.run('INSERT INTO users (id, username, password, role, school_id) VALUES (?, ?, ?, ?, ?)',
    [uuid(), ADMIN_USERNAME, await bcrypt.hash(ADMIN_PASSWORD, 12), 'admin', school.id]);
}

module.exports = { ensureAdmin };
