import fs from 'fs';
import path from 'path';

// Helper to write SVG
function writeSvg(filePath, content) {
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(filePath, content.trim());
}

// 1. Music Artwork 1 - Patriotic Rock
writeSvg('public/images/portfolio/music_thumb_1.svg', `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800" width="100%" height="100%">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0F1026"/>
      <stop offset="50%" stop-color="#05060D"/>
      <stop offset="100%" stop-color="#1A0B2E"/>
    </linearGradient>
    <linearGradient id="neonGlow" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#00D2FF"/>
      <stop offset="50%" stop-color="#8B5CF6"/>
      <stop offset="100%" stop-color="#FF2E93"/>
    </linearGradient>
    <radialGradient id="sunburst" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#8B5CF6" stop-opacity="0.4"/>
      <stop offset="100%" stop-color="#05060D" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="800" height="800" fill="url(#bg)"/>
  <circle cx="400" cy="400" r="350" fill="url(#sunburst)"/>
  <!-- Sound wave circles -->
  <circle cx="400" cy="380" r="260" stroke="#8B5CF6" stroke-width="1.5" stroke-dasharray="8 6" opacity="0.3"/>
  <circle cx="400" cy="380" r="200" stroke="#00D2FF" stroke-width="2" opacity="0.4"/>
  <circle cx="400" cy="380" r="140" stroke="#EC4899" stroke-width="2" stroke-dasharray="12 8" opacity="0.5"/>
  <!-- Microphone & Wings Motif -->
  <g transform="translate(400, 360) scale(1.3)">
    <!-- Studio Mic -->
    <rect x="-30" y="-80" width="60" height="110" rx="30" fill="#181B34" stroke="url(#neonGlow)" stroke-width="4"/>
    <line x1="-30" y1="-25" x2="30" y2="-25" stroke="url(#neonGlow)" stroke-width="2"/>
    <line x1="-30" y1="5" x2="30" y2="5" stroke="url(#neonGlow)" stroke-width="2"/>
    <!-- Mic Stand -->
    <path d="M-45,-10 C-45,60 45,60 45,-10" fill="none" stroke="#67E8F9" stroke-width="5" stroke-linecap="round"/>
    <line x1="0" y1="45" x2="0" y2="100" stroke="#67E8F9" stroke-width="6"/>
    <rect x="-40" y="100" width="80" height="12" rx="6" fill="#8B5CF6"/>
  </g>
  <!-- Studio Text -->
  <text x="400" y="620" font-family="Plus Jakarta Sans, sans-serif" font-weight="800" font-size="34" fill="#FFFFFF" text-anchor="middle" letter-spacing="2">ПОДИХ НЕЗЛАМНИХ</text>
  <text x="400" y="660" font-family="Plus Jakarta Sans, sans-serif" font-weight="600" font-size="20" fill="#8B5CF6" text-anchor="middle" letter-spacing="4">SONG4U STUDIO • ROCK ANTHEM</text>
  <rect x="330" y="690" width="140" height="32" rx="16" fill="rgba(6, 182, 212, 0.15)" stroke="#06B6D4" stroke-width="1.5"/>
  <text x="400" y="711" font-family="Plus Jakarta Sans, sans-serif" font-weight="700" font-size="14" fill="#67E8F9" text-anchor="middle">DEMO TRACK</text>
</svg>
`);

