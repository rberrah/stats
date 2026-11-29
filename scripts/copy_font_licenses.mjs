import fs from 'node:fs';
import path from 'node:path';
// Include the unmodified upstream license/copyright notices with the self-hosted webfonts.
const target='build/font-licenses';
fs.mkdirSync(target,{recursive:true});
for(const name of ['inter','jetbrains-mono','source-serif-4']){
 const root=path.join('node_modules','@fontsource-variable',name);
 const candidates=fs.readdirSync(root).filter(x=>/^(license|ofl|copyright|notice)(\..*)?$/i.test(x)&&fs.statSync(path.join(root,x)).isFile());
 if(!candidates.length)throw Error('Missing font license: '+name);
 for(const file of candidates)fs.copyFileSync(path.join(root,file),path.join(target,name+'-'+file));
}
