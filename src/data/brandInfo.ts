export const BRAND = {
  name: 'Song4U',
  positioning: 'Креативна дизайн-студія та ігри для TikTok',
  slogan: 'Ігри для TikTok, музика, сайти та AI-контент',
  description:
    'Офіційна сторінка Song4U із шапки профілю TikTok. Тут можна підтримати символічним донатом, замовити трек у чергу, привіт у чат, привітання або рекламу, переглянути портфоліо й написати в Telegram.',
  subDescription:
    'Розробляємо інтерактивні ігри для TikTok, пишемо музику, редагуємо фото та відео з AI, створюємо сайти й застосунки.',
  formula: 'Ідея + Ігри + Музика + AI = Результат',

  donate: {
    cardNumber: '4441 1110 4410 5942',
    cardRaw: '4441111044105942',
    bankLabel: 'Картка для підтримки (Monobank / UA)',
    quickAmounts: [10, 50, 100, 200],
  },

  telegram: {
    username: '@SongForYouMZ',
    url: 'https://t.me/SongForYouMZ',
  },

  tiktok: {
    username: '@song4ua',
    url: 'https://www.tiktok.com/@song4ua',
  },

  directions: [
    { id: 'games', label: 'Ігри для TikTok', icon: 'Gamepad2', emoji: '🎮' },
    { id: 'music', label: 'Музика', icon: 'Headphones', emoji: '🎧' },
    { id: 'photo', label: 'Фото та AI', icon: 'Camera', emoji: '📸' },
    { id: 'video', label: 'Відео, монтаж і AI', icon: 'Video', emoji: '🎬' },
    { id: 'websites', label: 'Сайти', icon: 'Code', emoji: '💻' },
    { id: 'apps', label: 'Застосунки', icon: 'Smartphone', emoji: '📱' },
  ],

  getTelegramLink: (customMessage?: string) => {
    if (!customMessage) return 'https://t.me/SongForYouMZ';
    return `https://t.me/SongForYouMZ?text=${encodeURIComponent(customMessage)}`;
  },
};