// 2. Music Artwork 2 - Love Ballad
writeSvg('public/images/portfolio/music_thumb_2.svg', `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800" width="100%" height="100%">
  <defs>
    <linearGradient id="loveBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#2D0B38"/>
      <stop offset="60%" stop-color="#0A0614"/>
      <stop offset="100%" stop-color="#020819"/>
    </linearGradient>
    <radialGradient id="pinkGlow" cx="50%" cy="40%" r="50%">
      <stop offset="0%" stop-color="#EC4899" stop-opacity="0.4"/>
      <stop offset="100%" stop-color="#05060D" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="800" height="800" fill="url(#loveBg)"/>
  <circle cx="400" cy="350" r="300" fill="url(#pinkGlow)"/>
  <!-- Vinyl / Wave Graphic -->
  <circle cx="400" cy="350" r="220" fill="#0C0E1E" stroke="#8B5CF6" stroke-width="3"/>
  <circle cx="400" cy="350" r="180" stroke="#EC4899" stroke-width="1.5" stroke-dasharray="5 5" opacity="0.6"/>
  <circle cx="400" cy="350" r="130" stroke="#38BDF8" stroke-width="1.5" opacity="0.5"/>
  <!-- Glowing Heart Note -->
  <g transform="translate(400, 340) scale(1.2)">
    <path d="M0,20 C-40,-30 -80,10 -40,50 L0,90 L40,50 C80,10 40,-30 0,20 Z" fill="#EC4899" filter="drop-shadow(0 0 20px #EC4899)"/>
    <path d="M-10,35 L15,10 L15,55" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" fill="none"/>
  </g>
  <text x="400" y="610" font-family="Plus Jakarta Sans, sans-serif" font-weight="800" font-size="32" fill="#FFFFFF" text-anchor="middle">ОБІЙМИ МЕНЕ МІЦНІШЕ</text>
  <text x="400" y="650" font-family="Plus Jakarta Sans, sans-serif" font-weight="600" font-size="18" fill="#EC4899" text-anchor="middle" letter-spacing="3">ACOUSTIC LOVE STORY</text>
  <rect x="335" y="685" width="130" height="30" rx="15" fill="rgba(236, 72, 153, 0.15)" stroke="#EC4899" stroke-width="1.5"/>
  <text x="400" y="705" font-family="Plus Jakarta Sans, sans-serif" font-weight="700" font-size="13" fill="#F472B6" text-anchor="middle">КОНЦЕПТ</text>
</svg>
`);

// 3. Cyberpunk Photo Portrait
writeSvg('public/images/portfolio/photo_cyber_1.svg', `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800" width="100%" height="100%">
  <defs>
    <linearGradient id="cyberBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#090514"/>
      <stop offset="50%" stop-color="#14062B"/>
      <stop offset="100%" stop-color="#041226"/>
    </linearGradient>
    <radialGradient id="cyberLight" cx="60%" cy="30%" r="60%">
      <stop offset="0%" stop-color="#00F0FF" stop-opacity="0.4"/>
      <stop offset="50%" stop-color="#8B5CF6" stop-opacity="0.3"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="800" height="800" fill="url(#cyberBg)"/>
  <rect width="800" height="800" fill="url(#cyberLight)"/>
  <!-- Grid overlay -->
  <path d="M0,200 L800,200 M0,400 L800,400 M0,600 L800,600 M200,0 L200,800 M400,0 L400,800 M600,0 L600,800" stroke="#8B5CF6" stroke-width="0.75" opacity="0.15"/>
  <!-- Futuristic Visor / Portrait Iconography -->
  <g transform="translate(400, 370)">
    <circle cx="0" cy="0" r="180" fill="#0C0B1E" stroke="#8B5CF6" stroke-width="3" filter="drop-shadow(0 0 25px rgba(139,92,246,0.5))"/>
    <!-- Cyber Visor -->
    <path d="M-110,-20 Q0,-60 110,-20 Q0,40 -110,-20 Z" fill="#00F0FF" opacity="0.85" filter="drop-shadow(0 0 15px #00F0FF)"/>
    <rect x="-90" y="-8" width="180" height="4" fill="#FFFFFF" opacity="0.9"/>
    <!-- Neon Headphones silhouette -->
    <path d="M-150,0 C-150,-130 150,-130 150,0" fill="none" stroke="#EC4899" stroke-width="12" stroke-linecap="round" filter="drop-shadow(0 0 15px #EC4899)"/>
    <rect x="-170" y="-30" width="35" height="70" rx="16" fill="#8B5CF6" stroke="#00F0FF" stroke-width="2"/>
    <rect x="135" y="-30" width="35" height="70" rx="16" fill="#8B5CF6" stroke="#00F0FF" stroke-width="2"/>
  </g>
  <text x="400" y="640" font-family="Plus Jakarta Sans, sans-serif" font-weight="800" font-size="30" fill="#FFFFFF" text-anchor="middle">NEON CYBER ART</text>
  <text x="400" y="678" font-family="Plus Jakarta Sans, sans-serif" font-weight="600" font-size="16" fill="#00F0FF" text-anchor="middle" letter-spacing="3">AI GENERATION &amp; 4K RETOUCH</text>
</svg>
`);

