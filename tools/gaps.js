// Lists curated (non-guide) tests that appear in no relation, grouped by section.  node tools/gaps.js
const fs=require('fs'),vm=require('vm'),path=require('path');
const root=path.join(__dirname,'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const scripts=[...html.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
const el=()=>({style:{},classList:{add(){},remove(){},toggle(){},contains(){return false}},addEventListener(){},appendChild(){},querySelector(){return el()},setAttribute(){},getAttribute(){return null}});
const ctx={console,Image:function(){},URL:{},Blob:function(){},FileReader:function(){},localStorage:{getItem(){return null},setItem(){}},matchMedia:()=>({matches:false}),document:{getElementById:()=>el(),documentElement:el(),createElement:el},location:{hash:''},history:{length:1},setInterval(){},clearInterval(){},confirm(){},alert(){},addEventListener(){},scrollTo(){}};
ctx.window=ctx;vm.createContext(ctx);
scripts.forEach(s=>vm.runInContext(fs.readFileSync(path.join(root,s),'utf8'),ctx,{filename:s}));
const L=ctx.Lab,used=new Set();
Object.values(L.relations).forEach(r=>r.tests.forEach(x=>used.add(x.id)));
const by={};
Object.values(L.tests).filter(t=>!/^g/.test(t.section)&&!used.has(t.id)).forEach(t=>{(by[t.section]=by[t.section]||[]).push(t.id+' ('+(t.questions||[]).length+'q): '+t.title)});
let n=0;Object.keys(by).forEach(k=>{console.log('\n['+k+']');by[k].forEach(x=>{console.log('  '+x);n++})});
console.log('\nTotal without relation:',n,'| relations:',Object.keys(L.relations).length);
if(process.argv[2]==='ids'){console.log(Object.values(L.tests).filter(t=>!/^g/.test(t.section)).map(t=>t.id+' ['+t.section+']').join('\n'));console.log('\nRELATIONS');Object.values(L.relations).forEach(r=>console.log(r.id+': '+r.tests.map(x=>x.id).join(',')))}
if(process.argv[2]==='dump'){process.argv.slice(3).forEach(id=>{const t=L.tests[id];console.log('\n=== '+id+': '+t.title);console.log(t.summary);(t.theory||[]).forEach(b=>console.log('-- '+b.h+': '+b.html.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').slice(0,800)))})}
