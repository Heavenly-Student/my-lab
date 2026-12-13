// node tools/check-cases.js : every case has unique id, existing linked tests, >=3 steps, balanced HTML; lists tests still without a case
const fs=require('fs'),vm=require('vm'),path=require('path');
const root=path.join(__dirname,'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const scripts=[...html.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
const el=()=>({style:{},classList:{add(){},remove(){},toggle(){},contains(){return false}},addEventListener(){},appendChild(){},querySelector(){return el()},setAttribute(){},getAttribute(){return null}});
const ctx={console,Image:function(){},URL:{},Blob:function(){},FileReader:function(){},localStorage:{getItem(){return null},setItem(){}},matchMedia:()=>({matches:false}),document:{getElementById:()=>el(),documentElement:el(),createElement:el},location:{hash:''},history:{length:1},setInterval(){},clearInterval(){},confirm(){},alert(){},addEventListener(){},scrollTo(){}};
ctx.window=ctx;vm.createContext(ctx);
for(const s of scripts){try{vm.runInContext(fs.readFileSync(path.join(root,s),'utf8'),ctx,{filename:s})}catch(e){console.log('LOAD ERROR',s,e.message)}}
const L=ctx.Lab,ids={},errs=[],used=new Set();
const voidT=new Set('br hr img input meta link'.split(' '));
function bal(s){const st=[];const re=/<(\/?)([a-zA-Z][a-zA-Z0-9]*)[^>]*?(\/?)>/g;let m;while((m=re.exec(s))){const n=m[2].toLowerCase();if(voidT.has(n)||m[3])continue;if(m[1]){if(st.pop()!==n)return false}else st.push(n)}return st.length===0}
L.cases.forEach(c=>{
 if(ids[c.id])errs.push('duplicate case id '+c.id);ids[c.id]=1;
 c.tests.forEach(t=>{used.add(t);if(!L.tests[t])errs.push(c.id+': unknown test '+t)});
 if(!c.steps||c.steps.length<3)errs.push(c.id+': fewer than 3 steps');
 if(!bal(c.labs))errs.push(c.id+': unbalanced labs HTML');
 c.steps.forEach((s,i)=>{if(!s.q||!s.a)errs.push(c.id+': empty step '+(i+1));if(!bal(s.q)||!bal(s.a))errs.push(c.id+': unbalanced step '+(i+1))});
});
const cur=Object.values(L.tests).filter(t=>!/^g/.test(t.section));
const left=cur.filter(t=>!used.has(t.id)).map(t=>t.id);
console.log('cases',L.cases.length,'curated tests',cur.length,'without a case:',left.length?left.join(', '):'none');
console.log('ERRORS',errs.length);errs.forEach(e=>console.log(' ',e));
process.exit(errs.length?1:0);
