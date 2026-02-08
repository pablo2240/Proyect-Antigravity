const express = require('express');
const router = express.Router();
const pool = require('../db');
const authenticateToken = require('../authMiddleware');

// Get Profile
router.get('/me', authenticateToken, async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT id, email, display_name, avatar_url, created_at FROM users WHERE id = ?', [req.user.id]);
    if (!rows.length) return res.sendStatus(404);
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update Profile
router.put('/me', authenticateToken, async (req, res) => {
  const { display_name, avatar_url } = req.body;
  try {
    await pool.execute('UPDATE users SET display_name = ?, avatar_url = ? WHERE id = ?', [display_name, avatar_url, req.user.id]);
    res.json({ message: 'Profile updated' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get My Hilos (Secrets)
router.get('/my-hilos', authenticateToken, async (req, res) => {
  try {
    const [rows] = await pool.execute(`
      SELECT s.*, 
      (SELECT COUNT(*) FROM reactions WHERE secret_id = s.id) as reaction_count,
      (SELECT COUNT(*) FROM comments WHERE secret_id = s.id) as comment_count
      FROM secrets s 
      WHERE s.user_id = ? 
      ORDER BY s.created_at DESC
    `, [req.user.id]);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
