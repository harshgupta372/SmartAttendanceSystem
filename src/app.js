const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const multer = require('multer');
const fs = require('fs');
const path = require('path');
const moment = require('moment');
const { v4: uuid } = require('uuid');

// Forwards errors from async handlers to the error middleware.
const route = (handler) => (req, res, next) => handler(req, res, next).catch(next);

function createApp({ db, jwtSecret, uploadDir = 'uploads' }) {
  if (!jwtSecret) throw new Error('JWT_SECRET is required');
  fs.mkdirSync(uploadDir, { recursive: true });

  const app = express();
  app.use(cors());
  app.use(express.json());

  const photo = multer({
    storage: multer.diskStorage({
      destination: uploadDir,
      filename: (req, file, cb) => cb(null, `${uuid()}${file.mimetype === 'image/png' ? '.png' : '.jpg'}`),
    }),
    limits: { fileSize: 2 * 1024 * 1024 },
    fileFilter: (req, file, cb) => cb(null, ['image/png', 'image/jpeg'].includes(file.mimetype)),
  }).single('photo');

  const authenticate = (req, res, next) => {
    const token = (req.headers.authorization || '').split(' ')[1];
    if (!token) return res.status(401).json({ error: 'Access token required' });
    try {
      req.user = jwt.verify(token, jwtSecret);
      return next();
    } catch {
      return res.status(403).json({ error: 'Invalid token' });
    }
  };
  const adminOnly = (req, res, next) =>
    (req.user.role === 'admin' ? next() : res.status(403).json({ error: 'Admins only' }));

  const findStudent = (req, column, value) =>
    db.get(`SELECT * FROM students WHERE ${column} = ? AND school_id = ?`, [value, req.user.school_id]);

  app.post('/api/login', route(async (req, res) => {
    const { username, password } = req.body;
    const user = await db.get('SELECT * FROM users WHERE username = ?', [username]);
    if (!user || !(await bcrypt.compare(String(password || ''), user.password))) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    const claims = { id: user.id, username: user.username, role: user.role, school_id: user.school_id };
    return res.json({ token: jwt.sign(claims, jwtSecret, { expiresIn: '8h' }), user: claims });
  }));

  app.use('/api', authenticate);

  app.get('/api/students', route(async (req, res) => {
    res.json(await db.all('SELECT * FROM students WHERE school_id = ? ORDER BY class, section, name',
      [req.user.school_id]));
  }));

  const studentFields = (body) =>
    ['roll_number', 'name', 'class', 'section', 'rfid_tag', 'parent_contact']
      .map((key) => String(body[key] || '').trim() || null);

  const saveStudent = async (res, work) => {
    try {
      await work();
    } catch (err) {
      if (err.code !== 'SQLITE_CONSTRAINT') throw err;
      res.status(409).json({ error: 'Roll number already exists' });
    }
  };

  app.post('/api/students', adminOnly, photo, route(async (req, res) => {
    const [roll, name, klass, section, rfid, parent] = studentFields(req.body);
    if (!roll || !name || !klass) return res.status(400).json({ error: 'Roll number, name and class are required' });
    const id = uuid();
    return saveStudent(res, async () => {
      await db.run(`INSERT INTO students (id, roll_number, name, class, section, rfid_tag, parent_contact, school_id, photo_path)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [id, roll, name, klass, section, rfid, parent, req.user.school_id, req.file ? req.file.path : null]);
      res.status(201).json({ message: 'Student added successfully', id });
    });
  }));

  app.put('/api/students/:id', adminOnly, route(async (req, res) => {
    const [roll, name, klass, section, rfid, parent] = studentFields(req.body);
    if (!roll || !name || !klass) return res.status(400).json({ error: 'Roll number, name and class are required' });
    return saveStudent(res, async () => {
      const { changes } = await db.run(`UPDATE students SET roll_number = ?, name = ?, class = ?, section = ?,
        rfid_tag = ?, parent_contact = ? WHERE id = ? AND school_id = ?`,
        [roll, name, klass, section, rfid, parent, req.params.id, req.user.school_id]);
      if (!changes) return res.status(404).json({ error: 'Student not found' });
      return res.json({ message: 'Student updated' });
    });
  }));

  app.delete('/api/students/:id', adminOnly, route(async (req, res) => {
    const student = await findStudent(req, 'id', req.params.id);
    if (!student) return res.status(404).json({ error: 'Student not found' });
    await db.run('DELETE FROM attendance WHERE student_id = ?', [student.id]);
    await db.run('DELETE FROM students WHERE id = ?', [student.id]);
    if (student.photo_path) fs.rmSync(student.photo_path, { force: true });
    return res.json({ message: 'Student deleted' });
  }));

  app.post('/api/attendance', route(async (req, res) => {
    const { student_id: studentId, status, method } = req.body;
    if (!['present', 'absent'].includes(status) || !['manual', 'facial', 'rfid'].includes(method)) {
      return res.status(400).json({ error: 'Invalid status or method' });
    }
    if (!(await findStudent(req, 'id', studentId))) return res.status(404).json({ error: 'Student not found' });

    // One row per student per day; marking again corrects it.
    const timeIn = status === 'present' ? moment().format('HH:mm:ss') : null;
    await db.run(`INSERT INTO attendance (id, student_id, date, time_in, status, method, marked_by)
      VALUES (?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT (student_id, date) DO UPDATE SET status = excluded.status, method = excluded.method,
        marked_by = excluded.marked_by,
        time_in = CASE WHEN excluded.status = 'present' THEN COALESCE(attendance.time_in, excluded.time_in) END`,
      [uuid(), studentId, moment().format('YYYY-MM-DD'), timeIn, status, method, req.user.id]);
    return res.json({ message: 'Attendance marked successfully' });
  }));

  app.post('/api/rfid-scan', route(async (req, res) => {
    const tag = String(req.body.rfid_tag || '').trim();
    if (!tag) return res.status(400).json({ error: 'RFID tag is required' });
    const student = await findStudent(req, 'rfid_tag', tag);
    if (!student) return res.json({ success: false, message: 'RFID tag not found' });

    const attendance = { date: moment().format('YYYY-MM-DD'), time_in: moment().format('HH:mm:ss'), status: 'present', method: 'rfid' };
    const { changes } = await db.run(`INSERT OR IGNORE INTO attendance (id, student_id, date, time_in, status, method, marked_by)
      VALUES (?, ?, ?, ?, 'present', 'rfid', ?)`, [uuid(), student.id, attendance.date, attendance.time_in, req.user.id]);
    if (!changes) return res.json({ success: false, message: `Attendance already marked for ${student.name} today`, student });
    return res.json({ success: true, message: `Attendance marked successfully for ${student.name}`, student, attendance });
  }));

  app.get('/api/attendance/:date', route(async (req, res) => {
    res.json(await db.all(`SELECT a.*, s.name, s.roll_number, s.class, s.section FROM attendance a
      JOIN students s ON a.student_id = s.id WHERE a.date = ? AND s.school_id = ?
      ORDER BY s.class, s.section, s.name`, [req.params.date, req.user.school_id]));
  }));

  app.get('/api/stats', route(async (req, res) => {
    const school = req.user.school_id;
    const present = `FROM attendance a JOIN students s ON s.id = a.student_id WHERE a.status = 'present' AND s.school_id = ?`;
    const { total } = await db.get('SELECT COUNT(*) AS total FROM students WHERE school_id = ?', [school]);
    const { count } = await db.get(`SELECT COUNT(*) AS count ${present} AND a.date = ?`, [school, moment().format('YYYY-MM-DD')]);
    const week = await db.get(`SELECT AVG(n) AS avg FROM (SELECT COUNT(*) AS n ${present} AND a.date >= ? GROUP BY a.date)`,
      [school, moment().startOf('week').format('YYYY-MM-DD')]);
    res.json({
      totalStudents: total,
      presentToday: count,
      absentToday: total - count,
      weeklyAverage: Math.round(week.avg || 0),
      attendanceRate: total ? Math.round((count / total) * 100) : 0,
    });
  }));

  app.use('/api', (req, res) => res.status(404).json({ error: 'Not found' }));

  if (process.env.NODE_ENV === 'production') {
    const build = path.join(__dirname, '../client/build');
    app.use(express.static(build));
    app.get('*', (req, res) => res.sendFile(path.join(build, 'index.html')));
  }

  app.use((err, req, res, next) => {
    console.error(err);
    res.status(err instanceof multer.MulterError ? 400 : 500).json({ error: 'Request failed' });
  });

  return app;
}

module.exports = { createApp };
