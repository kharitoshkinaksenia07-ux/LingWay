const router = require('express').Router();
const db = require('../db');
const { authRequired } = require('../middleware/auth');

// GET /api/progress — общая статистика
router.get('/', authRequired, (req, res) => {
  const totals = db.prepare(`
    SELECT
      COUNT(*) AS studied_words,
      SUM(correct_count) AS total_correct,
      SUM(wrong_count) AS total_wrong
    FROM user_progress WHERE user_id = ?
  `).get(req.user.id);

  const lessonsDone = db.prepare(
    'SELECT COUNT(*) AS cnt, AVG(score) AS avg_score FROM lesson_completions WHERE user_id = ?'
  ).get(req.user.id);

  const allWords = db.prepare('SELECT COUNT(*) AS cnt FROM words').get();

  // Прогресс по категориям
  const byCategory = db.prepare(`
    SELECT c.slug, c.title,
           COUNT(p.id) AS studied,
           (SELECT COUNT(*) FROM words w2 WHERE w2.category_id = c.id) AS total
    FROM categories c
    LEFT JOIN words w ON w.category_id = c.id
    LEFT JOIN user_progress p ON p.word_id = w.id AND p.user_id = ?
    GROUP BY c.id
  `).all(req.user.id);

  res.json({
    studiedWords: totals.studied_words || 0,
    totalWords: allWords.cnt,
    correctAnswers: totals.total_correct || 0,
    wrongAnswers: totals.total_wrong || 0,
    accuracy: totals.total_correct
      ? Math.round((totals.total_correct / (totals.total_correct + totals.total_wrong)) * 100)
      : 0,
    lessonsCompleted: lessonsDone.cnt,
    averageScore: lessonsDone.avg_score ? Math.round(lessonsDone.avg_score) : 0,
    byCategory,
  });
});

// GET /api/progress/words — какие слова учил
router.get('/words', authRequired, (req, res) => {
  const rows = db.prepare(`
    SELECT w.*, p.correct_count, p.wrong_count, p.last_reviewed
    FROM user_progress p
    JOIN words w ON w.id = p.word_id
    WHERE p.user_id = ?
    ORDER BY p.last_reviewed DESC
  `).all(req.user.id);
  res.json(rows);
});

module.exports = router;