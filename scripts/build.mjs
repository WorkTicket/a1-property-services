import {spawnSync} from 'node:child_process';
import {writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
await import('./prepare-public.mjs');
const release=process.argv[2]==='release';
const astro=fileURLToPath(new URL('../node_modules/astro/bin/astro.mjs',import.meta.url));
const result=spawnSync(process.execPath,[astro,'build'],{stdio:'inherit',env:{...process.env,A1_RELEASE_BUILD:release?'1':'0',ASTRO_TELEMETRY_DISABLED:'1'}});
if(result.status!==0)process.exit(result.status||1);
if(!release){
 await writeFile(new URL('../dist/robots.txt',import.meta.url),'User-agent: *\nDisallow: /\n');
 await writeFile(new URL('../dist/sitemap.xml',import.meta.url),'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"/>');
}
