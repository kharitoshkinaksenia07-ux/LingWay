const router = require('express').Router();
const db = require('../db');
const { authRequired } = require('../middleware/auth');

// POST /api/quiz/check
// body: { wordId, answer } — пользователь вводит перевод (рус)
router.post('/check', authRequired, (req, res) => {
  const { wordId, answer } = req.body;
  if (!wordId || answer == null) return res.status(400).json({ error: 'wordId и answer обязательны' });

  const word = db.prepare('SELECT * FROM words WHERE id = ?').get(wordId);
  if (!word) return res.status(404).json({ error: 'Слово не найдено' });

  const normalize = (s) => s.toString().trim().toLowerCase().replace(/ё/g, 'е');
  const isCorrect = normalize(answer) === normalize(word.russian);

  // Обновляем прогресс
  const existing = db.prepare('SELECT * FROM user_progress WHERE user_id = ? AND word_id = ?')
    .get(req.user.id, wordId);

  if (existing) {
    db.prepare(`
      UPDATE user_progress
      SET correct_count = correct_count + ?, wrong_count = wrong_count + ?, last_reviewed = CURRENT_TIMESTAMP
      WHERE id = ?
    `).run(isCorrect ? 1 : 0, isCorrect ? 0 : 1, existing.id);
  } else {
    db.prepare(`
      INSERT INTO user_progress (user_id, word_id, correct_count, wrong_count, last_reviewed)
      VALUES (?, ?, ?, ?, CURRENT_TIMESTAMP)
    `).run(req.user.id, wordId, isCorrect ? 1 : 0, isCorrect ? 0 : 1);
  }

  res.json({ correct: isCorrect, correctAnswer: isCorrect ? undefined : word.russian });
});

// POST /api/quiz/complete-lesson
// body: { lessonId, score }
router.post('/complete-lesson', authRequired, (req, res) => {
  const { lessonId, score } = req.body;
  if (!lessonId || score == null) return res.status(400).json({ error: 'lessonId и score обязательны' });

  db.prepare(`
    INSERT INTO lesson_completions (user_id, lesson_id, score) VALUES (?, ?, ?)
  `).run(req.user.id, lessonId, score);

  res.json({ ok: true });
});

module.exports = router;