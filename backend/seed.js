const db = require('./db');

const categories = [
  { slug: 'airport', title: 'Аэропорт', icon: '✈️', description: 'Всё про перелёты и регистрацию' },
  { slug: 'hotel', title: 'Отель', icon: '🏨', description: 'Заселение, услуги, проблемы' },
  { slug: 'restaurant', title: 'Ресторан', icon: '🍽️', description: 'Заказ еды, оплата, меню' },
  { slug: 'transport', title: 'Транспорт', icon: '🚕', description: 'Такси, метро, автобусы' },
  { slug: 'shopping', title: 'Покупки', icon: '🛍️', description: 'Магазины, примерка, оплата' },
  { slug: 'emergency', title: 'Экстренные случаи', icon: '🚑', description: 'Помощь, полиция, аптека' },
];

const insertCat = db.prepare('INSERT OR IGNORE INTO categories (slug, title, description, icon) VALUES (?, ?, ?, ?)');
for (const c of categories) insertCat.run(c.slug, c.title, c.description, c.icon);

const words = {
  airport: [
    ['boarding pass', 'посадочный талон', '/ˈbɔːrdɪŋ pæs/', 'Here is your boarding pass.', 'Вот ваш посадочный талон.'],
    ['departure', 'вылет', '/dɪˈpɑːrtʃər/', 'Departure is at 5 PM.', 'Вылет в 5 вечера.'],
    ['arrival', 'прилёт', '/əˈraɪvəl/', 'The arrival gate is B12.', 'Выход на прилёт — B12.'],
    ['luggage', 'багаж', '/ˈlʌɡɪdʒ/', 'Where is my luggage?', 'Где мой багаж?'],
    ['customs', 'таможня', '/ˈkʌstəmz/', 'Go through customs.', 'Пройдите таможню.'],
    ['delay', 'задержка', '/dɪˈleɪ/', 'There is a flight delay.', 'Рейс задержан.'],
    ['gate', 'выход на посадку', '/ɡeɪt/', 'Gate 12 is on the left.', 'Выход 12 слева.'],
    ['passport', 'паспорт', '/ˈpæspɔːrt/', 'Show me your passport.', 'Покажите паспорт.'],
  ],
  hotel: [
    ['reservation', 'бронирование', '/ˌrezərˈveɪʃn/', 'I have a reservation.', 'У меня есть бронь.'],
    ['check-in', 'заселение', '/ˈtʃek ɪn/', 'Check-in is at 2 PM.', 'Заселение в 14:00.'],
    ['room service', 'обслуживание номеров', '/ruːm ˈsɜːrvɪs/', 'Can I order room service?', 'Можно заказать в номер?'],
    ['key card', 'ключ-карта', '/kiː kɑːrd/', 'I lost my key card.', 'Я потерял ключ-карту.'],
    ['towel', 'полотенце', '/ˈtaʊəl/', 'Could I have an extra towel?', 'Можно ещё одно полотенце?'],
    ['check-out', 'выселение', '/ˈtʃek aʊt/', 'What time is check-out?', 'Во сколько выселение?'],
  ],
  restaurant: [
    ['menu', 'меню', '/ˈmenjuː/', 'Can I see the menu?', 'Можно меню?'],
    ['bill', 'счёт', '/bɪl/', 'The bill, please.', 'Счёт, пожалуйста.'],
    ['tip', 'чаевые', '/tɪp/', 'Is the tip included?', 'Чаевые включены?'],
    ['water', 'вода', '/ˈwɔːtər/', 'A glass of water, please.', 'Стакан воды, пожалуйста.'],
    ['delicious', 'вкусный', '/dɪˈlɪʃəs/', 'This is delicious!', 'Это очень вкусно!'],
    ['vegetarian', 'вегетарианский', '/ˌvedʒəˈteriən/', 'Do you have vegetarian options?', 'У вас есть вегетарианские блюда?'],
  ],
  transport: [
    ['taxi', 'такси', '/ˈtæksi/', 'Call me a taxi, please.', 'Вызовите такси, пожалуйста.'],
    ['subway', 'метро', '/ˈsʌbweɪ/', 'Where is the subway station?', 'Где станция метро?'],
    ['ticket', 'билет', '/ˈtɪkɪt/', 'One ticket, please.', 'Один билет, пожалуйста.'],
    ['bus stop', 'автобусная остановка', '/bʌs stɑːp/', 'The bus stop is over there.', 'Остановка вон там.'],
    ['how much', 'сколько стоит', '/haʊ mʌtʃ/', 'How much is it to the airport?', 'Сколько до аэропорта?'],
  ],
  shopping: [
    ['discount', 'скидка', '/ˈdɪskaʊnt/', 'Is there a discount?', 'Есть скидка?'],
    ['fitting room', 'примерочная', '/ˈfɪtɪŋ ruːm/', 'Where is the fitting room?', 'Где примерочная?'],
    ['cash', 'наличные', '/kæʃ/', 'Do you take cash?', 'Вы принимаете наличные?'],
    ['receipt', 'чек', '/rɪˈsiːt/', 'Can I have a receipt?', 'Можно чек?'],
    ['size', 'размер', '/saɪz/', 'Do you have this in a larger size?', 'Есть это большего размера?'],
  ],
  emergency: [
    ['help', 'помощь', '/help/', 'I need help!', 'Мне нужна помощь!'],
    ['police', 'полиция', '/pəˈliːs/', 'Call the police!', 'Вызовите полицию!'],
    ['ambulance', 'скорая помощь', '/ˈæmbjələns/', 'Call an ambulance.', 'Вызовите скорую.'],
    ['pharmacy', 'аптека', '/ˈfɑːrməsi/', 'Where is the nearest pharmacy?', 'Где ближайшая аптека?'],
    ['lost', 'потерял', '/lɔːst/', 'I lost my wallet.', 'Я потерял кошелёк.'],
  ],
};

const insertWord = db.prepare(`
  INSERT INTO words (category_id, english, russian, transcription, example_en, example_ru)
  VALUES (?, ?, ?, ?, ?, ?)
`);

const getCat = db.prepare('SELECT id FROM categories WHERE slug = ?');
const insertLesson = db.prepare(`
  INSERT INTO lessons (category_id, title, description, level) VALUES (?, ?, ?, ?)
`);
const insertLessonWord = db.prepare('INSERT OR IGNORE INTO lesson_words (lesson_id, word_id) VALUES (?, ?)');

for (const [slug, list] of Object.entries(words)) {
  const cat = getCat.get(slug);
  const lesson = insertLesson.run(cat.id, `Базовые слова: ${slug}`, `Урок по теме "${slug}"`, 'beginner');
  for (const [en, ru, tr, exEn, exRu] of list) {
    const info = insertWord.run(cat.id, en, ru, tr, exEn, exRu);
    insertLessonWord.run(lesson.lastInsertRowid, info.lastInsertRowid);
  }
}

console.log('✅ База заполнена демо-данными');