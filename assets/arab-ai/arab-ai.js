/* Charts and language switching for /arab-ai/. Data is in data.js. */
const UI={en:{src:'Sources',tbl:'Table',copy:'Copy citation',done:'Copied',fail:'Select and copy: ',ar:'Arab-developed or Arab-operated',gl:'Global',rf:'Reference or financial item',yes:'Permitted',no:'Arab League members not listed',free:'No charge from Meta',paid:'Charged by Meta',item:'Item',val:'Value',eq:'English = 1.00',of:'of 22'},
ar:{src:'المصادر',tbl:'جدول',copy:'نسخ الإسناد',done:'تم النسخ',fail:'حدد النص وانسخه: ',ar:'عربي التطوير أو التشغيل',gl:'عالمي',rf:'مرجع أو بند مالي',yes:'مسموح',no:'أعضاء جامعة الدول العربية غير مدرجين',free:'من دون رسوم من ميتا',paid:'برسوم من ميتا',item:'البند',val:'القيمة',eq:'الإنجليزية = 1.00',of:'من 22'}};
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const fmt=v=>v>=1000?v.toLocaleString('en-US'):String(v);
function wid(f,v){if(f.scale==='log'){const a=Math.log10(f.min),b=Math.log10(f.max);return Math.max(1,(Math.log10(v)-a)/(b-a)*100)}return v/f.max*100}
function tipOn(e,text){e.dataset.tip=text}
function drawFig(f,L,opts={}){
 const u=UI[L],s=el('figure','fig'+(f.wide?' wide':''));s.id=f.id;
 const h=el(opts.h||'h3','',f.title[L]);s.append(h,el('p','sub',f.sub[L]));
 const box=el('div','plot');s.append(box);const un=f.unit||'';let rows=[],head=[u.item,u.val];
 if(f.type==='bars'){
  const ks=[...new Set(f.rows.map(r=>r.k))];
  if(ks.length>1){const g=el('div','lg');for(const k of ['arab','global','ref'])if(ks.includes(k)){const x=el('span');x.append(el('i',k),f.lg?.[k]?f.lg[k][L]:k==='arab'?u.ar:k==='global'?u.gl:u.rf);g.append(x)}box.append(g)}
  for(const r of f.rows){const d=r.d?r.d[L]:(f.dp?r.v.toFixed(f.dp):fmt(r.v))+un,q=el('div','br');q.append(el('span','',r.l[L]));const t=el('span','t'),b=el('span','b '+r.k);b.style.width='calc((100% - 92px)*'+(wid(f,r.v)/100).toFixed(4)+')';const ve=el('span','v',d);if(!/[\u0600-\u06ff]/.test(d))ve.dir='ltr';t.append(b,ve);q.append(t);tipOn(q,r.l[L]+': '+d);box.append(q);rows.push([r.l[L],d])}
 }else if(f.type==='pair'){
  const g=el('div','lg');for(const [k,n] of [['arab',f.an],['global',f.bn]]){const x=el('span');x.append(el('i',k),n[L]);g.append(x)}if(f.ref)g.append(el('span','',u.eq));box.append(g);head=[u.item,f.an[L],f.bn[L]];
  for(const r of f.rows){const q=el('div','pr');q.append(el('span','',r.l[L]));const w=el('span');const dp=f.ref?2:(f.max===100?1:0);for(const [k,v] of [['arab',r.a],['global',r.b]]){const t=el('span','t'),b=el('span','b '+k);b.style.width='calc((100% - 52px)*'+(v/f.max).toFixed(4)+')';t.append(b,el('span','v',v.toFixed(dp)+un));w.append(t)}q.append(w);tipOn(q,r.l[L]+': '+f.an[L]+' '+r.a.toFixed(dp)+un+' | '+f.bn[L]+' '+r.b.toFixed(dp)+un);box.append(q);rows.push([r.l[L],r.a.toFixed(dp)+un,r.b.toFixed(dp)+un])}
 }else if(f.type==='gate'){
  const g=el('div','gate'),a=el('div'),b=el('div');a.append(el('p','big','33'),el('h4','',u.yes));const lg=el('p','c');lg.textContent=u.free+': '+f.free.length+'   |   '+u.paid+': '+f.paid.length;a.append(lg);
  const c=el('div','chips');for(const x of f.paid)c.append(el('span','paid',x[L]));for(const x of f.free)c.append(el('span','',x[L]));a.append(c);
  b.append(el('p','big','0'),el('h4','',u.of==='of 22'?'Arab markets permitted, of 22':'سوق عربية مسموح بها من أصل 22'),el('p','c',u.no));const n=el('div','chips no');for(const x of f.league)n.append(el('span','',x[L]));b.append(n);g.append(a,b);box.append(g);
  rows=[...f.paid.map(x=>[x[L],u.paid]),...f.free.map(x=>[x[L],u.free]),...f.league.map(x=>[x[L],u.no])]
 }else if(f.type==='time'){const o=el('ol','time');for(const [d,t] of f.ev){const li=el('li');li.append(el('b','',d[L]),t[L]);o.append(li)}box.append(o)}
 else{const w=el('div','scroll'),t=el('table','mx'),th=el('thead'),tr=el('tr');for(const c of f.cols)tr.append(el('th','',c[L]));th.append(tr);const tb=el('tbody');for(const r of f.cells){const x=el('tr');r.forEach((c,i)=>{const d=el('td','',c[L]);d.dataset.l=f.cols[i][L];if(i===2&&/United States|China/.test(c.en))d.className='fgn';x.append(d)});tb.append(x)}t.append(th,tb);w.append(t);box.append(w)}
 s.append(el('p','note',f.note[L]));
 const m=el('p','meta');m.append(f.ver[L]+'. '+u.src+': ');f.src.forEach((i,j)=>{const a=el('a','','['+i+']');a.href=opts.refBase?opts.refBase+i:REFS[i].u;if(!opts.refBase){a.target='_blank';a.rel='noopener'}a.title=REFS[i].t;m.append(a,j<f.src.length-1?' ':'')});s.append(m);
 const ac=el('div','acts'),cb=el('button','',u.copy);cb.type='button';cb.onclick=async()=>{const t=f.title[L]+'\n'+f.sub[L]+'\n'+f.note[L]+'\n'+u.src+':\n'+f.src.map(i=>'['+i+'] '+REFS[i].t+' '+REFS[i].u).join('\n')+'\n'+CREDIT[L];try{await navigator.clipboard.writeText(t)}catch(e){const x=el('textarea');x.value=t;document.body.append(x);x.select();document.execCommand('copy');x.remove()}cb.textContent=u.done;setTimeout(()=>cb.textContent=u.copy,1600)};ac.append(cb);
 if(rows.length){const d=el('details'),sm=el('summary','',u.tbl);d.append(sm);const w=el('div','scroll'),t=el('table'),r0=el('tr');for(const c of head)r0.append(el('th','',c));t.append(r0);for(const r of rows){const x=el('tr');for(const c of r)x.append(el('td','',c));t.append(x)}w.append(t);d.append(w);ac.append(d)}
 s.append(ac);return s}
