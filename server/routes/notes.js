const express = require('express');
const db = require('../config/db');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

router.get('/', authenticate, async (req, res) => {
  try {
    const { course_id } = req.query;
    let query = `SELECT n.*, c.title as course_title, l.title as lesson_title
                 FROM notes n
                 LEFT JOIN courses c ON n.course_id = c.id
                 LEFT JOIN lessons l ON n.lesson_id = l.id
                 WHERE n.user_id = $1`;
    const params = [req.user.id];
    if (course_id) { query += ' AND n.course_id = $2'; params.push(course_id); }
    query += ' ORDER BY n.updated_at DESC';
    const result = await db.query(query, params);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', authenticate, async (req, res) => {
  try {
    const { course_id, lesson_id, content, timestamp_seconds } = req.body;
    const result = await db.query(
      `INSERT INTO notes (user_id, course_id, lesson_id, content, timestamp_seconds)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [req.user.id, course_id, lesson_id, content, timestamp_seconds]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/:id', authenticate, async (req, res) => {
  try {
    const { content } = req.body;
    const result = await db.query(
      'UPDATE notes SET content = $1, updated_at = NOW() WHERE id = $2 AND user_id = $3 RETURNING *',
      [content, req.params.id, req.user.id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/:id', authenticate, async (req, res) => {
  try {
    await db.query('DELETE FROM notes WHERE id = $1 AND user_id = $2', [req.params.id, req.user.id]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
