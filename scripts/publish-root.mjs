import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const dist = path.join(root, 'dist');

if (!fs.existsSync(path.join(dist, 'index.html'))) {
  throw new Error('dist/index.html is missing. Run npm run build first.');
}

const managed = [
  'assets',
  'index.html',
  'robots.txt',
  'sitemap.xml',
  'llms.txt',
  'humans.txt',
  'manifest.webmanifest',
  'favicon.svg',
  'Santosh-Rangavajjula-Product-Manager-CV.pdf',
  'CNAME',
];

for (const entry of managed) {
  fs.rmSync(path.join(root, entry), { recursive: true, force: true });
}

for (const entry of fs.readdirSync(dist)) {
  fs.cpSync(path.join(dist, entry), path.join(root, entry), { recursive: true });
}

fs.writeFileSync(path.join(root, '.nojekyll'), '');
console.log('Published production build to repository root for GitHub Pages.');
