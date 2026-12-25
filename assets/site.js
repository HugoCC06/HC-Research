{
const $=i=>document.getElementById(i),A=(q,r=document)=>[...r.querySelectorAll(q)],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(self!==top)document.documentElement.classList.add('framed'); // printing is blocked inside a frame

// ---------- published reports: add a new one at the top. type is 'Company' or 'Comparison' ----------
const REPORTS=[
 {id:'amazon',date:'2026-12',type:'Company',title:'Amazon',text:'Cloud growth is the fastest in nearly five years, paid for with negative free cash flow. The return looks fair, with little room for error.',facts:[['View','Positive, with a thin margin of safety'],['Price','$274.21'],['Five-year middle case','$437']]},
 {id:'meli-asts',date:'2026-12',type:'Comparison',title:'MercadoLibre vs AST SpaceMobile',text:'Average returns over five years look similar. The losses if things go badly do not: 30% for one and more than 90% for the other.',facts:[['Preferred','MercadoLibre'],['Covers','Price ranges for 12 months and 5 years']]},
 {id:'ddog',date:'2026-12',type:'Comparison',title:'Datadog vs Dynatrace',text:'Datadog is growing about twice as fast, but costs 2.6 times as much per dollar of revenue and has guided to slower growth.',facts:[['Preferred','Dynatrace'],['Covers','Growth, cash generation and valuation']]}];
const month=d=>new Date(d+'-15').toLocaleDateString('en-GB',{month:'long',year:'numeric'});
A('[data-notes]').forEach(e=>e.innerHTML=REPORTS.map(r=>`<article><div class="when"><b>${r.type}</b><time datetime="${r.date}">${month(r.date)}</time></div><div><h2><a href="#${r.id}">${r.title}</a></h2><p>${r.text}</p></div><dl>${r.facts.map(f=>`<div><dt>${f[0]}</dt><dd>${f[1]}</dd></div>`).join('')}</dl></article>`).join(''));

$('recent').innerHTML=REPORTS.slice(0,4).map(r=>`<li><a href="#${r.id}">${r.title}</a><span>${r.type}</span><time datetime="${r.date}">${month(r.date)}</time></li>`).join('');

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

// ---------- reports: contents list and print ----------
A('.paper').forEach(p=>{const n=document.createElement('nav');n.className='toc';n.setAttribute('aria-label','In this report');A('.paper-section>h2',p).forEach(h=>{const a=document.createElement('a');a.href='#'+p.id;a.textContent=h.textContent;a.onclick=e=>{e.preventDefault();h.scrollIntoView({behavior:still?'auto':'smooth'})};n.append(a)});p.querySelector('.content').prepend(n)});
A('.print').forEach(b=>b.onclick=()=>print());
let tick=0;const mark=()=>{tick=0;const p=document.querySelector('.paper.on');if(!p)return;let k=-1;A('.paper-section>h2',p).forEach((h,i)=>{if(h.getBoundingClientRect().top<innerHeight*.35)k=i});const t=p.querySelector('.toc');[...t.children].forEach((a,i)=>a.classList.toggle('at',i===k));if(k>=0&&t.scrollWidth>t.clientWidth)t.scrollLeft=t.children[k].offsetLeft-20};
addEventListener('scroll',()=>{tick||=requestAnimationFrame(mark)},{passive:true});

// ---------- pages, one per hash ----------
function show(){const id=location.hash.slice(1);if(id==='main')return;const p=$(id)?.classList.contains('page')?$(id):$('home');
 A('.page').forEach(x=>x.classList.toggle('on',x===p));const n=p.classList.contains('paper')?'research':p.id;A('[data-n]').forEach(a=>a.dataset.n===n?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 document.title=p.id==='home'?'HC Research':p.querySelector('h1').textContent+' | HC Research';scrollTo({top:0,behavior:'instant'});rev();mark()}
addEventListener('hashchange',show);show();
}
