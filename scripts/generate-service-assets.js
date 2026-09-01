import fs from 'fs';
import path from 'path';

function writeSvg(filePath, content) {
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(filePath, content.trim());
}

// Generate matching images for services
const svgs = [
  'public/images/services/photo_art.svg',
  'public/images/services/photo_commercial.svg',
  'public/images/services/video_tiktok.svg',
  'public/images/services/video_cinematic.svg',
  'public/images/services/montage_before.svg',
  'public/images/services/montage_after.svg',
  'public/images/services/web_demo.svg',
  'public/images/services/web_audio.svg',
  'public/images/services/app_concept.svg',
  'public/images/services/ai_mascot.svg',
  'public/images/services/ai_landscape.svg',
  'public/images/portfolio/photo_fashion_1.svg',
  'public/images/portfolio/photo_cyber_2.svg',
  'public/images/portfolio/photo_cyber_3.svg',
  'public/images/portfolio/video_tiktok_1.svg',
  'public/images/portfolio/video_cinematic_1.svg',
  'public/images/portfolio/web_cybersound.svg',
  'public/images/portfolio/ai_landscape_1.svg',
  'public/images/portfolio/montage_before_1.svg',
  'public/images/portfolio/montage_after_1.svg',
];

// Write fallback high-tech SVGs
svgs.forEach(file => {
  const base = path.basename(file, '.svg');
  writeSvg(file, `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="100%" height="100%">
  <defs>
    <linearGradient id="grad_${base}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0F1026"/>
      <stop offset="50%" stop-color="#05060D"/>
      <stop offset="100%" stop-color="#1A0B2E"/>
    </linearGradient>
    <radialGradient id="glow_${base}" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#8B5CF6" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="#05060D" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="800" height="600" fill="url(#grad_${base})"/>
  <circle cx="400" cy="300" r="250" fill="url(#glow_${base})"/>
  <rect x="50" y="50" width="700" height="500" rx="20" fill="none" stroke="rgba(139,92,246,0.3)" stroke-width="2"/>
  <circle cx="400" cy="270" r="70" fill="#131730" stroke="#00D2FF" stroke-width="3"/>
  <text x="400" y="280" font-family="Plus Jakarta Sans, sans-serif" font-weight="900" font-size="40" fill="#8B5CF6" text-anchor="middle">SONG4U</text>
  <text x="400" y="400" font-family="Plus Jakarta Sans, sans-serif" font-weight="800" font-size="24" fill="#FFFFFF" text-anchor="middle">${base.toUpperCase().replace(/_/g, ' ')}</text>
  <text x="400" y="435" font-family="Plus Jakarta Sans, sans-serif" font-weight="600" font-size="14" fill="#67E8F9" text-anchor="middle" letter-spacing="3">CREATIVE STUDIO SHOWCASE</text>
</svg>
  `);
});

console.log('Finished generating additional service graphics!');