// 4. Video Montage Before / After Artworks
writeSvg('public/images/portfolio/montage_thumb_1.svg', `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800" width="100%" height="100%">
  <defs>
    <linearGradient id="montageBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0B132B"/>
      <stop offset="100%" stop-color="#05060D"/>
    </linearGradient>
  </defs>
  <rect width="800" height="800" fill="url(#montageBg)"/>
  <!-- Split comparison screen -->
  <g transform="translate(100, 150)">
    <!-- Before side (dim, raw) -->
    <rect x="0" y="0" width="300" height="420" rx="16" fill="#1C1E24" stroke="#4A5568" stroke-width="2"/>
    <text x="150" y="60" font-family="Plus Jakarta Sans, sans-serif" font-weight="700" font-size="20" fill="#94A3B8" text-anchor="middle">ВИХІДНЕ ВІДЕО</text>
    <circle cx="150" cy="200" r="50" fill="#2D3748" opacity="0.5"/>
    <path d="M140,180 L170,200 L140,220 Z" fill="#718096"/>
    <text x="150" y="320" font-family="Plus Jakarta Sans, sans-serif" font-size="15" fill="#64748B" text-anchor="middle">Тьмяне світло • Без звуку</text>
    
    <!-- After side (vibrant neon, subtitles, waveform) -->
    <rect x="300" y="0" width="300" height="420" rx="16" fill="#0D1124" stroke="#8B5CF6" stroke-width="3" filter="drop-shadow(0 0 25px rgba(139,92,246,0.3))"/>
    <text x="450" y="60" font-family="Plus Jakarta Sans, sans-serif" font-weight="800" font-size="20" fill="#00F0FF" text-anchor="middle">МОНТАЖ SONG4U</text>
    <circle cx="450" cy="200" r="50" fill="#8B5CF6" filter="drop-shadow(0 0 15px #8B5CF6)"/>
    <path d="M440,180 L470,200 L440,220 Z" fill="#FFFFFF"/>
    <!-- Animated captions badge -->
    <rect x="340" y="280" width="220" height="40" rx="10" fill="#EC4899" filter="drop-shadow(0 0 10px #EC4899)"/>
    <text x="450" y="306" font-family="Plus Jakarta Sans, sans-serif" font-weight="800" font-size="16" fill="#FFFFFF" text-anchor="middle">🔥 ДИНАМІЧНИЙ ХУК!</text>
    <text x="450" y="360" font-family="Plus Jakarta Sans, sans-serif" font-weight="600" font-size="15" fill="#38BDF8" text-anchor="middle">4K Колір • Саунд-дизайн</text>
    
    <!-- Divider handle -->
    <line x1="300" y1="-10" x2="300" y2="430" stroke="#00F0FF" stroke-width="4"/>
    <circle cx="300" cy="210" r="22" fill="#00F0FF" filter="drop-shadow(0 0 10px #00F0FF)"/>
    <path d="M292,210 L297,205 M292,210 L297,215 M308,210 L303,205 M308,210 L303,215" stroke="#05060D" stroke-width="2.5" stroke-linecap="round"/>
  </g>
  <text x="400" y="660" font-family="Plus Jakarta Sans, sans-serif" font-weight="800" font-size="30" fill="#FFFFFF" text-anchor="middle">BEFORE / AFTER ТРАНСФОРМАЦІЯ</text>
  <text x="400" y="700" font-family="Plus Jakarta Sans, sans-serif" font-weight="600" font-size="16" fill="#A855F7" text-anchor="middle" letter-spacing="2">ПЕРЕТВОРЕННЯ МАТЕРІАЛІВ НА ХІТ</text>
</svg>
`);

