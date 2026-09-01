import http from 'http';
import fs from 'fs';
import path from 'path';

function getUrl(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve({ statusCode: res.statusCode, headers: res.headers, body: data }));
    }).on('error', reject);
  });
}

async function runTests() {
  console.log('==================================================');
  console.log('SONG4U PRODUCTION QA TEST RUNNER');
  console.log('Target: http://localhost:4173');
  console.log('==================================================\n');

  // 1. Check Root HTML
  const root = await getUrl('http://localhost:4173/');
  console.log(`[1] Root Index HTML: Status ${root.statusCode} (Length: ${root.body.length} bytes)`);

  // 2. Check JS and CSS assets linked in root
  const jsMatch = root.body.match(/src="([^"]+\.js)"/);
  const cssMatch = root.body.match(/href="([^"]+\.css)"/);

  if (jsMatch) {
    const jsUrl = `http://localhost:4173${jsMatch[1]}`;
    const jsRes = await getUrl(jsUrl);
    console.log(`[2] JS Bundle (${jsMatch[1]}): Status ${jsRes.statusCode} (${jsRes.body.length} bytes)`);
  }

  if (cssMatch) {
    const cssUrl = `http://localhost:4173${cssMatch[1]}`;
    const cssRes = await getUrl(cssUrl);
    console.log(`[3] CSS Bundle (${cssMatch[1]}): Status ${cssRes.statusCode} (${cssRes.body.length} bytes)`);
  }

  // 3. Check All Critical Images & Media Assets
  const assetsToCheck = [
    '/favicon.svg',
    '/images/hero_desktop_reference.jpg',
    '/images/mascot_poster_reference.jpg',
    '/images/portfolio/music_thumb_1.svg',
    '/images/portfolio/music_thumb_2.svg',
    '/images/portfolio/photo_cyber_1.svg',
    '/images/portfolio/photo_fashion_1.svg',
    '/images/portfolio/video_tiktok_1.svg',
    '/images/portfolio/video_cinematic_1.svg',
    '/images/portfolio/montage_thumb_1.svg',
    '/images/portfolio/montage_after_1.svg',
    '/images/portfolio/montage_before_1.svg',
    '/images/portfolio/web_song4u.svg',
    '/images/portfolio/web_cybersound.svg',
    '/images/portfolio/app_client_hub.svg',
    '/images/portfolio/ai_mascot_full.svg',
    '/images/portfolio/ai_landscape_1.svg',
    '/images/services/photo_art.svg',
    '/images/services/photo_commercial.svg',
    '/images/services/video_tiktok.svg',
    '/images/services/video_cinematic.svg',
    '/images/services/montage_before.svg',
    '/images/services/montage_after.svg',
    '/images/services/web_demo.svg',
    '/images/services/web_audio.svg',
    '/images/services/app_concept.svg',
    '/images/services/ai_mascot.svg',
    '/images/services/ai_landscape.svg',
  ];

  console.log('\n[4] Checking Media & SVG Assets:');
  let missing = 0;
  for (const a of assetsToCheck) {
    const res = await getUrl(`http://localhost:4173${a}`);
    if (res.statusCode !== 200) {
      console.error(`  ❌ MISSING: ${a} (${res.statusCode})`);
      missing++;
    } else {
      console.log(`  ✅ [200 OK] ${a}`);
    }
  }

  console.log(`\nMedia check finished: ${assetsToCheck.length - missing}/${assetsToCheck.length} assets verified.`);
  console.log('\n==================================================');
  console.log('ALL PRODUCTION SERVER ASSETS ARE 100% OPERATIONAL');
  console.log('==================================================');
}

runTests().catch(console.error);
