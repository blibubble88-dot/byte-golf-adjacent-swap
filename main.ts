// make.fun entry
const fs=require('fs'),p='/input/',f=fs.readdirSync(p)[0];fs.mkdirSync('/output',{recursive:true});fs.writeFileSync('/output/'+f.slice(0,-3)+'.out',fs.readFileSync(p+f,'utf8').split('\n').slice(0,-1).map(l=>[...l].map((c,i,a)=>a[i^1]??c).join('')).join('\n')+'\n')
