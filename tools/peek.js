const fs=require('fs'),vm=require('vm'),path=require('path');
const root=path.join(__dirname,'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const scripts=[...html.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
const el=()=>({style:{},classList:{add(){},remove(){},toggle(){},contains(){return false}},addEventListener(){},appendChild(){},querySelector(){return el()},setAttribute(){},getAttribute(){return null}});
const ctx={console,Image:function(){},URL:{},Blob:function(){},FileReader:function(){},localStorage:{getItem(){return null},setItem(){}},matchMedia:()=>({matches:false}),document:{getElementById:()=>el(),documentElement:el(),createElement:el},location:{hash:''},history:{length:1},setInterval(){},clearInterval(){},confirm(){},alert(){},addEventListener(){},scrollTo(){}};
ctx.window=ctx;vm.createContext(ctx);
for(const s of scripts){try{vm.runInContext(fs.readFileSync(path.join(root,s),'utf8'),ctx,{filename:s})}catch(e){}}
const strip=h=>String(h).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ');
process.argv.slice(2).forEach(id=>{const t=ctx.Lab.tests[id];console.log('\n=====',id,'keys:',Object.keys(t).join(','));
 (t.theory||[]).forEach(b=>console.log(' -',b.h+':',strip(b.html).slice(0,420)));
 if(t.ranges)console.log(' RANGES',JSON.stringify(t.ranges).slice(0,500));});
