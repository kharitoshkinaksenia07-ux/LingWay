const Database = require('better-sqlite3');
const db = new Database('data.db');

db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

db.exec(`
-- 1. Роли и пользователи
CREATE TABLE IF NOT EXISTS roles (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  code TEXT UNIQUE NOT NULL, -- USER, ADMIN
  title TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  role_id INTEGER NOT NULL DEFAULT 1,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  name TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  password_changed_at DATETIME,
  session_version INTEGER DEFAULT 0,
  trip_purpose TEXT,
  destination TEXT,
  level TEXT,
  onboarded_at DATETIME,
  FOREIGN KEY (role_id) REFERENCES roles(id)
);

CREATE TABLE IF NOT EXISTS password_resets (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  token_hash TEXT UNIQUE NOT NULL,
  expires_at DATETIME NOT NULL,
  used_at DATETIME,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- 2. Курс и содержание
CREATE TABLE IF NOT EXISTS modules (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  icon TEXT NOT NULL,
  sort_order INTEGER UNIQUE NOT NULL,
  is_published BOOLEAN DEFAULT 1,
  archived_at DATETIME
);

CREATE TABLE IF NOT EXISTS lessons (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  module_id INTEGER NOT NULL,
  code TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  sort_order INTEGER NOT NULL,
  current_version INTEGER DEFAULT 1,
  duration_min INTEGER DEFAULT 20,
  is_published BOOLEAN DEFAULT 1,
  archived_at DATETIME,
  FOREIGN KEY (module_id) REFERENCES modules(id),
  UNIQUE(module_id, sort_order)
);

CREATE TABLE IF NOT EXISTS lesson_versions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  lesson_id INTEGER NOT NULL,
  version INTEGER NOT NULL,
  content TEXT NOT NULL, -- JSONB в SQLite храним как TEXT
  pass_percent REAL DEFAULT 80.0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  published_at DATETIME,
  FOREIGN KEY (lesson_id) REFERENCES lessons(id),
  UNIQUE(lesson_id, version)
);

-- 3. Задания
CREATE TABLE IF NOT EXISTS exercises (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  lesson_version_id INTEGER NOT NULL,
  type TEXT NOT NULL, -- TRANSLATION, CHOICE, ORDER, GAP
  prompt TEXT NOT NULL,
  answer_key TEXT NOT NULL, -- JSON
  points INTEGER DEFAULT 1,
  sort_order INTEGER NOT NULL,
  FOREIGN KEY (lesson_version_id) REFERENCES lesson_versions(id),
  UNIQUE(lesson_version_id, sort_order)
);

CREATE TABLE IF NOT EXISTS exercise_options (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  exercise_id INTEGER NOT NULL,
  text TEXT NOT NULL,
  sort_order INTEGER NOT NULL,
  is_correct BOOLEAN DEFAULT 0,
  FOREIGN KEY (exercise_id) REFERENCES exercises(id),
  UNIQUE(exercise_id, sort_order)
);

-- 4. Обучение и результаты
CREATE TABLE IF NOT EXISTS attempts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  lesson_version_id INTEGER NOT NULL,
  status TEXT DEFAULT 'IN_PROGRESS',
  score INTEGER,
  max_score INTEGER,
  started_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  submitted_at DATETIME,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (lesson_version_id) REFERENCES lesson_versions(id)
);

CREATE TABLE IF NOT EXISTS answers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  attempt_id INTEGER NOT NULL,
  exercise_id INTEGER NOT NULL,
  submitted_value TEXT NOT NULL, -- JSON
  is_correct BOOLEAN NOT NULL,
  earned_points INTEGER NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (attempt_id) REFERENCES attempts(id),
  FOREIGN KEY (exercise_id) REFERENCES exercises(id),
  UNIQUE(attempt_id, exercise_id)
);

CREATE TABLE IF NOT EXISTS lesson_progress (
  user_id INTEGER NOT NULL,
  lesson_id INTEGER NOT NULL,
  status TEXT DEFAULT 'NOT_STARTED',
  best_percent REAL DEFAULT 0.0,
  last_step TEXT,
  passed_version INTEGER,
  started_at DATETIME,
  completed_at DATETIME,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id, lesson_id),
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (lesson_id) REFERENCES lessons(id)
);

-- 5. Словарь
CREATE TABLE IF NOT EXISTS vocabulary_entries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  lesson_id INTEGER,
  kind TEXT NOT NULL, -- WORD или PHRASE
  en TEXT NOT NULL,
  ru TEXT NOT NULL,
  audio_url TEXT,
  situation_slug TEXT,
  is_active BOOLEAN DEFAULT 1,
  FOREIGN KEY (lesson_id) REFERENCES lessons(id)
);

CREATE TABLE IF NOT EXISTS user_vocabulary (
  user_id INTEGER NOT NULL,
  vocabulary_entry_id INTEGER NOT NULL,
  learned_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  next_review_at DATETIME,
  PRIMARY KEY (user_id, vocabulary_entry_id),
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (vocabulary_entry_id) REFERENCES vocabulary_entries(id)
);
`);

// Заполняем базовые роли (ИСПРАВЛЕНЫ КАВЫЧКИ)
db.prepare("INSERT OR IGNORE INTO roles (id, code, title) VALUES (1, 'USER', 'Пользователь')").run();
db.prepare("INSERT OR IGNORE INTO roles (id, code, title) VALUES (2, 'ADMIN', 'Администратор')").run();

module.exports = db;