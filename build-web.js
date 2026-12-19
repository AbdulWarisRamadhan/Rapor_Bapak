// Membangun docs/index.html: menanam web-src/app.js (di-transpile ke ES2017) langsung ke dalam HTML.
// Jalankan: npm install && npm run build:web
const fs = require('fs');
const esbuild = require('esbuild');
const src = fs.readFileSync('web-src/app.js', 'utf8').replace(/^\(function\(\)\{var v=document[^\n]*\n/, '');
const marker = "(function(){var v=document.getElementById('sidebarVersion');if(v)v.textContent='v2.4 • JS aktif ✔';})();\n";
const out = esbuild.transformSync(marker + src, { target: 'es2017', charset: 'utf8', minify: false }).code;
const safe = out.replace(/<\/script/gi, '<\\/script');
const tpl = fs.readFileSync('web-src/index.template.html', 'utf8');
fs.writeFileSync('docs/index.html', tpl.replace('<!--APP_INLINE-->', '<script>\n' + safe + '\n  </script>'));
console.log('OK docs/index.html dibangun (' + Math.round(safe.length / 1024) + ' KB JS inline)');