// 5. Website & Web UI Mockup
writeSvg('public/images/portfolio/web_song4u.svg', `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800" width="100%" height="100%">
  <defs>
    <linearGradient id="webBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#05060D"/>
      <stop offset="60%" stop-color="#0E1326"/>
      <stop offset="100%" stop-color="#1B0E33"/>
    </linearGradient>
  </defs>
  <rect width="800" height="800" fill="url(#webBg)"/>
  <!-- Laptop device mockup -->
  <g transform="translate(100, 160)">
    <!-- Laptop screen -->
    <rect x="50" y="0" width="500" height="320" rx="14" fill="#05060D" stroke="#334155" stroke-width="4"/>
    <!-- Browser Top Bar -->
    <rect x="50" y="0" width="500" height="32" rx="14" fill="#0F172A"/>
    <circle cx="75" cy="16" r="5" fill="#EF4444"/>
    <circle cx="95" cy="16" r="5" fill="#F59E0B"/>
    <circle cx="115" cy="16" r="5" fill="#10B981"/>
    <rect x="150" y="8" width="220" height="16" rx="6" fill="#1E293B"/>
    <text x="260" y="20" font-family="sans-serif" font-size="10" fill="#94A3B8" text-anchor="middle">song4u.studio</text>
    
    <!-- Website Inner Content Preview -->
    <rect x="70" y="55" width="200" height="20" rx="6" fill="#8B5CF6"/>
    <rect x="70" y="85" width="240" height="12" rx="4" fill="#334155"/>
    <rect x="70" y="105" width="180" height="12" rx="4" fill="#334155"/>
    <!-- Button -->
    <rect x="70" y="135" width="110" height="28" rx="8" fill="#00D2FF"/>
    <!-- Robot mascot silhouette inside screen -->
    <circle cx="420" cy="140" r="55" fill="#8B5CF6" opacity="0.4"/>
    <circle cx="420" cy="140" r="40" fill="#181B34" stroke="#00D2FF" stroke-width="3"/>
    
    <!-- Laptop Base -->
    <path d="M0,320 L600,320 L560,345 L40,345 Z" fill="#334155"/>
    <rect x="250" y="320" width="100" height="6" rx="3" fill="#64748B"/>
  </g>
  
  <!-- Smartphone mockup overlapping -->
  <g transform="translate(500, 260)">
    <rect x="0" y="0" width="160" height="300" rx="24" fill="#05060D" stroke="#8B5CF6" stroke-width="4" filter="drop-shadow(0 0 20px rgba(139,92,246,0.5))"/>
    <!-- Speaker / camera notch -->
    <rect x="50" y="10" width="60" height="8" rx="4" fill="#1E293B"/>
    <!-- Mobile UI Content -->
    <rect x="15" y="45" width="130" height="18" rx="5" fill="#8B5CF6"/>
    <rect x="15" y="75" width="130" height="60" rx="8" fill="#0F172A" stroke="#334155" stroke-width="1"/>
    <rect x="15" y="145" width="130" height="40" rx="8" fill="#0F172A" stroke="#334155" stroke-width="1"/>
    <!-- Mobile CTA -->
    <rect x="15" y="240" width="130" height="32" rx="16" fill="#0088cc"/>
  </g>
  
  <text x="400" y="650" font-family="Plus Jakarta Sans, sans-serif" font-weight="800" font-size="30" fill="#FFFFFF" text-anchor="middle">PREMIUM WEB DESIGN</text>
  <text x="400" y="690" font-family="Plus Jakarta Sans, sans-serif" font-weight="600" font-size="16" fill="#38BDF8" text-anchor="middle" letter-spacing="3">TIKTOK-OPTIMIZED &amp; ULTRA FAST</text>
</svg>
`);

