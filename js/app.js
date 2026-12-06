const DEF=['R','Z','X'];
const S={lang:/^es/i.test(navigator.language||'')?'es':'en',theme:matchMedia('(prefers-color-scheme:light)').matches?'light':'dark',keys:[...DEF],tab:'fire',sub:{},q:''};
try{Object.assign(S,JSON.parse(localStorage.getItem('eb')||'{}'))}catch(e){}
const save=()=>{try{const{q,...r}=S;localStorage.setItem('eb',JSON.stringify(r))}catch(e){}};
const $=s=>document.querySelector(s);
const ui=k=>T[S.lang][k];
const t=s=>{const p=s.split('|');return S.lang==='es'&&p.length>1?p[1]:p[0]};
const combo=k=>k.split(' ').map(x=>/^H\d$/.test(x)?`<span class="hold">${ui('hold')}</span><kbd>${S.keys[x[1]-1]}</kbd>`:/^\d$/.test(x)?`<kbd>${S.keys[x-1]}</kbd>`:`<span class="chip">${t(x)}</span>`).join('<i>›</i>');
const card=(x,tag)=>`<article class="card" title="${t(x.d)}"><div class="combo">${x.k?combo(x.k):`<span class="chip">${ui('passive')}</span>`}</div><h3>${t(x.n)}${x.p?`<small>${x.p} ${ui('pts')}</small>`:''}</h3>${x.c?`<span class="cond">${t(x.c)}</span>`:''}<p>${t(x.d)}</p>${tag?`<b class="tag">${tag}</b>`:''}</article>`;
const keyText=x=>x.k.split(' ').filter(a=>/^H?\d$/.test(a)).map(a=>S.keys[a.slice(-1)-1]).join('');

function render(){
  document.documentElement.dataset.theme=S.theme;document.documentElement.lang=S.lang;
  const el=DATA.find(d=>d.id===S.tab)||DATA[0];document.body.dataset.el=el.id;
  $('#title').textContent=ui('title');$('#search').placeholder=ui('search');
  $('#btnKeys').textContent='⌨ '+ui('keys');$('#btnLang').textContent=ui('lang');$('#btnTheme').textContent=S.theme==='dark'?'☀':'☾';
  $('#tabs').innerHTML=DATA.map(d=>`<button class="tab ${d.id===el.id&&!S.q?'on':''}" data-el="${d.id}">${d.icon} ${t(d.n)}</button>`).join('');
  const q=S.q.trim().toLowerCase(),app=$('#app');
  if(q){
    const all=DATA.flatMap(d=>[...d.base.map(x=>[x,d.icon]),...d.subs.flatMap(s=>s.moves.map(x=>[x,d.icon+' '+t(s.n)]))]);
    const hits=all.filter(([x])=>(t(x.n)+' '+t(x.d)+' '+(x.k?keyText(x):'')).toLowerCase().includes(q));
    app.className='one';app.innerHTML=`<section class="panel"><div class="grid">${hits.map(([x,g])=>card(x,g)).join('')||`<p>${ui('none')}</p>`}</div></section>`;return;
  }
  const si=Math.min(S.sub[el.id]||0,el.subs.length-1),sub=el.subs[si];
  app.className='';
  app.innerHTML=`<section class="panel"><h2>${ui('base')}</h2><div class="grid">${el.base.map(x=>card(x)).join('')}</div><p class="note"><b>${ui('note')}:</b> ${t(el.note)}</p></section>
  <section class="panel" style="--acc:${sub.c}"><h2>${ui('sub')}</h2><div class="subs">${el.subs.map((s,i)=>`<button class="sub ${i===si?'on':''}" style="--acc:${s.c}" data-sub="${i}">${t(s.n)}</button>`).join('')}</div><div class="grid">${sub.moves.map(x=>card(x)).join('')}</div></section>`;
}
function slots(){
  $('#slots').innerHTML=S.keys.map((k,i)=>`<div class="slot"><span>${ui('stance')} ${i+1}</span><button class="btn key" data-slot="${i}">${k}</button></div>`).join('');
  $('#dlgTitle').textContent=ui('kTitle');$('#dlgHelp').textContent=ui('kHelp');$('#dlgReset').textContent=ui('reset');$('#dlgClose').textContent=ui('close');
}
const nice=e=>e.key===' '?'SPACE':e.key.length===1?e.key.toUpperCase():e.key.replace('Arrow','');
let cap=null;
document.addEventListener('keydown',e=>{
  if(cap===null)return;e.preventDefault();
  if(e.key!=='Escape'){const k=nice(e),j=S.keys.indexOf(k);if(j>-1&&j!==cap)S.keys[j]=S.keys[cap];S.keys[cap]=k;save();render()}
  cap=null;slots();
},true);
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.el){S.tab=b.dataset.el;S.q='';$('#search').value=''}
  else if(b.dataset.sub){S.sub[S.tab]=+b.dataset.sub}
  else if(b.dataset.slot){cap=+b.dataset.slot;b.textContent=ui('press');return}
  else if(b.id==='btnKeys'){slots();$('#dlg').showModal();return}
  else if(b.id==='btnLang')S.lang=S.lang==='es'?'en':'es';
  else if(b.id==='btnTheme')S.theme=S.theme==='dark'?'light':'dark';
  else if(b.id==='dlgReset'){S.keys=[...DEF];slots()}
  else if(b.id==='dlgClose'){$('#dlg').close();return}
  else return;
  save();render();if($('#dlg').open)slots();
});
$('#search').addEventListener('input',e=>{S.q=e.target.value;render()});
render();
