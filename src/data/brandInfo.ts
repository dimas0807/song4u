export const BRAND = {
  name: 'Song4U',
  positioning: 'Креативна студія',
  slogan: 'Створюємо те, що хочеться запам\'ятати',
  description: 'Song4U — молода креативна студія, яка створює музику, фото, відео, digital-проєкти та AI-контент. Постійно розвиваємося, експериментуємо та створюємо нові рішення.',
  subDescription: 'Ми поєднуємо творчість, сучасні технології та AI, щоб створювати музику, фото, відео, монтаж, сайти, застосунки та інший digital-контент.',
  formula: 'Ідея + Креатив + Технології + AI = Результат',
  
  telegram: {
    username: '@SongForYouMZ',
    url: 'https://t.me/SongForYouMZ',
  },
  
  tiktok: {
    username: '@song4ua',
    url: 'https://www.tiktok.com/@song4ua',
  },

  directions: [
    { id: 'music', label: 'Музика', icon: 'Headphones', emoji: '🎧' },
    { id: 'photo', label: 'Фото', icon: 'Camera', emoji: '📸' },
    { id: 'video', label: 'Відео', icon: 'Video', emoji: '🎬' },
    { id: 'montage', label: 'Монтаж', icon: 'Scissors', emoji: '✂️' },
    { id: 'websites', label: 'Сайти', icon: 'Code', emoji: '💻' },
    { id: 'apps', label: 'Застосунки', icon: 'Smartphone', emoji: '📱' },
    { id: 'ai', label: 'AI-контент', icon: 'Bot', emoji: '🤖' },
  ],

  getTelegramLink: (customMessage?: string) => {
    if (!customMessage) return 'https://t.me/SongForYouMZ';
    return `https://t.me/SongForYouMZ?text=${encodeURIComponent(customMessage)}`;
  }
};
