// 웹사이트 파일(상위 폴더)을 앱 안에 넣을 www 폴더로 복사
const fs = require('fs'), path = require('path');
const src = path.join(__dirname, '..'), out = path.join(__dirname, 'www');
fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out);
for (const f of ['manifest.json', 'privacy.html', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png'])
  fs.copyFileSync(path.join(src, f), path.join(out, f));
let html = fs.readFileSync(path.join(src, 'index.html'), 'utf8');
// 앱 시작 로딩 화면(검정 배경 + 작은 로고 + 5칸 로딩바)을 <body> 바로 뒤에 넣어요. 안드로이드·아이폰 앱에서만 보여요.
if (!/<body[^>]*>/.test(html)) throw new Error('index.html에서 <body>를 찾지 못함');
html = html.replace(/<body[^>]*>/, m => m + '\n' + fs.readFileSync(path.join(__dirname, 'splash-loader.html'), 'utf8'));
fs.writeFileSync(path.join(out, 'index.html'), html);
fs.copyFileSync(path.join(__dirname, 'splash-logo.png'), path.join(out, 'splash-logo.png'));
console.log('copied web files to native/www');
