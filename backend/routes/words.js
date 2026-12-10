const router = require('express').Router();
const db = require('../db');
const { authRequired } = require('../middleware/auth');

// GET /api/words/categories
router.get('/categories', (req, res) => {
  const cats = db.prepare(`
    SELECT c.*, COUNT(w.id) as words_count
    FROM categories c
    LEFT JOIN words w ON w.category_id = c.id
    GROUP BY c.id
  `).all();
  res.json(cats);
});

// GET /api/words?category=airport
router.get('/', (req, res) => {
  const { category } = req.query;
  let rows;
  if (category) {
    rows = db.prepare(`
      SELECT w.* FROM words w
      JOIN categories c ON c.id = w.category_id
      WHERE c.slug = ?
    `).all(category);
  } else {
    rows = db.prepare('SELECT * FROM words').all();
  }
  res.json(rows);
});

// GET /api/words/random?count=10&category=hotel
router.get('/random', authRequired, (req, res) => {
  const count = Math.min(parseInt(req.query.count) || 10, 50);
  const { category } = req.query;
  let rows;
  if (category) {
    rows = db.prepare(`
      SELECT w.* FROM words w
      JOIN categories c ON c.id = w.category_id
      WHERE c.slug = ?
      ORDER BY RANDOM() LIMIT ?
    `).all(category, count);
  } else {
    rows = db.prepare('SELECT * FROM words ORDER BY RANDOM() LIMIT ?').all(count);
  }
  res.json(rows);
});

// GET /api/words/:id
router.get('/:id', (req, res) => {
  const word = db.prepare('SELECT * FROM words WHERE id = ?').get(req.params.id);
  if (!word) return res.status(404).json({ error: 'Слово не найдено' });
  res.json(word);
});

module.exports = router;