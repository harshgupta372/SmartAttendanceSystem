const { openDatabase } = require('./src/db');
const { ensureAdmin } = require('./src/users');
const { createApp } = require('./src/app');

async function main() {
  const db = await openDatabase(process.env.DB_PATH || './attendance.db');
  await ensureAdmin(db, process.env);
  const app = createApp({ db, jwtSecret: process.env.JWT_SECRET });
  const port = process.env.PORT || 5000;
  app.listen(port, '0.0.0.0', () => console.log(`Server running on port ${port}`));
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
