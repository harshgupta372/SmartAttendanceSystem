const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const request = require('supertest');
const jwt = require('jsonwebtoken');
const { openDatabase } = require('../src/db');
const { ensureAdmin } = require('../src/users');
const { createApp } = require('../src/app');

async function setup() {
  const db = await openDatabase(':memory:');
  await ensureAdmin(db, { ADMIN_USERNAME: 'boss', ADMIN_PASSWORD: 'test-password-1' });
  const app = createApp({ db, jwtSecret: 's', uploadDir: fs.mkdtempSync(path.join(os.tmpdir(), 'up-')) });
  const login = await request(app).post('/api/login').send({ username: 'boss', password: 'test-password-1' });
  const auth = (r, token = login.body.token) => r.set('Authorization', `Bearer ${token}`);
  const teacher = jwt.sign({ id: 't', role: 'teacher', school_id: login.body.user.school_id }, 's');
  return { db, app, auth, teacher };
}

const student = { roll_number: '5A001', name: 'Test Student', class: '5', rfid_tag: 'TAG1' };

test('login rejects a wrong password and routes need a token', async () => {
  const { app } = await setup();
  assert.strictEqual((await request(app).post('/api/login').send({ username: 'boss', password: 'no' })).status, 401);
  assert.strictEqual((await request(app).get('/api/students')).status, 401);
});

test('only admins change students, and roll numbers are unique', async () => {
  const { app, auth, teacher } = await setup();
  assert.strictEqual((await auth(request(app).post('/api/students'), teacher).send(student)).status, 403);
  const added = await auth(request(app).post('/api/students')).send(student);
  assert.strictEqual(added.status, 201);
  assert.strictEqual((await auth(request(app).post('/api/students')).send(student)).status, 409);
  const url = `/api/students/${added.body.id}`;
  assert.strictEqual((await auth(request(app).put(url)).send({ ...student, name: 'New' })).status, 200);
  assert.strictEqual((await auth(request(app).delete(url))).status, 200);
});

test('attendance is recorded once per student per day', async () => {
  const { app, auth, db } = await setup();
  const { body } = await auth(request(app).post('/api/students')).send(student);
  const scan = () => auth(request(app).post('/api/rfid-scan')).send({ rfid_tag: 'TAG1' });
  assert.strictEqual((await scan()).body.success, true);
  assert.strictEqual((await scan()).body.success, false);
  await auth(request(app).post('/api/attendance')).send({ student_id: body.id, status: 'absent', method: 'manual' });
  assert.deepStrictEqual(await db.all('SELECT status, time_in FROM attendance'), [{ status: 'absent', time_in: null }]);
  assert.strictEqual((await auth(request(app).get('/api/stats'))).body.presentToday, 0);
});
