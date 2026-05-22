const express = require('express');
const db = require('../config/db');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const { period = 'all' } = req.query;
    const result = await db.query(
      `SELECT id, full_name, avatar_url, xp, streak, role,
              RANK() OVER (ORDER BY xp DESC) as rank
       FROM users WHERE role = 'student'
       ORDER BY xp DESC LIMIT 50`
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/stats', async (req, res) => {
  try {
    const [users, courses, enrollments] = await Promise.all([
      db.query('SELECT COUNT(*) FROM users'),
      db.query('SELECT COUNT(*) FROM courses WHERE is_published = true'),
      db.query('SELECT COUNT(*) FROM enrollments'),
    ]);
    res.json({
      total_users: parseInt(users.rows[0].count),
      total_courses: parseInt(courses.rows[0].count),
      total_enrollments: parseInt(enrollments.rows[0].count),
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
