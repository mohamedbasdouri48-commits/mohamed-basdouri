const express = require('express');
const db = require('../config/db');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

router.get('/', authenticate, async (req, res) => {
  try {
    const result = await db.query(
      `SELECT cert.*, c.title as course_title, c.thumbnail_url, u.full_name
       FROM certificates cert
       JOIN courses c ON cert.course_id = c.id
       JOIN users u ON cert.user_id = u.id
       WHERE cert.user_id = $1 ORDER BY cert.issued_at DESC`,
      [req.user.id]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/verify/:code', async (req, res) => {
  try {
    const result = await db.query(
      `SELECT cert.*, c.title as course_title, u.full_name, u.email
       FROM certificates cert
       JOIN courses c ON cert.course_id = c.id
       JOIN users u ON cert.user_id = u.id
       WHERE cert.certificate_code = $1`,
      [req.params.code]
    );
    if (!result.rows.length) return res.status(404).json({ error: 'Certificate not found', valid: false });
    res.json({ valid: true, certificate: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
