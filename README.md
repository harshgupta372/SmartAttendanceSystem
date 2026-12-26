# Smart Attendance System

![CI](https://github.com/harshgupta372/SmartAttendanceSystem/actions/workflows/ci.yml/badge.svg)

A prototype attendance system for schools: React front end, Express API, SQLite.

- Manual, RFID-tag and in-browser face recognition (face-api.js) attendance
- Admin and teacher roles with JWT authentication
- Daily stats and CSV reports

## Run

```bash
npm install && npm run install-client
cp .env.example .env    # set JWT_SECRET and ADMIN_PASSWORD
npm run seed            # optional demo students
npm run dev             # http://localhost:3000
```

`npm test` runs the API tests.

## Limits

- Face data is matched and stored in the browser only, so it is not shared between devices.
- RFID is entered as text; no reader hardware is integrated.
- There is no screen for creating teacher accounts yet, and editing a student is API only.
