const fs=require('fs'),vm=require('vm'),path=require('path');
const root=path.join(__dirname,'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const scripts=[...html.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
const el=()=>({style:{},classList:{add(){},remove(){},toggle(){},contains(){return false}},addEventListener(){},appendChild(){},querySelector(){return el()},setAttribute(){},getAttribute(){return null}});
const ctx={console,Image:function(){},URL:{},Blob:function(){},FileReader:function(){},localStorage:{getItem(){return null},setItem(){}},matchMedia:()=>({matches:false}),document:{getElementById:()=>el(),documentElement:el(),createElement:el},location:{hash:''},history:{length:1},setInterval(){},clearInterval(){},confirm(){},alert(){},addEventListener(){},scrollTo(){}};
ctx.window=ctx;vm.createContext(ctx);
for(const s of scripts){try{vm.runInContext(fs.readFileSync(path.join(root,s),'utf8'),ctx,{filename:s})}catch(e){}}
const used=new Set();ctx.Lab.cases.forEach(c=>c.tests.forEach(t=>used.add(t)));
const cur=Object.values(ctx.Lab.tests).filter(t=>!/^g/.test(t.section));
console.log('curated',cur.length);
cur.filter(t=>!used.has(t.id)).forEach(t=>console.log(t.id.padEnd(26),t.section.padEnd(10),t.title||t.name||''));
