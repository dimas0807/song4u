export const BRAND = {
  name: 'Song4U',
  positioning: 'Креативна студія та ігри для TikTok',
  slogan: 'Ігри для TikTok, музика, сайти та креатив',
  description:
    'Офіційна сторінка Song4U із шапки профілю TikTok. Тут можна підтримати донатом, поставити трек у чергу, замовити голосове чи привітання, подивитися мої сайти й проєкти або написати особисто в Telegram.',
  subDescription:
    'Створюємо інтерактивні ігри для TikTok, музику, відео, монтаж, сайти, застосунки та AI-контент.',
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

  github: {
    username: 'dimas0807',
    url: 'https://github.com/dimas0807',
  },

  directions: [
    { id: 'games', label: 'Ігри TikTok', icon: 'Gamepad2', emoji: '🎮' },
    { id: 'music', label: 'Музика', icon: 'Headphones', emoji: '🎧' },
    { id: 'websites', label: 'Сайти', icon: 'Code', emoji: '💻' },
    { id: 'video', label: 'Відео', icon: 'Video', emoji: '🎬' },
    { id: 'montage', label: 'Монтаж', icon: 'Scissors', emoji: '✂️' },
    { id: 'photo', label: 'Фото', icon: 'Camera', emoji: '📸' },
    { id: 'apps', label: 'Застосунки', icon: 'Smartphone', emoji: '📱' },
    { id: 'ai', label: 'AI-контент', icon: 'Bot', emoji: '🤖' },
  ],

  getTelegramLink: (customMessage?: string) => {
    if (!customMessage) return 'https://t.me/SongForYouMZ';
    return `https://t.me/SongForYouMZ?text=${encodeURIComponent(customMessage)}`;
  },
};
