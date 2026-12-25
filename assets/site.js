{
const $=i=>document.getElementById(i),A=(q,r=document)=>[...r.querySelectorAll(q)],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(self!==top)document.documentElement.classList.add('framed'); // printing is blocked inside a frame

// ---------- published reports: add a new one at the top. type is 'Company' or 'Comparison' ----------
const REPORTS=[
 {id:'amazon',pdf:'HC-Research-Amazon-December-2026.pdf',date:'2026-12',type:'Company',title:'Amazon',text:'Cloud growth is the fastest in nearly five years, paid for with negative free cash flow. The return looks fair, with little room for error.',facts:[['View','Positive, with a thin margin of safety'],['Price','$274.21'],['Five-year middle case','$437']]},
 {id:'meli-asts',pdf:'HC-Research-MercadoLibre-vs-AST-SpaceMobile-December-2026.pdf',date:'2026-12',type:'Comparison',title:'MercadoLibre vs AST SpaceMobile',text:'Average returns over five years look similar. The losses if things go badly do not: 30% for one and more than 90% for the other.',facts:[['Preferred','MercadoLibre'],['Covers','Price ranges for 12 months and 5 years']]},
 {id:'ddog',pdf:'HC-Research-Datadog-vs-Dynatrace-December-2026.pdf',date:'2026-12',type:'Comparison',title:'Datadog vs Dynatrace',text:'Datadog is growing about twice as fast, but costs 2.6 times as much per dollar of revenue and has guided to slower growth.',facts:[['Preferred','Dynatrace'],['Covers','Growth, cash generation and valuation']]}];
const month=d=>new Date(d+'-15').toLocaleDateString('en-GB',{month:'long',year:'numeric'});
A('[data-notes]').forEach(e=>e.innerHTML=REPORTS.map(r=>`<article><div class="when"><b>${r.type}</b><time datetime="${r.date}">${month(r.date)}</time></div><div><h2><a href="#${r.id}">${r.title}</a></h2><p>${r.text}</p></div><dl>${r.facts.map(f=>`<div><dt>${f[0]}</dt><dd>${f[1]}</dd></div>`).join('')}</dl><p class="get"><a href="#${r.id}">Read online</a><a href="assets/reports/${r.pdf}" download>Download PDF</a></p></article>`).join(''));

$('recent').innerHTML=REPORTS.slice(0,3).map(r=>`<article><p class="when">${r.type}, <time datetime="${r.date}">${month(r.date)}</time></p><h3><a href="#${r.id}">${r.title}</a></h3><p>${r.text}</p><dl>${r.facts.slice(0,1).map(f=>`<dt>${f[0]}</dt><dd>${f[1]}</dd>`).join('')}</dl><a href="assets/reports/${r.pdf}" download>Download PDF</a></article>`).join('');
// the preview runs in a frame that blocks downloads, so link to the public copy there
if(self!==top)A('a[download]').forEach(a=>{a.removeAttribute('download');a.href='https://hugocc06.github.io/HC-Research/'+a.getAttribute('href')});

// ---------- companies covered: name, sector, view, reason, report ----------
const COVER=[
 ['Amazon','Online retail and cloud','Positive','Cloud growth is the fastest in nearly five years, but it is being paid for with negative free cash flow.','amazon'],
 ['MercadoLibre','Latin American retail and payments','Preferred to AST SpaceMobile','Sales are growing 45% and the shares only need margins to recover a little.','meli-asts'],
 ['AST SpaceMobile','Satellite phone networks','Not preferred','The largest possible gain of the companies we cover, and a possible loss of more than 90%.','meli-asts'],
 ['Dynatrace','Observability software','Preferred to Datadog','Slower growth, but far cheaper for each dollar of revenue and more profitable today.','ddog'],
 ['Datadog','Observability software','Not preferred','Growing about twice as fast as Dynatrace, at 2.6 times the price for each dollar of revenue.','ddog']];
A('[data-cover]').forEach(e=>e.innerHTML=COVER.map(c=>`<tr><td><span>${c[0]}</span><small>${c[1]}</small></td><td>${c[2]}</td><td>${c[3]}</td><td><a href="#${c[4]}">Read report</a></td></tr>`).join(''));

// ---------- portfolio ----------
const big=Math.max(...GROUPS.map(g=>g.w)),sign=v=>(v<0?'\u2212':'+')+Math.abs(v).toFixed(1);
A('[data-groups]').forEach(e=>e.innerHTML=[...GROUPS].sort((a,b)=>b.w-a.w).map(g=>`<li><span>${g.n}</span><span class="ax"><i style="--w:${g.w/big*100}%"></i></span><span>${g.w}%</span></li>`).join(''));
{const s=[...HOLDINGS].sort((a,b)=>Math.abs(b.c)-Math.abs(a.c)),rest=s.slice(9),rows=[...s.slice(0,9).sort((a,b)=>b.c-a.c),{n:`Other ${rest.length} holdings`,c:rest.reduce((t,h)=>t+h.c,0)}];
 const hi=Math.max(...rows.map(h=>h.c)),lo=Math.min(0,...rows.map(h=>h.c)),z=-lo/(hi-lo)*100;
 $('contrib').innerHTML=rows.map(h=>{const w=Math.abs(h.c)/(hi-lo)*100;return`<li><span>${h.n}</span><span class="ax z${h.c<0?' neg':''}" style="--z:${z}%"><i style="--l:${h.c<0?z-w:z}%;--w:${w}%;--c:${h.c<0?'var(--b)':'var(--a)'}"></i></span><span>${sign(h.c)}</span></li>`}).join('')}
const list=k=>$('hold').innerHTML=[...HOLDINGS].sort((a,b)=>b[k]-a[k]).map(h=>`<tr><td><span>${h.n}<small>${h.t}, ${h.r.replace(/^(?!US|UK)./,c=>c.toLowerCase())}</small></span><p>${h.s}</p></td><td>${h.w}%</td><td>${h.y?h.y.toFixed(1)+'%':'None'}</td><td>${sign(h.c)}</td></tr>`).join('');
list('w');A('.hold th button').forEach(b=>b.onclick=()=>{A('.hold th').forEach(t=>t.removeAttribute('aria-sort'));b.parentNode.setAttribute('aria-sort','descending');list(b.dataset.s)});

// ---------- Datadog and Dynatrace revenue ----------
const REV=[{n:'Datadog',c:'var(--b)',d:[[2024,2.13],[2025,2.68],[2026,3.43]]},{n:'Dynatrace',c:'var(--a)',d:[[2023.25,1.16],[2024.25,1.43],[2025.25,1.70],[2026.25,2.02]]}];
function rev(){const el=$('rev'),W=el.clientWidth;if(!W)return;const H=300,l=44,r=W<500?88:110,x=t=>l+(t-2023)/3.4*(W-l-r),y=v=>14+(4-v)/4*(H-46),when=t=>(t%1?'March ':'December ')+(t%1?Math.floor(t):t-1);
 el.innerHTML=`<svg height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${REV.map(s=>s.n+': '+s.d.map(p=>`$${p[1].toFixed(2)}bn in the year to ${when(p[0])}`).join(', ')).join('. ')}">${[0,1,2,3,4].map(v=>`<line class="${v?'g':'z'}" x1="${l}" x2="${W-r}" y1="${y(v)}" y2="${y(v)}"/><text class="ax" x="${l-8}" y="${y(v)+5}" text-anchor="end">${v?'$'+v+'bn':'0'}</text>`).join('')}${[2023,2024,2025,2026].map(t=>`<text class="ax" x="${x(t)}" y="${H-6}" text-anchor="${t===2023?'start':'middle'}">Jan ${t}</text>`).join('')}${REV.map((s,i)=>{const e=s.d[s.d.length-1];return`<polyline points="${s.d.map(p=>x(p[0])+','+y(p[1])).join(' ')}" fill="none" stroke="${s.c}" stroke-width="3"/>${s.d.map((p,j)=>`<circle cx="${x(p[0])}" cy="${y(p[1])}" r="5" fill="${s.c}" stroke="#fff" stroke-width="2"><title>${s.n}, year to ${when(p[0])}: $${p[1].toFixed(2)}bn</title></circle>${j<s.d.length-1?`<text x="${x(p[0])}" y="${y(p[1])+(i?24:-13)}" text-anchor="middle">${p[1].toFixed(2)}</text>`:''}`).join('')}<text x="${x(e[0])+12}" y="${y(e[1])}" style="font-weight:600">${s.n}</text><text x="${x(e[0])+12}" y="${y(e[1])+18}">$${e[1].toFixed(2)}bn</text>`}).join('')}</svg>`}
addEventListener('resize',rev);

// ---------- home page treemap: area is weight, shade is yield ----------
let mapW=0,tiles=[];
function map(){const el=$('map'),W=el.clientWidth;if(!W||W===mapW)return;const first=!mapW;mapW=W;const H=Math.round(W*(W<420?1.05:.78));el.style.height=H+'px';const q=[...HOLDINGS].sort((a,b)=>b.w-a.w||b.y-a.y),k=W*H/q.reduce((t,h)=>t+h.w,0),out=[];let x=0,y=0,w=W,t=H,row=[];
 const worst=(r,s)=>{const a=r.map(h=>h.w*k),S=a.reduce((m,v)=>m+v,0);return Math.max(s*s*Math.max(...a)/S/S,S*S/s/s/Math.min(...a))};
 const lay=r=>{const S=r.reduce((m,h)=>m+h.w*k,0),wide=w>=t,d=S/(wide?t:w);let o=0;r.forEach(h=>{const n=h.w*k/d;out.push(wide?[h,x,y+o,d,n]:[h,x+o,y,n,d]);o+=n});if(wide){x+=d;w-=d}else{y+=d;t-=d}};
 for(const h of q){const s=Math.min(w,t);if(!row.length||worst([...row,h],s)<=worst(row,s))row.push(h);else{lay(row);row=[h]}}lay(row);
 const lo=[38,70,110],hi=[214,225,239];
 el.innerHTML=out.map(([h,X,Y,a,b],i)=>{const v=Math.min(1,h.y/14),f=v<.42?v*.75:.5+(v-.42)*.86,c=lo.map((v,i)=>Math.round(v+(hi[i]-v)*f));return`<button type="button" tabindex="${i?-1:0}" aria-label="${h.n}, ${h.w}% of the portfolio, ${h.y?'yield '+h.y.toFixed(1)+'%':'no dividend'}. ${h.s}" style="left:${X}px;top:${Y}px;width:${a-2}px;height:${b-2}px;z-index:${Math.round(Y)+1};--d:${Math.round((X+Y)/(W+H)*650)}ms"><span style="background:rgb(${c});--side:rgb(${c.map((n,i)=>Math.round(n*.38+[12,42,88][i]*.62))});color:${f>.42?'#0c2340':'#fff'}"><b>${h.t}</b>${h.w}%</span></button>`}).join('');
 tiles=[...el.children].map((e,i)=>({e,h:out[i][0],x:out[i][1]+out[i][3]/2,y:out[i][2]+out[i][4]/2}));
 if(first&&!calm.matches){el.classList.add('intro');setTimeout(()=>el.classList.remove('intro'),1700)}}
addEventListener('resize',map);
// tiles rise under the pointer, and nearby ones rise less, like a wave
const calm=matchMedia('(prefers-reduced-motion: reduce)');
{const el=$('map');let on=null,frame=0;
const lift=(x,y)=>tiles.forEach(t=>{const near=calm.matches?0:Math.exp(-((t.x-x)**2+(t.y-y)**2)/(mapW*.2)**2)*11;t.e.style.setProperty('--up',(t===on?16:near<.6?0:near).toFixed(1)+'px')});
const pick=t=>{if(!t||t===on)return;on?.e.classList.remove('on');on=t;t.e.classList.add('on');tiles.forEach(o=>o.e.tabIndex=o===t?0:-1);$('tile').innerHTML=`<b>${t.h.n}</b><span>${t.h.w}% of the portfolio, ${t.h.y?'yields '+t.h.y.toFixed(1)+'%':'pays no dividend'}</span><p>${t.h.s}</p>`};
const drop=()=>{cancelAnimationFrame(frame);on?.e.classList.remove('on');on=null;tiles.forEach(t=>t.e.style.setProperty('--up','0px'))};
const find=e=>tiles.find(t=>t.e===e.target.closest('button'));
el.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;pick(find(e));const r=el.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>lift(x,y))});
el.addEventListener('pointerleave',e=>{if(e.pointerType!=='touch')drop()});
const choose=e=>{const t=find(e);if(t){pick(t);lift(t.x,t.y)}};
el.addEventListener('click',choose);el.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))choose(e)});el.addEventListener('focusout',e=>{if(!el.contains(e.relatedTarget))drop()});
el.addEventListener('keydown',e=>{const n={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(!n)return;e.preventDefault();const i=tiles.findIndex(t=>t.e===document.activeElement);tiles[(i+n+tiles.length)%tiles.length].e.focus()});
addEventListener('resize',()=>{if(on&&!on.e.isConnected)on=null})}

