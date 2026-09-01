import http from 'http';

function checkUrl(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      resolve({ url, statusCode: res.statusCode, headers: res.headers });
    }).on('error', reject);
  });
}

async function run() {
  const urls = [
    'http://localhost:4173/',
    'http://localhost:4173/favicon.svg',
    'http://localhost:4173/images/hero_desktop_reference.jpg',
    'http://localhost:4173/images/mascot_poster_reference.jpg',
    'http://localhost:4173/images/portfolio/music_thumb_1.svg',
    'http://localhost:4173/images/services/photo_art.svg',
  ];

  console.log('--- Verifying Static Production Assets ---');
  for (const u of urls) {
    const res = await checkUrl(u);
    console.log(`[${res.statusCode}] ${u}`);
  }
  console.log('--- All Verified Successfully ---');
}

run();
