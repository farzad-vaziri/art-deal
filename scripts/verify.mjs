import { routes } from '../src/site.ts';
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
for (const path of routes) {
  const base = resolve('docs',path);
  const html = readFileSync(resolve(base,'index.html'),'utf8');
  for(const [,url] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(https:|#)/.test(url)) continue;
    if(!existsSync(resolve(base, url + (url.endsWith('/') ? 'index.html' : ''))))
      throw Error(path+" has missing link "+url);
  }
  if (!html.includes('<h1') || html.includes('undefined')) throw Error(path+' markup');
}
console.log(routes.length+' pages verified');
