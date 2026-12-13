const fs=require('fs'),vm=require('vm'),path=require('path');
const root=path.join(__dirname,'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const scripts=[...html.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
const el=()=>({style:{},classList:{add(){},remove(){},toggle(){},contains(){return false}},addEventListener(){},appendChild(){},querySelector(){return el()},setAttribute(){},getAttribute(){return null}});
const ctx={console,Image:function(){},URL:{},Blob:function(){},FileReader:function(){},localStorage:{getItem(){return null},setItem(){}},matchMedia:()=>({matches:false}),document:{getElementById:()=>el(),documentElement:el(),createElement:el},location:{hash:''},history:{length:1},setInterval(){},clearInterval(){},confirm(){},alert(){},addEventListener(){},scrollTo(){}};
ctx.window=ctx;vm.createContext(ctx);
for(const s of scripts){try{vm.runInContext(fs.readFileSync(path.join(root,s),'utf8'),ctx,{filename:s})}catch(e){console.error(s,e.message)}}
const strip=h=>String(h).replace(/<\/tr>/g,'\n').replace(/<\/t[dh]>/g,' | ').replace(/<[^>]+>/g,'').replace(/[ \t]+/g,' ');
ctx.Lab.cases.forEach((c,i)=>{
 console.log(`\n### ${i+1}. [${c.id}] ${c.title}\nSTEM: ${c.stem}\nTESTS: ${c.tests.join(',')}\nLABS:\n${strip(c.labs)}`);
 c.steps.forEach((s,j)=>console.log(`  Q${j+1}: ${s.q}\n  A${j+1}: ${strip(s.a)}`));
});
console.error('cases',ctx.Lab.cases.length,'tests',Object.keys(ctx.Lab.tests).length);
