# Огненные Волки — сайт лазертаг-клуба (laserwolves.ru)

Статический сайт (HTML/CSS/JS). Хостинг — Netlify, домен `laserwolves.ru`.

## Структура

- `index.html` — главная
- `form.html`, `vyezd.html` — заявки
- `news.html` — новости / итоги месяца
- `teams.html` — команды
- `support.html` — поддержка
- `vyezd-games.html` — полевые выезды
- `style.css`, `script.js`
- картинки (`*.png`) и видео (`*.mp4`)

## Как обновлять

1. Правь нужный `*.html` (или картинки/видео) в этой папке.
2. Сохрани и запушь:
   ```
   git add -A
   git commit -m "обновление: ..."
   git push
   ```
3. Netlify сам пересоберёт и выложит сайт (1–2 минуты).

## Деплой

Репозиторий подключён к Netlify. Публикация — из корня (`publish = "."`).
Страницы доступны и как `/news`, и как `/news.html` (см. `netlify.toml`).
