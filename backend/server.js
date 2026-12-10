require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const db = require('./db'); // Подключаем нашу базу данных

const app = express();

// --- Настройки Middleware ---
app.use(cors());
app.use(express.json());

// 1. Раздаем статические файлы из папки public (наш сайт)
app.use(express.static(path.join(__dirname, 'public')));

// --- Подключение API маршрутов ---
app.use('/api/auth', require('./routes/auth'));
app.use('/api/words', require('./routes/words'));
app.use('/api/lessons', require('./routes/lessons'));
app.use('/api/quiz', require('./routes/quiz'));
app.use('/api/progress', require('./routes/progress'));

// --- Дополнительные API для главной страницы ---

// API для получения модулей (с количеством уроков в каждом)
app.get('/api/modules', (req, res) => {
  try {
    const modules = db.prepare(`
      SELECT m.*, (SELECT COUNT(*) FROM lessons l WHERE l.module_id = m.id) as lessons_count 
      FROM modules m 
      ORDER BY m.sort_order ASC
    `).all();
    res.json(modules);
  } catch (err) {
    console.error('Ошибка при получении модулей:', err);
    res.status(500).json({ error: 'Ошибка сервера при получении модулей' });
  }
});

// Проверка работоспособности сервера
app.get('/api/health', (req, res) => {
  res.json({ ok: true, time: new Date().toISOString() });
});

// --- Обработка ошибок ---
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Внутренняя ошибка сервера' });
});

// --- Запуск сервера ---
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Сервер запущен: http://localhost:${PORT}`);
});