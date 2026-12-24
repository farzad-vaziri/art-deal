// Dependency-free snapshot of the same static pages served by Astro.
import { routes, renderPage } from '../src/site.ts';
import { mkdirSync, writeFileSync, cpSync } from 'node:fs';
for (const path of routes) {
  const folder = 'docs/' + path;
  mkdirSync(folder, {recursive:true});
  writeFileSync(folder + '/index.html', renderPage(path));
}
cpSync('public','docs',{recursive:true});
writeFileSync('docs/.nojekyll', '\n');
