import fs from 'node:fs';import path from 'node:path';import assert from 'node:assert/strict';import {createHash} from 'node:crypto';
const base=path.resolve('runtime/compat-production'),out=path.resolve('runtime/compat-production-output-v55-gallery-unrouted');
const hash=b=>createHash('sha256').update(b).digest('hex');
const raw=fs.readFileSync(path.join(base,'package-manifest.json'));
assert.equal(hash(raw),'9f7740ba1c4b38a73e7bedc548205982222e547159791c60283ac4a1f9e402e7');
const m=JSON.parse(raw);assert.equal(m.artifact,'f1adc85b66b2ad5b29633597a5872827a6dfc27ebc72c427b536bb406d61a86d');
assert(!fs.existsSync(out),'Use a fresh output path; preserve previous evidence.');
fs.mkdirSync(out,{recursive:true});for(const n of ['candidate-entry.mjs','production-entry.mjs','paths.mjs','wrangler.json'])fs.copyFileSync(path.join(base,n),path.join(out,n));
fs.cpSync(path.join(base,'backend'),path.join(out,'backend'),{recursive:true});fs.cpSync('dist-release',path.join(out,'dist-release'),{recursive:true});
const seen=new Set(),frontend=createHash('sha256');
function walk(d){for(const n of fs.readdirSync(d).sort()){const f=path.join(d,n),st=fs.lstatSync(f);assert(!st.isSymbolicLink(),f);if(st.isDirectory())walk(f);else{assert(st.isFile(),f);const k=path.relative(out,f).split(path.sep).join('/'),buf=fs.readFileSync(f);assert.equal(hash(buf),m.files[k],k);seen.add(k);if(k.startsWith('dist-release/'))frontend.update(k.slice(13)).update('\0').update(buf)}}}
walk(out);assert.equal(seen.size,1028);assert.deepEqual([...seen].sort(),Object.keys(m.files).sort());assert.equal(frontend.digest('hex'),m.artifact);
console.log('Exact 1028-file production compatibility package, 1015 frontend files, verified without upload.');
