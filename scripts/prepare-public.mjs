import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const hash=b=>createHash('sha256').update(b).digest('hex');
const raw=fs.readFileSync('runtime/compat-production/package-manifest.json');
assert.equal(hash(raw),'7cbc670b43e62e784120a05340b2c7835cb7e4c3b40f651e86c03c65fe234809');
const m=JSON.parse(raw),routes=JSON.parse(fs.readFileSync('src/recovered/routes.json','utf8'));
const pages=new Set(routes.map(r=>'dist-release/'+r.page+'.html'));
assert.equal(pages.size,112);
const keys=Object.keys(m.files).filter(k=>k.startsWith('dist-release/')&&!pages.has(k));
assert.equal(keys.length,900);
const root=path.resolve('.a1-release-public');
fs.mkdirSync(root,{recursive:true});
const expected=new Set();
for(const k of keys){const rel=k.slice('dist-release/'.length);assert(!rel.includes('..')&&!path.isAbsolute(rel));
 const data=fs.readFileSync(path.resolve('public',rel));assert.equal(hash(data),m.files[k],rel);
 const target=path.join(root,rel);fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,data);expected.add(rel);}
function walk(d){for(const n of fs.readdirSync(d)){const f=path.join(d,n),st=fs.lstatSync(f);
 assert(!st.isSymbolicLink(),f);if(st.isDirectory())walk(f);else assert(expected.has(path.relative(root,f).split(path.sep).join('/')), 'Unexpected generated public entry '+f)}}
walk(root);
console.log('900 exact public release files prepared; all historical Git media retained unchanged.');
