# Song4U — Креативна студія (Website V1)

Офіційний сайт-візитівка для креативної студії **Song4U** (`Створюємо те, що хочеться запам'ятати`).

## 🚀 Стек технологій
- **React 19 + TypeScript**
- **Vite**
- **Tailwind CSS** (Dark Creative AI Studio theme)
- **Lucide Icons**
- **Web Audio API**

## 🔗 Офіційні посилання
- **Telegram**: [@SongForYouMZ](https://t.me/SongForYouMZ)
- **TikTok**: [@song4ua](https://www.tiktok.com/@song4ua)

---

## 🛠️ Локальна розробка

```bash
# Встановлення залежностей
npm install

# Запуск dev-сервера
npm run dev

# Створення production збірки
npm run build

# Локальний перегляд production збірки
npm run preview
```

---

## ☁️ Інструкція з деплою на Cloudflare Pages

### 1. Налаштування збірки в Cloudflare Pages:
- **Framework preset**: `Vite` (або `None`)
- **Build command**: `npm run build`
- **Build output directory**: `dist`
- **Root directory**: `/`
- **Node version**: `18.x` або `20.x`

### 2. SPA Маршрутизація & Заголовки:
У директорії `public/` вже налаштовані обов'язкові конфігураційні файли:
- `_redirects` — автоматичний SPA fallback на `/index.html 200`
- `_headers` — налаштування кешування та security headers

### 3. Environment Variables:
Змінні середовища **не потрібні** (чистий статичний frontend).
