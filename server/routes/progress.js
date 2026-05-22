const express = require('express');
const db = require('../config/db');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

router.post('/lesson', authenticate, async (req, res) => {
  try {
    const { lesson_id, completed, watch_time_seconds } = req.body;
    await db.query(
      `INSERT INTO lesson_progress (user_id, lesson_id, completed, watch_time_seconds, completed_at)
       VALUES ($1, $2, $3, $4, CASE WHEN $3 THEN NOW() ELSE NULL END)
       ON CONFLICT (user_id, lesson_id) DO UPDATE SET
         completed = EXCLUDED.completed,
         watch_time_seconds = GREATEST(lesson_progress.watch_time_seconds, EXCLUDED.watch_time_seconds),
         completed_at = CASE WHEN EXCLUDED.completed THEN NOW() ELSE lesson_progress.completed_at END`,
      [req.user.id, lesson_id, completed, watch_time_seconds || 0]
    );

    const lesson = await db.query('SELECT course_id FROM lessons WHERE id = $1', [lesson_id]);
    if (!lesson.rows.length) return res.status(404).json({ error: 'Lesson not found' });

    const courseId = lesson.rows[0].course_id;
    const total = await db.query('SELECT COUNT(*) FROM lessons WHERE course_id = $1', [courseId]);
    const done = await db.query(
      `SELECT COUNT(*) FROM lesson_progress lp
       JOIN lessons l ON lp.lesson_id = l.id
       WHERE lp.user_id = $1 AND l.course_id = $2 AND lp.completed = true`,
      [req.user.id, courseId]
    );
    const percent = Math.round((done.rows[0].count / total.rows[0].count) * 100);

    await db.query(
      `UPDATE enrollments SET progress_percent = $1,
        completed_at = CASE WHEN $1 >= 100 THEN NOW() ELSE NULL END
       WHERE user_id = $2 AND course_id = $3`,
      [percent, req.user.id, courseId]
    );

    if (completed) {
      await db.query('UPDATE users SET xp = xp + 10 WHERE id = $1', [req.user.id]);
    }

    if (percent >= 100) {
      const code = `NEX-${Date.now().toString(36).toUpperCase()}`;
      await db.query(
        `INSERT INTO certificates (user_id, course_id, certificate_code)
         VALUES ($1, $2, $3) ON CONFLICT (user_id, course_id) DO NOTHING`,
        [req.user.id, courseId, code]
      );
      await db.query('UPDATE users SET xp = xp + 100 WHERE id = $1', [req.user.id]);
    }

    res.json({ progress_percent: percent });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/course/:courseId', authenticate, async (req, res) => {
  try {
    const result = await db.query(
      `SELECT lp.*, l.title, l.order_index FROM lesson_progress lp
       JOIN lessons l ON lp.lesson_id = l.id
       WHERE lp.user_id = $1 AND l.course_id = $2`,
      [req.user.id, req.params.courseId]
    );
    const enrollment = await db.query(
      'SELECT progress_percent FROM enrollments WHERE user_id = $1 AND course_id = $2',
      [req.user.id, req.params.courseId]
    );
    res.json({
      lessons: result.rows,
      progress_percent: enrollment.rows[0]?.progress_percent || 0,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
