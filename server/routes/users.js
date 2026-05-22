const express = require('express');
const db = require('../config/db');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

router.put('/profile', authenticate, async (req, res) => {
  try {
    const { full_name, bio, avatar_url, theme } = req.body;
    const result = await db.query(
      `UPDATE users SET
        full_name = COALESCE($1, full_name),
        bio = COALESCE($2, bio),
        avatar_url = COALESCE($3, avatar_url),
        theme = COALESCE($4, theme),
        updated_at = NOW()
       WHERE id = $5
       RETURNING id, email, full_name, avatar_url, role, bio, xp, streak, theme`,
      [full_name, bio, avatar_url, theme, req.user.id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id/public', async (req, res) => {
  try {
    const result = await db.query(
      'SELECT id, full_name, avatar_url, bio, xp, streak, role, created_at FROM users WHERE id = $1',
      [req.params.id]
    );
    if (!result.rows.length) return res.status(404).json({ error: 'User not found' });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
