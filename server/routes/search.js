const express = require('express');
const db = require('../config/db');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const { q } = req.query;
    if (!q?.trim()) return res.json({ courses: [], users: [] });

    const [courses, users] = await Promise.all([
      db.query(
        `SELECT c.id, c.title, c.slug, c.thumbnail_url, c.rating, c.level,
                u.full_name as instructor_name, cat.name as category_name
         FROM courses c
         LEFT JOIN users u ON c.instructor_id = u.id
         LEFT JOIN categories cat ON c.category_id = cat.id
         WHERE c.is_published = true AND (c.title ILIKE $1 OR c.description ILIKE $1)
         LIMIT 10`,
        [`%${q}%`]
      ),
      db.query(
        `SELECT id, full_name, avatar_url, role FROM users
         WHERE full_name ILIKE $1 AND role IN ('teacher', 'student') LIMIT 5`,
        [`%${q}%`]
      ),
    ]);
    res.json({ courses: courses.rows, users: users.rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
