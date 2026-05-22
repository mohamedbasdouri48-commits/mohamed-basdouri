const express = require('express');
const db = require('../config/db');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();
router.use(authenticate, authorize('admin'));

router.get('/dashboard', async (req, res) => {
  try {
    const [users, courses, enrollments, revenue] = await Promise.all([
      db.query(`SELECT role, COUNT(*) FROM users GROUP BY role`),
      db.query('SELECT COUNT(*) as total, SUM(CASE WHEN is_published THEN 1 ELSE 0 END) as published FROM courses'),
      db.query('SELECT COUNT(*) FROM enrollments'),
      db.query('SELECT SUM(price * enrollment_count) as estimated FROM courses'),
    ]);

    const recentUsers = await db.query(
      'SELECT id, full_name, email, role, created_at FROM users ORDER BY created_at DESC LIMIT 10'
    );
    const topCourses = await db.query(
      'SELECT title, enrollment_count, rating FROM courses ORDER BY enrollment_count DESC LIMIT 5'
    );

    res.json({
      users_by_role: users.rows,
      courses: courses.rows[0],
      total_enrollments: enrollments.rows[0].count,
      estimated_revenue: revenue.rows[0].estimated,
      recent_users: recentUsers.rows,
      top_courses: topCourses.rows,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/users', async (req, res) => {
  try {
    const result = await db.query(
      'SELECT id, email, full_name, role, xp, created_at FROM users ORDER BY created_at DESC'
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.patch('/users/:id/role', async (req, res) => {
  try {
    const { role } = req.body;
    const result = await db.query(
      'UPDATE users SET role = $1 WHERE id = $2 RETURNING id, email, full_name, role',
      [role, req.params.id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.patch('/courses/:id/publish', async (req, res) => {
  try {
    const { is_published } = req.body;
    const result = await db.query(
      'UPDATE courses SET is_published = $1 WHERE id = $2 RETURNING *',
      [is_published, req.params.id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
