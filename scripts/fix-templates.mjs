import { readFileSync, writeFileSync, readdirSync, statSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const featuresDir = join(__dirname, '..', 'src', 'app', 'features');

function walk(dir) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) walk(full);
    else if (entry.endsWith('.component.html')) {
      let content = readFileSync(full, 'utf-8');
      content = content.replace(/<app-skeleton[^/]*\/>/g, '<p>Loading...</p>');
      writeFileSync(full, content);
    }
  }
}

walk(featuresDir);
console.log('Fixed feature templates');
