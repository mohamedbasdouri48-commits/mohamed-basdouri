const express = require('express');
const db = require('../config/db');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

router.get('/rooms', authenticate, async (req, res) => {
  try {
    const result = await db.query(
      `SELECT cr.*, COUNT(cm.id) as message_count
       FROM chat_rooms cr
       LEFT JOIN chat_messages cm ON cr.id = cm.room_id
       GROUP BY cr.id ORDER BY cr.is_global DESC, cr.created_at`
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/rooms/:roomId/messages', authenticate, async (req, res) => {
  try {
    const result = await db.query(
      `SELECT cm.*, u.full_name, u.avatar_url
       FROM chat_messages cm
       JOIN users u ON cm.user_id = u.id
       WHERE cm.room_id = $1 ORDER BY cm.created_at ASC LIMIT 100`,
      [req.params.roomId]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/rooms/:roomId/messages', authenticate, async (req, res) => {
  try {
    const { content } = req.body;
    const result = await db.query(
      `INSERT INTO chat_messages (room_id, user_id, content) VALUES ($1, $2, $3) RETURNING *`,
      [req.params.roomId, req.user.id, content]
    );
    const user = await db.query('SELECT full_name, avatar_url FROM users WHERE id = $1', [req.user.id]);
    res.status(201).json({ ...result.rows[0], ...user.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