function tips(){const t=el('div');t.id='tip';document.body.append(t);addEventListener('pointermove',e=>{const q=e.target.closest?.('[data-tip]');if(!q||e.pointerType==='touch'){t.style.display='none';return}t.textContent=q.dataset.tip;t.style.display='block';const w=t.offsetWidth;t.style.left=Math.max(8,Math.min(innerWidth-w-8,e.clientX+14))+'px';t.style.top=Math.min(innerHeight-t.offsetHeight-8,e.clientY+16)+'px'})}

const Q=new URLSearchParams(location.search);
function startLang(def,ok){let l=Q.get('lang');if(!ok.includes(l)){l=null;try{l=localStorage.getItem('arabai-lang')}catch(e){}}return ok.includes(l)?l:def}
function setLang(l){const d=document.documentElement,one=l==='both'?'ar':l;d.classList.remove('L-en','L-ar','L-both');d.classList.add('L-'+l);d.lang=one==='ar'?'ar':'en-AU';d.dir=one==='ar'?'rtl':'ltr';
 try{localStorage.setItem('arabai-lang',l)}catch(e){}
 for(const b of document.querySelectorAll('[data-l]'))b.setAttribute('aria-pressed',b.dataset.l===l);
 for(const a of document.querySelectorAll('[data-page]'))a.href=a.dataset.page+'?lang='+one+(a.dataset.at?'#'+a.dataset.at:'')}
function goHash(){const h=location.hash.slice(1);if(h)document.getElementById(h)?.scrollIntoView()}
