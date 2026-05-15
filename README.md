# Тестовая посадочная (Sinoby HTML)

Статическая страница: HTML + CSS + JS (Swiper, Fancybox 3, Megatimer).

## Локальный просмотр

```powershell
cd sinoby-html-test
python -m http.server 8765
```

Откройте: http://localhost:8765/

### Важно

- Папка `images/` с фото **обязательна** в репозитории. Нужны файлы: `urban-black.jpg`, `highway.jpg`, `sport-red.jpg` (и опционально `hero-1.jpg`).
- Таймер: в `index.html` подключён `timer.min.js`, инициализация в `js/app.js` (без `document.write`).
- Таймер: при необходимости замените `src` скрипта в `index.html` на свой код с [megatimer.ru](https://megatimer.ru/).
