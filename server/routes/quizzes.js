const express = require('express');
const db = require('../config/db');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

router.get('/course/:courseId', async (req, res) => {
  try {
    const result = await db.query(
      'SELECT id, title, passing_score, xp_reward, created_at FROM quizzes WHERE course_id = $1',
      [req.params.courseId]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', authenticate, async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM quizzes WHERE id = $1', [req.params.id]);
    if (!result.rows.length) return res.status(404).json({ error: 'Quiz not found' });
    const quiz = result.rows[0];
    const questions = quiz.questions.map(({ correct, ...q }) => q);
    res.json({ ...quiz, questions });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/:id/submit', authenticate, async (req, res) => {
  try {
    const { answers } = req.body;
    const quiz = await db.query('SELECT * FROM quizzes WHERE id = $1', [req.params.id]);
    if (!quiz.rows.length) return res.status(404).json({ error: 'Quiz not found' });

    const questions = quiz.rows[0].questions;
    let correct = 0;
    questions.forEach((q, i) => {
      if (answers[i] === q.correct) correct++;
    });
    const score = Math.round((correct / questions.length) * 100);
    const passed = score >= quiz.rows[0].passing_score;

    await db.query(
      'INSERT INTO quiz_attempts (user_id, quiz_id, score, passed, answers) VALUES ($1, $2, $3, $4, $5)',
      [req.user.id, req.params.id, score, passed, JSON.stringify(answers)]
    );

    if (passed) {
      await db.query('UPDATE users SET xp = xp + $1 WHERE id = $2', [quiz.rows[0].xp_reward, req.user.id]);
    }

    res.json({ score, passed, correct, total: questions.length, xp_earned: passed ? quiz.rows[0].xp_reward : 0 });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
