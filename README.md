# Тестовая посадочная (Sinoby HTML)

Статическая страница: HTML + CSS + JS (Swiper, Fancybox 3, Megatimer).

## Локальный просмотр

```powershell
cd sinoby-html-test
python -m http.server 8765
```

Откройте: http://localhost:8765/

## Деплой на GitHub Pages

### 1. Репозиторий на GitHub

1. Создайте новый репозиторий (например `sinoby-html-test`).
2. Залейте **содержимое папки** `sinoby-html-test` в корень репозитория (рядом должны лежать `index.html`, папки `css/`, `js/`, `images/`).

```powershell
cd c:\Users\Oleg\comfy_out\sfafs\sinoby-html-test
git init
git add index.html css js images README.md
git commit -m "Тестовая посадочная Sinoby HTML"
git branch -M main
git remote add origin https://github.com/Oledjeee69/testz.git
git push -u origin main
```

### 2. Включить GitHub Pages

1. GitHub → репозиторий → **Settings** → **Pages**.
2. **Build and deployment** → Source: **Deploy from a branch**.
3. Branch: **main**, folder: **/ (root)** → **Save**.
4. Через 1–3 минуты сайт будет по адресу:

   `https://ВАШ_ЛОГИН.github.io/sinoby-html-test/`

### 3. Проверка перед отправкой на html.vacancy@sinoby.ru

- [ ] Открывается по HTTPS без ошибок в консоли.
- [ ] Форма с телефоном +7, крестик закрытия, Fancybox.
- [ ] Swiper листает три модели, фото соответствуют названиям.
- [ ] Таймер Megatimer отображается.
- [ ] На мобильном всё читаемо.

### Важно

- Папка `images/` с фото **обязательна** в репозитории. Нужны файлы: `urban-black.jpg`, `highway.jpg`, `sport-red.jpg` (и опционально `hero-1.jpg`).
- Таймер: в `index.html` подключён `timer.min.js`, инициализация в `js/app.js` (без `document.write`).
- Таймер: при необходимости замените `src` скрипта в `index.html` на свой код с [megatimer.ru](https://megatimer.ru/).
