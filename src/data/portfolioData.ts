import type { PortfolioItem } from '../types';

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  // 1. MUSIC
  {
    id: 'music-1',
    title: '«Подих Незламних» — Патріотичний Рок-Гімн',
    category: 'music',
    categoryLabel: 'Музика',
    badgeType: 'demo',
    badgeLabel: 'Demo трек',
    description: 'Потужна композиція з живими гітарними рифами, оркестровими струнними та сильним чоловічим вокалом про силу духу.',
    details: [
      'Жанр: Modern Rock / Cinematic',
      'Тривалість: 03:18',
      'Створено: авторський текст, аранжування, вокал, зведення',
      'Призначення: Мотиваційний реліз та саундтрек'
    ],
    thumbnail: '/images/portfolio/music_thumb_1.svg',
    mediaType: 'audio',
    mediaUrl: '/audio/demo_patriot.mp3',
    audioTrack: {
      title: 'Подих Незламних',
      author: 'Song4U Creative Studio',
      duration: '03:18',
      url: '/audio/demo_patriot.mp3',
      coverUrl: '/images/portfolio/music_thumb_1.svg',
      tags: ['Патріотичний Рок', 'Cinematic', 'Вокал'],
      description: 'Демонстрація повного циклу написання пісні: від ідеї та слів до фінального студійного мастерингу.'
    },
    gallery: ['/images/portfolio/music_thumb_1.svg']
  },
  {
    id: 'music-2',
    title: '«Обійми мене міцніше» — Акустична балада',
    category: 'music',
    categoryLabel: 'Музика',
    badgeType: 'concept',
    badgeLabel: 'Концепт',
    description: 'Ніжна авторська пісня у подарунок на річницю весілля. Теплий жіночий вокал під фортепіано та акустичну гітару.',
    details: [
      'Жанр: Acoustic Pop / Ballad',
      'Тривалість: 02:45',
      'Створено: індивідуальна історія пари в тексті, соул-вокал',
      'Призначення: Подарунок-сюрприз'
    ],
    thumbnail: '/images/portfolio/music_thumb_2.svg',
    mediaType: 'audio',
    mediaUrl: '/audio/demo_love.mp3',
    audioTrack: {
      title: 'Обійми мене міцніше',
      author: 'Song4U Studio',
      duration: '02:45',
      url: '/audio/demo_love.mp3',
      coverUrl: '/images/portfolio/music_thumb_2.svg',
      tags: ['Подарунок', 'Акустика', 'Любов'],
      description: 'Зворушлива пісня, написана на основі реальних спогадів та особистих слів замовника.'
    },
    gallery: ['/images/portfolio/music_thumb_2.svg']
  },

  // 2. PHOTO
  {
    id: 'photo-1',
    title: 'Neon Cyberpunk Art Portraits',
    category: 'photo',
    categoryLabel: 'Фото',
    badgeType: 'ai-concept',
    badgeLabel: 'AI Concept',
    description: 'Серія художніх портретів у неоновому кіберпанк стилі: високодеталізована текстура шкіри, атмосферні відблиски та фірмова палітра Song4U.',
    details: [
      'Техніка: Generative AI + Photoshop High-End Retouch',
      'Роздільна здатність: 4K Ultra HD',
      'Кольоровий профіль: Purple Neon & Cyan Glow'
    ],
    thumbnail: '/images/portfolio/photo_cyber_1.svg',
    mediaType: 'image',
    mediaUrl: '/images/portfolio/photo_cyber_1.svg',
    gallery: [
      '/images/portfolio/photo_cyber_1.svg',
      '/images/portfolio/photo_cyber_2.svg',
      '/images/portfolio/photo_cyber_3.svg'
    ]
  },
  {
    id: 'photo-2',
    title: 'Editorial Studio Fashion Shoot',
    category: 'photo',
    categoryLabel: 'Фото',
    badgeType: 'concept',
    badgeLabel: 'Концепт',
    description: 'Журнальна комерційна обробка та глибока колірна корекція студійної фотосесії для фешн-бренду.',
    details: [
      'Послуга: Студійна ретуш (Dodge & Burn, Frequency Separation)',
      'Стиль: Minimalist Editorial'
    ],
    thumbnail: '/images/portfolio/photo_fashion_1.svg',
    mediaType: 'image',
    mediaUrl: '/images/portfolio/photo_fashion_1.svg',
    gallery: ['/images/portfolio/photo_fashion_1.svg']
  },

  // 3. VIDEO
  {
    id: 'video-1',
    title: 'TikTok Viral Dynamic Hook Video',
    category: 'video',
    categoryLabel: 'Відео',
    badgeType: 'demo',
    badgeLabel: 'Demo ролик',
    description: 'Короткий динамічний ролик для TikTok/Reels з миттєвим захопленням уваги у перші 3 секунди, швидким монтажем та саунд-дизайном.',
    details: [
      'Формат: 9:16 Vertical 4K 60fps',
      'Тривалість: 00:24',
      'Елементи: 3D-трекінг, звукові акценти, динамічні зуми'
    ],
    thumbnail: '/images/portfolio/video_tiktok_1.svg',
    mediaType: 'video',
    mediaUrl: '/videos/demo_tiktok.mp4',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-futuristic-robotic-technology-animation-41485-large.mp4',
    gallery: ['/images/portfolio/video_tiktok_1.svg']
  },
  {
    id: 'video-2',
    title: 'Song4U Futuristic Brand Teaser',
    category: 'video',
    categoryLabel: 'Відео',
    badgeType: 'ai-concept',
    badgeLabel: 'AI Concept',
    description: 'Атмосферний кінематографічний тизер креативної студії з неоновими спалахами, роботом Song4U та саундтреком.',
    details: [
      'Формат: 16:9 Cinematic Widescreen',
      'Візуальні ефекти: AI Video Engine + VFX монтаж'
    ],
    thumbnail: '/images/portfolio/video_cinematic_1.svg',
    mediaType: 'video',
    mediaUrl: '/videos/demo_cinematic.mp4',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-glowing-lines-in-a-dark-tunnel-43405-large.mp4',
    gallery: ['/images/portfolio/video_cinematic_1.svg']
  },

  // 4. MONTAGE
  {
    id: 'montage-1',
    title: 'Reels Color & Dynamic Cuts Transformation',
    category: 'montage',
    categoryLabel: 'Монтаж',
    badgeType: 'demo',
    badgeLabel: 'Before / After Demo',
    description: 'Трансформація тьмяного аматорського вихідника з мобільного телефону в соковитий кінематографічний ролик з караоке-субтитрами.',
    details: [
      'Виправлено: баланс білого, витягнуті тіні, насичений колір',
      'Додано: ритмічні переходи, поп-ап субтитри, об\'ємний звук'
    ],
    thumbnail: '/images/portfolio/montage_thumb_1.svg',
    mediaType: 'before-after',
    mediaUrl: '/images/portfolio/montage_after_1.svg',
    beforeMediaUrl: '/images/portfolio/montage_before_1.svg',
    afterMediaUrl: '/images/portfolio/montage_after_1.svg',
    gallery: ['/images/portfolio/montage_after_1.svg', '/images/portfolio/montage_before_1.svg']
  },

  // 5. WEBSITES
  {
    id: 'websites-1',
    title: 'Song4U Creative Studio Web Platform',
    category: 'websites',
    categoryLabel: 'Сайти',
    badgeType: 'release',
    badgeLabel: 'Реліз V1',
    description: 'Офіційний сайт-візитівка креативної студії Song4U: ультрасучасний темний дизайн, неонові акценти, інтерактивні плеєри та оптимізація під TikTok трафік.',
    details: [
      'Стек: React + Vite + TypeScript + Tailwind CSS',
      'Швидкість: 99+ Google PageSpeed',
      'Особливості: Модальні вікна послуг, аудіоплеєр, адаптивність 320px–1920px'
    ],
    thumbnail: '/images/portfolio/web_song4u.svg',
    mediaType: 'interactive-mockup',
    mediaUrl: '/images/portfolio/web_song4u.svg',
    deviceType: 'dual',
    demoUrl: '#',
    gallery: ['/images/portfolio/web_song4u.svg']
  },
  {
    id: 'websites-2',
    title: 'CyberSound Music Producer Landing',
    category: 'websites',
    categoryLabel: 'Сайти',
    badgeType: 'concept',
    badgeLabel: 'Концепт',
    description: 'Промо-лендінг для продажу бітів та замовлення аранжувань з темною темою та вбудованим плеєром треків.',
    details: [
      'Стиль: Dark Glassmorphism',
      'Інтеграції: Плеєр демо-треків, кошик, зв\'язок у Telegram'
    ],
    thumbnail: '/images/portfolio/web_cybersound.svg',
    mediaType: 'interactive-mockup',
    mediaUrl: '/images/portfolio/web_cybersound.svg',
    deviceType: 'desktop',
    gallery: ['/images/portfolio/web_cybersound.svg']
  },

  // 6. APPS
  {
    id: 'apps-1',
    title: 'Song4U Client Hub (iOS & Android)',
    category: 'apps',
    categoryLabel: 'Застосунки',
    badgeType: 'concept',
    badgeLabel: 'UI/UX Концепт',
    description: 'Концепт мобільного застосунку для клієнтів студії: відстеження етапів написання пісні, прослуховування чернеток та прямий чат з продюсером.',
    details: [
      'Платформи: iOS (SwiftUI) та Android (Jetpack Compose)',
      'Функції: Аудіоплеєр стемів, пуш-сповіщення, узгодження правок'
    ],
    thumbnail: '/images/portfolio/app_client_hub.svg',
    mediaType: 'interactive-mockup',
    mediaUrl: '/images/portfolio/app_client_hub.svg',
    deviceType: 'mobile',
    gallery: ['/images/portfolio/app_client_hub.svg']
  },

  // 7. AI
  {
    id: 'ai-1',
    title: 'Song4U Studio Robot Mascot Genesis',
    category: 'ai',
    categoryLabel: 'AI-контент',
    badgeType: 'ai-concept',
    badgeLabel: 'AI Персонаж',
    description: 'Розробка фірмового цифрового маскота Song4U — дружнього кібер-робота у фіолетовому худі з навушниками та мімічним неоновим дисплеєм.',
    details: [
      'Генерація: High-res AI Consistency Pipeline',
      'Айдентика: Навушники, фірмовий логотип на худі, емоції обличчя',
      'Застосування: Бренд-амбасадор студії у TikTok та на сайті'
    ],
    thumbnail: '/images/portfolio/ai_mascot_full.svg',
    mediaType: 'image',
    mediaUrl: '/images/portfolio/ai_mascot_full.svg',
    gallery: ['/images/portfolio/ai_mascot_full.svg']
  },
  {
    id: 'ai-2',
    title: 'Neon Dreamscapes Cover Art Series',
    category: 'ai',
    categoryLabel: 'AI-контент',
    badgeType: 'ai-concept',
    badgeLabel: 'AI Concept',
    description: 'Колекція футуристичних генеративних обкладинок для музичних альбомів та синглів у стилі Synthwave & Cyberpunk.',
    details: [
      'Стиль: 80s Retro-Future Neon & Deep Violet Shadows',
      'Формат: 3000x3000px Hi-Res Print Ready'
    ],
    thumbnail: '/images/portfolio/ai_landscape_1.svg',
    mediaType: 'image',
    mediaUrl: '/images/portfolio/ai_landscape_1.svg',
    gallery: ['/images/portfolio/ai_landscape_1.svg']
  }
];
