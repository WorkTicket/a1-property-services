import {readFile, stat} from 'node:fs/promises';
import { resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url));
const manifest = JSON.parse(await readFile(resolve(root,'src/recovered/routes.json'),'utf8'));
const routeSet = new Set(manifest.map(r => r.url_path));
const buildSet = new Set(manifest.map(r => r.page));
if (routeSet.size !== manifest.length || buildSet.size !== manifest.length) throw Error('Duplicate route or output path');
const sitemap = await readFile(resolve(root,'public/sitemap.xml'),'utf8');
const canonical = new Set([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>new URL(m[1]).pathname.replace(/\/$/,'')||'/'));
const actual = manifest.filter(r=>r.canonical!==false).map(r=>r.url_path);
if (canonical.size !== actual.length || actual.some(p=>!canonical.has(p))) throw Error('Sitemap/route inventory mismatch');
const testBuild = process.argv.includes('--build');
const fragmentRoot = resolve(root,'src/recovered')+sep;
for (const route of manifest) {
  if (!Array.isArray(route.fragments) || !route.fragments.length) throw Error('Missing source fragments: '+route.url_path);
  const paths = route.fragments.map(fragment => resolve(root,'src/pages',fragment));
  if (paths.some(p=>!p.startsWith(fragmentRoot))) throw Error('Fragment outside source inventory');
  const content = (await Promise.all(paths.map(p=>readFile(p,'utf8')))).join('');
  if (!/<!doctype html>/i.test(content) || !/<\/html>\s*$/i.test(content)) throw Error('Invalid document boundary: '+route.url_path);
  if (content.includes('__CF$cv$params') || content.includes('/cdn-cgi/challenge-platform/')) throw Error('Ephemeral edge challenge leaked into source: '+route.url_path);
  if (testBuild) {
    const built = await readFile(resolve(root,'dist',route.page+'.html'),'utf8');
    if (built!==content) throw Error('Build/source byte mismatch: '+route.url_path);
  }
}
console.log(`${testBuild?'Build':'Source'} validated: ${manifest.length} routes, ${canonical.size} canonicals.`);
