## Запуск

Нужен Node.js 20.19+; рекомендуется Node.js 22.

```bash
npm ci
npm run dev
```

Откройте адрес, который напечатает Vite, обычно `http://localhost:5173/`.

```bash
npm run typecheck
npm run build
npm run preview
```

Готовая статическая сборка появляется в `dist/`. Используется HashRouter: переходы имеют вид `/#/login`; обновление страниц не требует серверных правил маршрутизации. Для просмотра используйте dev-сервер или `npm run preview`, а не открытие `index.html` как локального файла.
