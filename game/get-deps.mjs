// Fetches the two build dependencies from the npm registry with integrity checks (use if npm itself is unavailable).
import {createHash} from 'crypto';import fs from 'fs';import {execFileSync} from 'child_process';
const plat=`@esbuild/${process.platform}-${process.arch}`;
let ver={};
for(const n of ['three','esbuild',plat]){
  const m=await (await fetch(`https://registry.npmjs.org/${n.replace('/','%2f')}/${n===plat?ver.esbuild:'latest'}`)).json();
  ver[n]=m.version;const b=Buffer.from(await (await fetch(m.dist.tarball)).arrayBuffer());
  const [alg,h]=m.dist.integrity.split('-');if(createHash(alg).update(b).digest('base64')!==h)throw Error('integrity '+n);
  const d='node_modules/'+n;fs.mkdirSync(d,{recursive:true});fs.writeFileSync('node_modules/t.tgz',b);
  execFileSync('tar',['-xzf','node_modules/t.tgz','-C',d,'--strip-components=1']);console.log(n,m.version,'ok');
}
fs.rmSync('node_modules/t.tgz');
