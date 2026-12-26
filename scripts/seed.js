// Adds made-up students for a demo. Run after the server has created the school.
require('dotenv').config();
const { v4: uuid } = require('uuid');
const { openDatabase } = require('../src/db');
const { ensureAdmin } = require('../src/users');

const NAMES = ['Arjun Patel', 'Priya Sharma', 'Ravi Kumar', 'Anita Singh', 'Deepak Gupta', 'Kavya Reddy',
  'Rohit Verma', 'Meera Joshi', 'Amit Yadav', 'Pooja Agarwal', 'Suresh Nair', 'Sneha Gupta'];

(async () => {
  const db = await openDatabase(process.env.DB_PATH || './attendance.db');
  await ensureAdmin(db, process.env);
  const { id: school } = await db.get('SELECT id FROM schools');
  for (const [i, name] of NAMES.entries()) {
    const klass = String(3 + (i % 3));
    await db.run(`INSERT OR IGNORE INTO students (id, roll_number, name, class, section, school_id, rfid_tag)
      VALUES (?, ?, ?, ?, 'A', ?, ?)`, [uuid(), `${klass}A${100 + i}`, name, klass, school, `DEMO${100 + i}`]);
  }
  console.log(`Seeded ${NAMES.length} demo students`);
  await db.close();
})().catch((err) => { console.error(err.message); process.exit(1); });
