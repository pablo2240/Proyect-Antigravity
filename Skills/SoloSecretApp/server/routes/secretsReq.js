const express = require('express');
const router = express.Router();
const pool = require('../db');
const authenticateToken = require('../authMiddleware');

// Get Feed
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.execute(`
      SELECT s.id, s.content, s.bg_color, s.created_at, 
      (SELECT COUNT(*) FROM reactions WHERE secret_id = s.id) as reaction_count,
      (SELECT COUNT(*) FROM comments WHERE secret_id = s.id) as comment_count,
      (
        SELECT JSON_ARRAYAGG(JSON_OBJECT('emoji', emoji_type, 'count', c))
        FROM (
            SELECT emoji_type, COUNT(*) as c 
            FROM reactions WHERE secret_id = s.id 
            GROUP BY emoji_type
        ) as sub
      ) as reactions_detail
      FROM secrets s 
      ORDER BY s.created_at DESC
      LIMIT 50
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Create Secret
router.post('/', authenticateToken, async (req, res) => {
  const { content, bg_color } = req.body;
  if (!content || content.length < 10 || content.length > 500) {
    return res.status(400).json({ message: 'Content must be between 10 and 500 characters' });
  }

  try {
    await pool.execute('INSERT INTO secrets (user_id, content, bg_color) VALUES (?, ?, ?)', 
      [req.user.id, content, bg_color || '#1E1E1E']);
    res.status(201).json({ message: 'Secret created' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Delete Secret
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const [result] = await pool.execute('DELETE FROM secrets WHERE id = ? AND user_id = ?', [req.params.id, req.user.id]);
    if (result.affectedRows === 0) return res.status(403).json({ message: 'Not authorized or not found' });
    res.json({ message: 'Secret deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
