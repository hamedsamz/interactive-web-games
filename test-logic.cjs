const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
class E {
 constructor(tag='div'){this.tagName=tag.toUpperCase();this.children=[];this.dataset={};this.style={};this.listeners={};this.attrs={};this.textContent='';this.value='';this.className='';this.hidden=false;this.disabled=false;this.open=false;this.classList={toggle:(s,on)=>{let classes=new Set(this.className.split(' '));on?classes.add(s):classes.delete(s);this.className=[...classes].join(' ')},add:s=>this.classList.toggle(s,true),remove:s=>this.classList.toggle(s,false)}}
 append(...els){this.children.push(...els)}
 replaceChildren(...els){this.children=els}
 setAttribute(k,v){this.attrs[k]=v}
 addEventListener(k,f){(this.listeners[k]??=[]).push(f)}
 click(){if(!this.disabled){this.onclick?.();for(const f of this.listeners.click||[])f({target:this})}}
 showModal(){this.open=true}
 close(){this.open=false}
 get lastElementChild(){return this.children.at(-1)}
 set innerHTML(s){this._innerHTML=s;this.children=[];if(s.includes('<span></span>'))this.children.push(new E('span'));if(s.includes('id="word"'))this.onWord?.()}
 get innerHTML(){return this._innerHTML||''}
}
function sandbox(name,lang='en'){
 let text=fs.readFileSync(require('node:path').join(__dirname,name+'.html'),'utf8'),src=text.match(/<script>([\s\S]*?)<\/script>/)[1];
 const elements={};const get=id=>elements[id]??=(new E());
 for(const m of text.matchAll(/id="([^"]+)"/g))get(m[1]);
 const colors=[0,1,2,3].map(i=>{const el=new E('button');el.dataset.color=''+i;el.disabled=true;return el});
 let now=1000,timers=[],keys=[],local={};
 function flatten(el){return [el,...el.children.flatMap(flatten)]}
 const doc={getElementById:get,createElement:tag=>new E(tag),querySelectorAll:s=>s==='[data-color]'?colors:Object.values(elements).flatMap(flatten).filter(e=>s==='[data-letter]'?e.dataset.letter:e.className.split(' ').includes('key')),addEventListener:(k,f)=>{if(k==='keydown')keys.push(f)},hidden:false};
 get('arena').onWord=()=>{elements.word=new E()};
 const ctx=vm.createContext({document:doc,HTMLInputElement:class{},performance:{now:()=>now},Date:class extends Date{static now(){return now}},Math,console,localStorage:{getItem:k=>local[k],setItem:(k,v)=>local[k]=v},navigator:{clipboard:{writeText:()=>Promise.resolve()}},setInterval:f=>(timers.push(f),timers.length),clearInterval:()=>{},setTimeout:()=>{},confirm:()=>true});
 vm.runInContext(src,ctx);
 return {get,colors,ctx,keys,advance:ms=>{now+=ms;for(const f of timers)f()},run:code=>vm.runInContext(code,ctx),text,local};
}
for(const lang of ['en']){
 let w=sandbox('word-game',lang);
 assert.equal(w.get('board').children.length,6);
 const ans=w.run('answer');assert.equal(ans.length,5);
 if(lang==='en'){
 assert.equal(w.run('WORDS.every(w=>/^[A-Z]{5}$/.test(w))'),true);
 assert.deepEqual(Array.from(w.run("score('APPLE','AMPLE')")),['green','red','green','green','green']);
 }
 for(const ch of ans)w.run('press('+JSON.stringify(ch)+')');
 w.run("press('Enter')");
 assert.equal(w.run('ended'),true);
 assert.equal(w.run('history.length'),1);
 assert.equal(w.get('share').hidden,false);
 w.get('new').onclick();assert.equal(w.run('ended'),false);
 assert.notEqual(w.run('answer'),ans);
 console.log('Word Hunt',lang,'passed');
 let c=sandbox('color-game',lang);
 assert.equal(c.colors.length,4);c.get('start').click();
 let hex=c.get('word').style.color;let index=['#ff7c92','#70b7ff','#64dfae','#f8df83'].indexOf(hex);assert(index>=0);
 c.colors[index].click();assert.equal(Number(c.get('score').textContent.replace(/[۰-۹]/g,ch=>ch.charCodeAt(0)-1776)),10);
 c.advance(31000);assert.equal(c.colors.every(b=>b.disabled),true);
 assert.equal(Object.values(c.local)[0],'10');assert(c.get('arena').innerHTML.includes(lang==='en'?'Time is up':'چالش تموم شد'));
 console.log('Color game',lang,'passed');
 let x=sandbox('crossword',lang);
 assert.equal(x.get('board').children.length,42);
 let clues=[...x.get('across').children,...x.get('down').children];assert.equal(clues.length,6);
 x.get('hint').onclick();assert.equal(Number(x.get('hints').textContent.replace(/[۰-۹]/g,ch=>ch.charCodeAt(0)-1776)),1);
 const answers=lang==='en'?['CLOUD','PLANT','LEMON','LAMP','CRANE','DUSK']:['بازار','مدرسه','پنجره','سلام','باران','رعد'];
 answers.forEach((a,i)=>{clues[i].onclick();x.get('answer').value=a;x.get('form').onsubmit({preventDefault(){}})});
 assert(x.get('status').textContent.includes(lang==='en'?'Puzzle complete':'جدول رو کامل کردی'));
 assert(x.get('submit').disabled);
 x.get('confirmReset').onclick();assert(!x.get('submit').disabled);
 console.log('Crossword',lang,'passed');
}
