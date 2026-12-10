const router = require('express').Router();
const db = require('../db');
const { authRequired } = require('../middleware/auth');

// GET /api/lessons
router.get('/', (req, res) => {
  const lessons = db.prepare(`
    SELECT l.*, c.slug AS category_slug, c.title AS category_title,
           (SELECT COUNT(*) FROM lesson_words lw WHERE lw.lesson_id = l.id) AS words_count
    FROM lessons l
    JOIN categories c ON c.id = l.category_id
  `).all();
  res.json(lessons);
});

// GET /api/lessons/:id (слова урока + прогресс, если авторизован)
router.get('/:id', authRequired, (req, res) => {
  const lesson = db.prepare(`
    SELECT l.*, c.slug AS category_slug, c.title AS category_title
    FROM lessons l JOIN categories c ON c.id = l.category_id
    WHERE l.id = ?
  `).get(req.params.id);
  if (!lesson) return res.status(404).json({ error: 'Урок не найден' });

  const words = db.prepare(`
    SELECT w.*, p.correct_count, p.wrong_count
    FROM lesson_words lw
    JOIN words w ON w.id = lw.word_id
    LEFT JOIN user_progress p ON p.word_id = w.id AND p.user_id = ?
    WHERE lw.lesson_id = ?
  `).all(req.user.id, lesson.id);

  res.json({ ...lesson, words });
});

module.exports = router;