// 6. App Concept UI Mockup
writeSvg('public/images/portfolio/app_client_hub.svg', `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800" width="100%" height="100%">
  <defs>
    <linearGradient id="appBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#070A18"/>
      <stop offset="100%" stop-color="#140826"/>
    </linearGradient>
  </defs>
  <rect width="800" height="800" fill="url(#appBg)"/>
  <!-- Dual Phone Mockups -->
  <g transform="translate(180, 130)">
    <!-- Phone 1 (Main Dashboard) -->
    <rect x="0" y="0" width="220" height="440" rx="32" fill="#0B0D1B" stroke="#00D2FF" stroke-width="4" filter="drop-shadow(0 0 25px rgba(0,210,255,0.3))"/>
    <rect x="70" y="14" width="80" height="10" rx="5" fill="#1E293B"/>
    <!-- App Header -->
    <text x="25" y="55" font-family="Plus Jakarta Sans, sans-serif" font-weight="800" font-size="15" fill="#FFFFFF">Song4U Hub</text>
    <!-- Progress Card -->
    <rect x="20" y="80" width="180" height="90" rx="14" fill="#131730" stroke="#8B5CF6" stroke-width="1.5"/>
    <text x="35" y="105" font-family="Plus Jakarta Sans, sans-serif" font-weight="700" font-size="12" fill="#A855F7">Ваш трек: 85% готово</text>
    <rect x="35" y="120" width="150" height="8" rx="4" fill="#22284D"/>
    <rect x="35" y="120" width="125" height="8" rx="4" fill="#00D2FF"/>
    <text x="35" y="150" font-family="Plus Jakarta Sans, sans-serif" font-size="10" fill="#94A3B8">Етап: Студійне зведення</text>
    <!-- Player Card -->
    <rect x="20" y="185" width="180" height="130" rx="14" fill="#131730"/>
    <circle cx="60" cy="225" r="24" fill="#8B5CF6"/>
    <text x="95" y="222" font-family="Plus Jakarta Sans, sans-serif" font-weight="700" font-size="11" fill="#FFFFFF">Подих Незламних</text>
    <text x="95" y="238" font-family="Plus Jakarta Sans, sans-serif" font-size="9" fill="#67E8F9">Чернетка v2.1</text>
    <!-- Waveform simulation -->
    <rect x="35" y="270" width="6" height="20" rx="3" fill="#8B5CF6"/>
    <rect x="47" y="260" width="6" height="35" rx="3" fill="#00D2FF"/>
    <rect x="59" y="265" width="6" height="28" rx="3" fill="#8B5CF6"/>
    <rect x="71" y="255" width="6" height="42" rx="3" fill="#00D2FF"/>
    <rect x="83" y="270" width="6" height="18" rx="3" fill="#8B5CF6"/>
    <rect x="95" y="262" width="6" height="30" rx="3" fill="#00D2FF"/>
  </g>
  
  <g transform="translate(420, 180)">
    <!-- Phone 2 (Chat & Stems) -->
    <rect x="0" y="0" width="200" height="400" rx="28" fill="#0B0D1B" stroke="#EC4899" stroke-width="3" opacity="0.95" filter="drop-shadow(0 0 20px rgba(236,72,153,0.3))"/>
    <rect x="60" y="12" width="80" height="8" rx="4" fill="#1E293B"/>
    <!-- Chat Bubbles -->
    <rect x="15" y="55" width="130" height="45" rx="10" fill="#1E223D"/>
    <text x="25" y="75" font-family="sans-serif" font-size="10" fill="#E2E8F0">Привіт! Послухав</text>
    <text x="25" y="90" font-family="sans-serif" font-size="10" fill="#E2E8F0">чернетку — приспів вогонь!</text>
    <rect x="55" y="115" width="130" height="45" rx="10" fill="#8B5CF6"/>
    <text x="65" y="135" font-family="sans-serif" font-size="10" fill="#FFFFFF">Дякуємо! Додаємо гітару</text>
    <text x="65" y="150" font-family="sans-serif" font-size="10" fill="#FFFFFF">і надсилаємо фінал 🔥</text>
  </g>
  
  <text x="400" y="660" font-family="Plus Jakarta Sans, sans-serif" font-weight="800" font-size="30" fill="#FFFFFF" text-anchor="middle">UI/UX ЗАСТОСУНКИ ТА СЕРВІСИ</text>
  <text x="400" y="698" font-family="Plus Jakarta Sans, sans-serif" font-weight="600" font-size="16" fill="#A855F7" text-anchor="middle" letter-spacing="3">IOS • ANDROID • WEB APPS</text>
</svg>
`);

