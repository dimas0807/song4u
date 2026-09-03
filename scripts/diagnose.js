import http from 'http';
import fs from 'fs';
import path from 'path';

async function testServer() {
  console.log('=== STARTING DEEP DIAGNOSTICS FOR SONG4U WEBSITE ===\n');

  // 1. Check dist files existence
  const distPath = path.resolve('dist');
  console.log('1. Checking dist folder at:', distPath);
  if (!fs.existsSync(distPath)) {
    console.error('❌ dist folder does not exist!');
    return;
  }
  const distFiles = fs.readdirSync(distPath);
  console.log('   Files in dist:', distFiles);

  // 2. Check dist/index.html content
  const indexPath = path.join(distPath, 'index.html');
  const indexContent = fs.readFileSync(indexPath, 'utf-8');
  console.log('\n2. Checking dist/index.html content:');
  console.log('   Length:', indexContent.length, 'bytes');

  // Check script tags
  const jsMatch = indexContent.match(/src="(\/assets\/[^"]+\.js)"/);
  const cssMatch = indexContent.match(/href="(\/assets\/[^"]+\.css)"/);
  
  if (jsMatch) {
    const jsPath = path.join(distPath, jsMatch[1]);
    console.log('   Referenced JS:', jsMatch[1], 'Exists on disk?', fs.existsSync(jsPath));
    if (fs.existsSync(jsPath)) {
      const jsSize = fs.statSync(jsPath).size;
      console.log('   JS file size:', (jsSize / 1024).toFixed(2), 'KB');
    }
  } else {
    console.warn('⚠️ No JS bundle reference found in dist/index.html!');
  }

  if (cssMatch) {
    const cssPath = path.join(distPath, cssMatch[1]);
    console.log('   Referenced CSS:', cssMatch[1], 'Exists on disk?', fs.existsSync(cssPath));
    if (fs.existsSync(cssPath)) {
      const cssSize = fs.statSync(cssPath).size;
      console.log('   CSS file size:', (cssSize / 1024).toFixed(2), 'KB');
    }
  }

  // 3. Check for potential DOM and script bugs
  console.log('\n3. Code Analysis for potential crashes/black screens:');
  
  // Check main.tsx
  const mainTsx = fs.readFileSync(path.resolve('src/main.tsx'), 'utf-8');
  console.log('   src/main.tsx has getElementById without null check:', mainTsx.includes('document.getElementById(\'root\')!'));
  
  // Check heavy blur filters in css/components
  const indexCss = fs.readFileSync(path.resolve('src/index.css'), 'utf-8');
  console.log('   CSS backdrop-filters count:', (indexCss.match(/backdrop-filter/g) || []).length);

  // Check images
  const images = [
    'public/images/hero_desktop_reference.jpg',
    'public/images/mascot_poster_reference.jpg',
    'public/favicon.svg'
  ];
  console.log('\n4. Checking key image files:');
  for (const img of images) {
    const fullPath = path.resolve(img);
    if (fs.existsSync(fullPath)) {
      console.log(`   ✅ ${img} (${(fs.statSync(fullPath).size / 1024).toFixed(1)} KB)`);
    } else {
      console.log(`   ❌ MISSING: ${img}`);
    }
  }

  console.log('\n=== DIAGNOSTICS COMPLETE ===');
}

testServer().catch(console.error);
