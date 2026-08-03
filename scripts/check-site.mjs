import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const sourceHtml = 'source/index.html';
const required = [sourceHtml, 'public/robots.txt', 'public/sitemap.xml', 'public/llms.txt', 'public/humans.txt', 'public/manifest.webmanifest'];
const failures = [];

for (const file of required) {
  if (!fs.existsSync(path.join(root, file))) failures.push(`Missing ${file}`);
}

const textFiles = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === 'dist' || entry.name === '.git') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (/\.(html|js|css|txt|xml|json)$/.test(entry.name)) textFiles.push(full);
  }
}
walk(root);
for (const file of textFiles) {
  if (fs.readFileSync(file, 'utf8').includes('—')) failures.push(`Em dash found in ${path.relative(root, file)}`);
}

const html = fs.readFileSync(path.join(root, sourceHtml), 'utf8');
for (const token of ['application/ld+json', 'Santosh Bharadwaj Rangavajjula', 'Product Manager', 'Google Scholar', 'og:title']) {
  if (!html.includes(token)) failures.push(`index.html missing ${token}`);
}
if (!/<main[\s>]/.test(html) || !/<h1[\s>]/.test(html)) failures.push('Semantic main or h1 missing');

if (failures.length) {
  console.error(failures.join('\n'));
  process.exit(1);
}
console.log(`Site checks passed: ${required.length} discovery files, ${textFiles.length} text assets, semantic content and no em dashes.`);