// 7. AI Character / Mascot Full Visual
writeSvg('public/images/portfolio/ai_mascot_full.svg', `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800" width="100%" height="100%">
  <defs>
    <linearGradient id="aiHeroBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#180B2B"/>
      <stop offset="50%" stop-color="#05060D"/>
      <stop offset="100%" stop-color="#05162A"/>
    </linearGradient>
    <radialGradient id="aiHalo" cx="50%" cy="40%" r="50%">
      <stop offset="0%" stop-color="#8B5CF6" stop-opacity="0.6"/>
      <stop offset="40%" stop-color="#00D2FF" stop-opacity="0.3"/>
      <stop offset="100%" stop-color="#05060D" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="800" height="800" fill="url(#aiHeroBg)"/>
  <circle cx="400" cy="380" r="320" fill="url(#aiHalo)"/>
  
  <!-- Robot Mascot Character Body -->
  <g transform="translate(400, 380)">
    <!-- Purple Hoodie -->
    <path d="M-130,120 Q0,80 130,120 L160,280 L-160,280 Z" fill="#581C87" stroke="#A855F7" stroke-width="4"/>
    <text x="0" y="210" font-family="Plus Jakarta Sans, sans-serif" font-weight="900" font-size="28" fill="#FFFFFF" text-anchor="middle" letter-spacing="3">SONG4U</text>
    <text x="0" y="235" font-family="Plus Jakarta Sans, sans-serif" font-weight="700" font-size="12" fill="#38BDF8" text-anchor="middle" letter-spacing="4">CREATE. SHARE. SHINE.</text>
    
    <!-- Robot Head / Helmet -->
    <rect x="-95" y="-95" width="190" height="190" rx="60" fill="#0C0E1E" stroke="#8B5CF6" stroke-width="6" filter="drop-shadow(0 0 25px rgba(139,92,246,0.6))"/>
    
    <!-- Neon Blue Eyes & Smile Screen -->
    <!-- Winking Left Eye -->
    <path d="M-55,-10 Q-35,-35 -15,-10" fill="none" stroke="#00D2FF" stroke-width="9" stroke-linecap="round" filter="drop-shadow(0 0 10px #00D2FF)"/>
    <!-- Glowing Round Right Eye -->
    <ellipse cx="40" cy="-20" rx="18" ry="24" fill="#00D2FF" filter="drop-shadow(0 0 15px #00D2FF)"/>
    <!-- Cheerful Smile -->
    <path d="M-30,30 Q0,65 30,30" fill="none" stroke="#00D2FF" stroke-width="8" stroke-linecap="round" filter="drop-shadow(0 0 10px #00D2FF)"/>
    
    <!-- Neon Headphones on Mascot -->
    <path d="M-105,-20 C-105,-130 105,-130 105,-20" fill="none" stroke="#EC4899" stroke-width="16" stroke-linecap="round" filter="drop-shadow(0 0 20px #EC4899)"/>
    <rect x="-135" y="-55" width="35" height="90" rx="18" fill="#8B5CF6" stroke="#00D2FF" stroke-width="3"/>
    <rect x="100" y="-55" width="35" height="90" rx="18" fill="#8B5CF6" stroke="#00D2FF" stroke-width="3"/>
  </g>
  
  <text x="400" y="700" font-family="Plus Jakarta Sans, sans-serif" font-weight="900" font-size="32" fill="#FFFFFF" text-anchor="middle">SONG4U CYBER MASCOT</text>
  <text x="400" y="740" font-family="Plus Jakarta Sans, sans-serif" font-weight="700" font-size="16" fill="#00D2FF" text-anchor="middle" letter-spacing="4">AI BRAND AMBASSADOR</text>
</svg>
`);

console.log('Successfully generated all high-resolution studio portfolio and service artworks!');
