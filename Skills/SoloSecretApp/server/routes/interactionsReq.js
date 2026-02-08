const express = require('express');
const router = express.Router();
const pool = require('../db');
const authenticateToken = require('../authMiddleware');

// React to Secret
router.post('/:id/react', authenticateToken, async (req, res) => {
  const { emoji_type } = req.body;
  const secretId = req.params.id;
  const userId = req.user.id;
  
  const validEmojis = ['💙','👍','💪','😢','😅','🔥'];
  if (!validEmojis.includes(emoji_type)) return res.status(400).json({ message: 'Invalid emoji' });

  try {
    // Toggle logic: Check if exists
    const [rows] = await pool.execute(
      'SELECT id FROM reactions WHERE secret_id = ? AND user_id = ? AND emoji_type = ?',
      [secretId, userId, emoji_type]
    );

    if (rows.length > 0) {
      // Remove reaction
      await pool.execute('DELETE FROM reactions WHERE id = ?', [rows[0].id]);
      res.json({ message: 'Reaction removed', added: false });
    } else {
      // Add reaction
      await pool.execute('INSERT INTO reactions (secret_id, user_id, emoji_type) VALUES (?, ?, ?)',
        [secretId, userId, emoji_type]);
      res.json({ message: 'Reaction added', added: true });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add Comment
router.post('/:id/comment', authenticateToken, async (req, res) => {
  const { content } = req.body;
  
  if (!content || content.length < 3) return res.status(400).json({ message: 'Comment too short' });
  
  try {
    await pool.execute('INSERT INTO comments (secret_id, user_id, content) VALUES (?, ?, ?)',
      [req.params.id, req.user.id, content]);
    res.status(201).json({ message: 'Comment added' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get Comments for a Secret
router.get('/:id/comments', async (req, res) => {
  try {
    const [rows] = await pool.execute(`
      SELECT c.id, c.content, c.created_at
      FROM comments c
      WHERE c.secret_id = ?
      ORDER BY c.created_at ASC
    `, [req.params.id]);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
