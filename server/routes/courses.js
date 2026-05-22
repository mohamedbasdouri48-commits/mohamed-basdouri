const express = require('express');
const db = require('../config/db');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const { category, level, search, limit = 20, offset = 0 } = req.query;
    let query = `
      SELECT c.*, u.full_name as instructor_name, u.avatar_url as instructor_avatar,
             cat.name as category_name, cat.slug as category_slug, cat.color as category_color
      FROM courses c
      LEFT JOIN users u ON c.instructor_id = u.id
      LEFT JOIN categories cat ON c.category_id = cat.id
      WHERE c.is_published = true`;
    const params = [];
    let idx = 1;

    if (category) { query += ` AND cat.slug = $${idx++}`; params.push(category); }
    if (level) { query += ` AND c.level = $${idx++}`; params.push(level); }
    if (search) {
      query += ` AND (c.title ILIKE $${idx} OR c.description ILIKE $${idx})`;
      params.push(`%${search}%`);
      idx++;
    }
    query += ` ORDER BY c.rating DESC, c.enrollment_count DESC LIMIT $${idx++} OFFSET $${idx}`;
    params.push(limit, offset);

    const result = await db.query(query, params);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/user/enrolled', authenticate, async (req, res) => {
  try {
    const result = await db.query(
      `SELECT c.*, e.progress_percent, e.enrolled_at,
              u.full_name as instructor_name
       FROM enrollments e
       JOIN courses c ON e.course_id = c.id
       LEFT JOIN users u ON c.instructor_id = u.id
       WHERE e.user_id = $1 ORDER BY e.enrolled_at DESC`,
      [req.user.id]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/teacher/mine', authenticate, authorize('teacher', 'admin'), async (req, res) => {
  try {
    const result = await db.query(
      'SELECT * FROM courses WHERE instructor_id = $1 ORDER BY created_at DESC',
      [req.user.id]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:slug', async (req, res) => {
  try {
    const course = await db.query(
      `SELECT c.*, u.full_name as instructor_name, u.avatar_url as instructor_avatar, u.bio as instructor_bio,
              cat.name as category_name, cat.slug as category_slug
       FROM courses c
       LEFT JOIN users u ON c.instructor_id = u.id
       LEFT JOIN categories cat ON c.category_id = cat.id
       WHERE c.slug = $1`,
      [req.params.slug]
    );
    if (!course.rows.length) return res.status(404).json({ error: 'Course not found' });

    const lessons = await db.query(
      'SELECT * FROM lessons WHERE course_id = $1 ORDER BY order_index',
      [course.rows[0].id]
    );
    res.json({ ...course.rows[0], lessons: lessons.rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/:id/enroll', authenticate, async (req, res) => {
  try {
    const result = await db.query(
      `INSERT INTO enrollments (user_id, course_id) VALUES ($1, $2)
       ON CONFLICT (user_id, course_id) DO NOTHING RETURNING *`,
      [req.user.id, req.params.id]
    );
    await db.query(
      'UPDATE courses SET enrollment_count = enrollment_count + 1 WHERE id = $1',
      [req.params.id]
    );
    res.status(201).json(result.rows[0] || { message: 'Already enrolled' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', authenticate, authorize('teacher', 'admin'), async (req, res) => {
  try {
    const { title, slug, description, category_id, level, thumbnail_url, price } = req.body;
    const result = await db.query(
      `INSERT INTO courses (title, slug, description, instructor_id, category_id, level, thumbnail_url, price, is_published)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, false) RETURNING *`,
      [title, slug, description, req.user.id, category_id, level || 'beginner', thumbnail_url, price || 0]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