// ---------- reports: contents list ----------
A('.paper').forEach(p=>{const n=document.createElement('nav');n.className='toc';n.setAttribute('aria-label','In this report');A('.paper-section>h2',p).forEach(h=>{const a=document.createElement('a');a.href='#'+p.id;a.textContent=h.textContent;a.onclick=e=>{e.preventDefault();h.scrollIntoView({behavior:still?'auto':'smooth'})};n.append(a)});p.querySelector('.content').prepend(n)});
let tick=0;const mark=()=>{tick=0;const p=document.querySelector('.paper.on');if(!p)return;let k=-1;A('.paper-section>h2',p).forEach((h,i)=>{if(h.getBoundingClientRect().top<innerHeight*.35)k=i});const t=p.querySelector('.toc');[...t.children].forEach((a,i)=>a.classList.toggle('at',i===k));if(k>=0&&t.scrollWidth>t.clientWidth)t.scrollLeft=t.children[k].offsetLeft-20};
addEventListener('scroll',()=>{tick||=requestAnimationFrame(mark)},{passive:true});

// ---------- pages, one per hash ----------
function show(){let id=location.hash.slice(1);if(id==='main')return;if(id==='compare')id='valuations';const p=$(id)?.classList.contains('page')?$(id):$('home');
 A('.page').forEach(x=>x.classList.toggle('on',x===p));const n=p.classList.contains('paper')?'research':p.id;A('[data-n]').forEach(a=>a.dataset.n===n?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 document.title=p.id==='home'?'HC Research':p.querySelector('h1').textContent+' | HC Research';scrollTo({top:0,behavior:'instant'});rev();map();mark()}
addEventListener('hashchange',show);show();
}
