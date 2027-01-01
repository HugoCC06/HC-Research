{
const $=i=>document.getElementById(i),A=(q,r=document)=>[...r.querySelectorAll(q)],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(self!==top)document.documentElement.classList.add('framed'); // printing is blocked inside a frame

// ---------- published reports: add a new one at the top. type is 'Company', 'Fund' or 'Comparison' ----------
const REPORTS=[
 {id:'indra',pdf:'HC-Research-Indra-December-2026.pdf',date:'2026-12',type:'Company',title:'Indra',text:'A Spanish defence and technology company with €22bn of orders and the state as its largest shareholder. The shares have already risen quickly.',facts:[['View', 'Positive, buying in stages'], ['Price', '€71.28'], ['Orders', '€22.2bn']]},
 {id:'eve',pdf:'HC-Research-Eve-Holding-December-2026.pdf',date:'2026-12',type:'Company',title:'Eve Holding',text:'An electric air taxi developer backed by Embraer. It has no sales and two firm orders, so the risk is high.',facts:[['View', 'Positive, small position only'], ['Price', '$1.32'], ['Approval target', '2028']]},
 {id:'talen',pdf:'HC-Research-Talen-Energy-December-2026.pdf',date:'2026-12',type:'Company',title:'Talen Energy',text:'A US power producer with nuclear and gas plants and a 17-year contract to supply Amazon.',facts:[['View', 'Positive'], ['Price', '$439.32'], ['Free cash flow yield, 2027', '8.6%']]},
 {id:'veralto',pdf:'HC-Research-Veralto-December-2026.pdf',date:'2026-12',type:'Company',title:'Veralto',text:'Water testing and packaging equipment. About 61% of sales repeat, and the shares trade at 26 times earnings.',facts:[['View', 'Positive, building slowly'], ['Price', '$117.65'], ['Repeat sales', '61%']]},
 {id:'stevanato',pdf:'HC-Research-Stevanato-December-2026.pdf',date:'2026-12',type:'Company',title:'Stevanato',text:'A maker of glass syringes and vials. The shares fell 29% in a day after one customer cut its orders.',facts:[['View', 'Positive, starting small'], ['Price', '$15.35'], ['Price to 2026 earnings', '21x']]},
 {id:'vici-o',pdf:'HC-Research-VICI-vs-Realty-Income-December-2026.pdf',date:'2026-12',type:'Comparison',title:'VICI vs Realty Income',text:'VICI owns casinos and Realty Income owns shops. Realty Income is safer, but VICI is cheaper even after a large rent cut.',facts:[['Preferred','VICI Properties'],['Covers','Rent, debt and five-year returns']]},
 {id:'ukw',pdf:'HC-Research-Greencoat-UK-Wind-December-2026.pdf',date:'2026-12',type:'Fund',title:'Greencoat UK Wind',text:'A well-covered 9% dividend at a fair price. Most of this year\u2019s share price gain came from a discount closing, which can only happen once.',facts:[['View','Positive, for income'],['Price','118.6p'],['Five-year middle case','9.2% a year']]},
 {id:'winc',pdf:'HC-Research-iShares-World-Equity-High-Income-December-2026.pdf',date:'2026-12',type:'Fund',title:'iShares World Equity High Income',text:'The fund quotes a 12.6% yield. Spread correctly it is nearer 11%, and it is not all income.',facts:[['View','Neutral'],['Net asset value','$5.51'],['Five-year middle case','6% a year']]},
 {id:'amazon',pdf:'HC-Research-Amazon-December-2026.pdf',date:'2026-12',type:'Company',title:'Amazon',text:'Cloud growth is the fastest in nearly five years, paid for with negative free cash flow. The return looks fair, with little room for error.',facts:[['View','Positive, with a thin margin of safety'],['Price','$274.21'],['Five-year middle case','$437']]},
 {id:'meli-asts',pdf:'HC-Research-MercadoLibre-vs-AST-SpaceMobile-December-2026.pdf',date:'2026-12',type:'Comparison',title:'MercadoLibre vs AST SpaceMobile',text:'Average returns over five years look similar. The losses if things go badly do not: 30% for one and more than 90% for the other.',facts:[['Preferred','MercadoLibre'],['Covers','Price ranges for 12 months and 5 years']]},
 {id:'ddog',pdf:'HC-Research-Datadog-vs-Dynatrace-December-2026.pdf',date:'2026-12',type:'Comparison',title:'Datadog vs Dynatrace',text:'Datadog is growing about twice as fast, but costs 2.6 times as much per dollar of revenue and has guided to slower growth.',facts:[['Preferred','Dynatrace'],['Covers','Growth, cash generation and valuation']]}];
A('[data-notes]').forEach(e=>e.innerHTML=REPORTS.map(r=>`<article><div class="when"><b>${r.type}</b></div><div><h2><a href="#${r.id}">${r.title}</a></h2><p>${r.text}</p></div><dl>${r.facts.map(f=>`<div><dt>${f[0]}</dt><dd>${f[1]}</dd></div>`).join('')}</dl><p class="get"><a href="#${r.id}">Read online</a><a href="assets/reports/${r.pdf}" download>Download PDF</a></p></article>`).join(''));

$('recent').innerHTML=REPORTS.slice(0,3).map(r=>`<article><p class="when">${r.type}</p><h3><a href="#${r.id}">${r.title}</a></h3><p>${r.text}</p><dl>${r.facts.slice(0,1).map(f=>`<dt>${f[0]}</dt><dd>${f[1]}</dd>`).join('')}</dl><a href="assets/reports/${r.pdf}" download>Download PDF</a></article>`).join('');
// the preview runs in a frame that blocks downloads, so link to the public copy there
if(self!==top)A('a[download]').forEach(a=>{a.removeAttribute('download');a.href='https://hugocc06.github.io/HC-Research/'+a.getAttribute('href')});

// ---------- portfolio ----------
const big=Math.max(...GROUPS.map(g=>g.w)),sign=v=>(v<0?'\u2212':'+')+Math.abs(v).toFixed(1);
A('[data-groups]').forEach(e=>e.innerHTML=[...GROUPS].sort((a,b)=>b.w-a.w).map(g=>`<li><span>${g.n}</span><span class="ax"><i style="--w:${g.w/big*100}%"></i></span><span>${g.w}%</span></li>`).join(''));
{const s=[...HOLDINGS].sort((a,b)=>Math.abs(b.c)-Math.abs(a.c)),rest=s.slice(9),rows=[...s.slice(0,9).sort((a,b)=>b.c-a.c),{n:`Other ${rest.length} holdings`,c:rest.reduce((t,h)=>t+h.c,0)}];
 const hi=Math.max(...rows.map(h=>h.c)),lo=Math.min(0,...rows.map(h=>h.c)),z=-lo/(hi-lo)*100;
 $('contrib').innerHTML=rows.map(h=>{const w=Math.abs(h.c)/(hi-lo)*100;return`<li><span>${h.n}</span><span class="ax z${h.c<0?' neg':''}" style="--z:${z}%"><i style="--l:${h.c<0?z-w:z}%;--w:${w}%;--c:${h.c<0?'var(--b)':'var(--a)'}"></i></span><span>${sign(h.c)}</span></li>`}).join('')}
const list=k=>$('hold').innerHTML=[...HOLDINGS].sort((a,b)=>b[k]-a[k]).map(h=>`<tr><td><span>${h.n}<small>${h.t}, ${h.r.replace(/^(?!US|UK)./,c=>c.toLowerCase())}</small></span><p>${h.s}</p></td><td>${h.w}%</td><td>${h.y?h.y.toFixed(1)+'%':'None'}</td><td>${sign(h.c)}</td></tr>`).join('');
list('w');A('.core th button').forEach(b=>b.onclick=()=>{A('.core th').forEach(t=>t.removeAttribute('aria-sort'));b.parentNode.setAttribute('aria-sort','descending');list(b.dataset.s)});

// ---------- portfolio pie: one arc per holding. They join up as groups, or open out to show one group's holdings ----------
const share=w=>+w.toFixed(1)+'%',pies={};
function makePie(root,M){const TAU=Math.PI*2,mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),dark=[12,35,64],pale=[176,194,216],still=matchMedia('(prefers-reduced-motion: reduce)');
const groups=M.groups.map((g,i)=>({...g,i,items:M.holdings.filter(h=>h.g===i).sort((a,b)=>b.w-a.w)})).sort((a,b)=>b.w-a.w),svg=root.querySelector('.ring svg'),hub=root.querySelector('.hub'),side=root.querySelector('.slice');
if(M.avg)groups.forEach(g=>g.y=g.items.reduce((t,h)=>t+h.w*h.y,0)/g.w);
const arcs=groups.flatMap((g,k)=>g.items.map((h,n)=>({g,h,k,n,a:0,b:0,c:mix(dark,pale,k/(groups.length-1)),r:0})));
svg.innerHTML='<g>'+arcs.map(()=>'<path/>').join('')+'</g><g>'+arcs.map(()=>'<text text-anchor="middle" dy=".35em"/>').join('')+'</g>';
const P=[...svg.querySelectorAll('path')],T=[...svg.querySelectorAll('text')];
let open=null,hot=null,raf=0,shown=false;
const pt=(r,t)=>(Math.sin(t)*r).toFixed(2)+' '+(-Math.cos(t)*r).toFixed(2);
// where each arc should be for the current view
const goal=()=>{const total=open?open.w:100,o=[];let t=0;for(const s of arcs){const on=!open||s.g===open,d=on?s.h.w/total*TAU:0;const lit=!hot||(open?s.h:s.g)===hot,c=open?mix(dark,pale,s.g===open&&open.items.length>1?s.n/(open.items.length-1)*.85:s.k/(groups.length-1)):mix(dark,pale,s.k/(groups.length-1));o.push({a:t,b:t+d,c:lit?c:mix(c,[255,255,255],.58),r:hot&&lit?12:0});t+=d}return o};
const draw=()=>{const R=196,q=118;arcs.forEach((s,i)=>{const w=Math.min(s.b-s.a,TAU-.0001),last=s.n===s.g.items.length-1,first=s.n===0,inside=open&&s.g===open;
 if(w<.002){P[i].setAttribute('d','');T[i].textContent='';return}
 // groups move as one piece; single holdings move alone
 const sib=open?[s]:arcs.filter(x=>x.g===s.g),m=(sib[0].a+sib[sib.length-1].b)/2,dx=Math.sin(m)*s.r,dy=-Math.cos(m)*s.r,big=w>Math.PI?1:0,e=s.a+w;
 P[i].setAttribute('d',`M${pt(R,s.a)}A${R} ${R} 0 ${big} 1 ${pt(R,e)}L${pt(q,e)}A${q} ${q} 0 ${big} 0 ${pt(q,s.a)}Z`);P[i].style.fill=P[i].style.stroke=`rgb(${s.c.map(Math.round)})`;
 P[i].setAttribute('transform',`translate(${dx.toFixed(2)} ${dy.toFixed(2)})`);
 const mid=open?(s.a+e)/2:m,arc=open?w:sib[sib.length-1].b-sib[0].a,tx=(open||first)&&arc>.3?(open?s.h.t:share(s.g.w)):'';T[i].textContent=tx;T[i].setAttribute('x',Math.sin(mid)*157+dx);T[i].setAttribute('y',-Math.cos(mid)*157+dy);T[i].style.fill=s.c[0]>95?'#0c2340':'#fff'});
 // white dividers between slices
 svg.querySelector('.cuts').innerHTML=arcs.filter((s,i)=>s.b-s.a>.002&&(open?s.g===open&&open.items.length>1:s.n===0)).map(s=>`<line x1="${Math.sin(s.a)*116}" y1="${-Math.cos(s.a)*116}" x2="${Math.sin(s.a)*214}" y2="${-Math.cos(s.a)*214}"/>`).join('')};
svg.querySelector('g').insertAdjacentHTML('afterend','<g class="cuts"></g>');
const go=(ms=700)=>{cancelAnimationFrame(raf);const from=arcs.map(s=>({a:s.a,b:s.b,c:s.c,r:s.r})),to=goal(),t0=performance.now();if(still.matches)ms=0;
 const step=now=>{const u=ms?Math.min(1,Math.max(0,(now-t0)/ms)):1,e=1-(1-u)**3;arcs.forEach((s,i)=>{const f=from[i],g=to[i];s.a=f.a+(g.a-f.a)*e;s.b=f.b+(g.b-f.b)*e;s.c=mix(f.c,g.c,e);s.r=f.r+(g.r-f.r)*e});draw();if(u<1)raf=requestAnimationFrame(step)};step(t0)};
const centre=()=>{const x=hot||open;hub.innerHTML=x?`<b>${share(x.w)}</b><span>${x.n}</span><small>${!x.items?M.note(x):x.y?'average yield '+x.y.toFixed(1)+'%':x.items.length+(x.items.length>1?' holdings':' holding')}</small>`:`<b>${M.holdings.length}</b><span>holdings</span><small>in ${groups.length} groups</small>`};
const heat=x=>{if(x===hot)return;hot=x;centre();side.querySelectorAll('[data-i]').forEach(e=>e.classList.toggle('hot',!!x&&(open?open.items:groups)[e.dataset.i]===x));go(260)};
const panel=()=>{side.innerHTML=open?`<button type="button" class="back">Back to all groups</button><h3>${open.n}</h3><ul>${open.items.map((h,i)=>`<li data-i="${i}"><i style="background:rgb(${mix(dark,pale,open.items.length>1?i/(open.items.length-1)*.85:groups.indexOf(open)/(groups.length-1)).map(Math.round)})"></i><div><b>${h.n}</b><p>${h.s}</p></div><span>${share(h.w)}<small>${M.note(h)}</small></span></li>`).join('')}</ul>`
 :`<ul>${groups.map((g,i)=>`<li><button type="button" data-i="${i}"><i style="background:rgb(${mix(dark,pale,i/(groups.length-1)).map(Math.round)})"></i><b>${g.n}</b><small>${g.items.length} ${g.items.length>1?'holdings':'holding'}</small><span>${share(g.w)}</span></button></li>`).join('')}</ul>`};
const enter=(g,focus)=>{const was=open;open=g;hot=null;hub.classList.toggle('in',!!g);panel();centre();go(850);if(focus)(g?side.querySelector('.back'):side.querySelector(`[data-i="${groups.indexOf(was)}"]`)).focus({preventScroll:true})};
const at=e=>{const i=P.indexOf(e.target);return i<0?null:open?arcs[i].h:arcs[i].g};
svg.addEventListener('pointermove',e=>{if(e.pointerType!=='touch')heat(at(e))});svg.addEventListener('pointerleave',()=>heat(null));
svg.addEventListener('click',e=>{const x=at(e);if(!x)return;if(open)heat(hot===x&&e.pointerType==='touch'?null:x);else enter(x)});
const row=e=>{const b=e.target.closest('[data-i]');return b?(open?open.items:groups)[b.dataset.i]:null};
side.addEventListener('pointerover',e=>{if(e.pointerType!=='touch')heat(row(e))});side.addEventListener('pointerleave',()=>heat(null));side.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible')&&!open)heat(row(e))});
side.addEventListener('click',e=>{if(e.target.closest('.back'))enter(null,true);else if(!open&&row(e))enter(row(e),true)});
hub.addEventListener('click',()=>{if(open)enter(null)});
panel();centre();
return()=>{if(shown)return;shown=true;if(still.matches)return go(0);const o=new IntersectionObserver(s=>{if(s.some(x=>x.isIntersecting)){o.disconnect();go(1300)}},{threshold:.25});o.observe(svg)}}
MODELS.forEach(M=>{const r=document.querySelector(`#${M.id} .pie`);if(r)pies[M.id]=makePie(r,M)});

// ---------- model portfolio cards, with a small pie that turns into place ----------
{const TAU=Math.PI*2,at=(r,t)=>(Math.sin(t)*r).toFixed(1)+' '+(-Math.cos(t)*r).toFixed(1),mini=M=>{const g=[...M.groups].sort((a,b)=>b.w-a.w),n=g.length-1;let t=0;return`<svg viewBox="-104 -104 208 208" aria-hidden="true">${g.map((x,i)=>{const a=t,e=t+=x.w/100*TAU,c=[12,35,64].map((v,k)=>Math.round(v+([176,194,216][k]-v)*i/n)),l=e-a>Math.PI?1:0,m=(a+e)/2;return`<path style="--x:${(Math.sin(m)*6).toFixed(1)}px;--y:${(-Math.cos(m)*6).toFixed(1)}px;--d:${i*60}ms" fill="rgb(${c})" d="M${at(94,a)}A94 94 0 ${l} 1 ${at(94,e)}L${at(56,e)}A56 56 0 ${l} 0 ${at(56,a)}Z"/>`}).join('')}</svg>`};
A('[data-models]').forEach(e=>e.innerHTML=MODELS.slice(0,+e.dataset.models||undefined).map(M=>`<a href="#${M.id}">${mini(M)}<div><p class="${M.real?'real':'when'}">${M.flag}</p><h3>${M.name}</h3><p>${M.aim}</p><dl>${M.facts.map(f=>`<div><dt>${f[0]}</dt><dd>${f[1]}</dd></div>`).join('')}</dl><span class="go">See inside</span></div></a>`).join(''));
A('[data-more]').forEach(e=>e.innerHTML=MODELS.slice(2).map(M=>`<a href="#${M.id}">${M.name.replace('HCR ','')}</a>`).join(''));
const top=M=>{const g=[...M.groups].sort((a,b)=>b.w-a.w),t=g.filter(x=>Math.abs(x.w-g[0].w)<.1);return`${t.map(x=>x.n).join(' and ')}, ${share(g[0].w)}${t.length>1?' each':''}`};
$('versus').innerHTML=`<thead><tr><th scope="col">Portfolio</th><th scope="col">Built for</th><th scope="col">Risk</th><th scope="col">What would hurt it most</th><th scope="col">Largest group</th></tr></thead><tbody>${MODELS.map(M=>`<tr><th scope="row"><a href="#${M.id}">${M.name}</a></th><td data-l="Built for">${M.suits}</td><td data-l="Risk">${M.risk}</td><td data-l="Hurt most by">${M.worst}</td><td data-l="Largest group">${top(M)}</td></tr>`).join('')}</tbody>`;
A('[data-switch]').forEach(e=>{const id=e.closest('.page').id;e.innerHTML=MODELS.map(M=>`<a href="#${M.id}"${M.id===id?' aria-current="page"':''}>${M.name.replace('HCR ','')}</a>`).join('')});
const move=v=>v===null?'n/a':Math.abs(v)<.5?'0%':(v<0?'\u2212':'+')+Math.abs(v).toFixed(0)+'%';
A('[data-table]').forEach(t=>{const H=MODELS.find(M=>M.id===t.closest('.page').id).holdings,val=(h,k)=>h[k]===null?-1e9:h[k],rows=k=>t.tBodies[0].innerHTML=[...H].sort((a,b)=>k==='n'?a.n.localeCompare(b.n):val(b,k)-val(a,k)).map(h=>`<tr><td><span>${h.n}<small>${h.t===h.n?'':h.t+', '}${h.t===h.n?h.r:h.r.replace(/^(?!AI|[A-Z][a-z]+ American)./,c=>c.toLowerCase())}</small></span><p>${h.s}</p></td><td>${share(h.w)}</td><td>${price(h)}</td><td>${move(h.c)}</td></tr>`).join('');
rows(t.querySelector('[aria-sort] button').dataset.s);A('th button',t).forEach(b=>b.onclick=()=>{A('th',t).forEach(x=>x.removeAttribute('aria-sort'));b.parentNode.setAttribute('aria-sort',b.dataset.s==='n'?'ascending':'descending');rows(b.dataset.s)})})}

// ---------- track record, from assets/record.js ----------
{const box=$('rec-results'),last=POINTS.at(-1),prev=POINTS.at(-2),day=d=>new Date(d+'T12:00').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'}),pct=(v,n=1)=>(+v.toFixed(n)===0?'':v<0?'\u2212':'+')+Math.abs(v).toFixed(n),kpi=a=>$('rec-kpi').innerHTML=a.map(x=>`<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join('');
if(!prev){kpi([['Starting value','100'],['Portfolios','10'],['Holdings priced',Object.keys(START.price).length],['First results','End of January']]);
 box.innerHTML=`<div class="band"><h2>Results</h2><p class="lead" style="margin-top:10px">The first results will cover January, after markets close on ${NEXT}. Each portfolio will be compared with the S&amp;P 500.</p></div>`}
else{const core=last.v['core-income'],best=MODELS.reduce((a,M)=>last.v[M.id]>last.v[a.id]?M:a);
 kpi([['HCR Core Income',pct(core-100)+'%'],['S&amp;P 500 with dividends',pct(last.sp-100)+'%'],['Ahead of the S&amp;P 500',MODELS.filter(M=>last.v[M.id]>last.sp).length+' of 10'],['Best so far',best.name.replace('HCR ','')]]);
 const row=(n,a,b,sp)=>`<tr><th scope="row">${n}</th><td data-l="Value">${a.toFixed(1)}</td><td data-l="Last month">${pct((a/b-1)*100)}%</td><td data-l="Since start">${pct(a-100)}%</td><td data-l="Against S&amp;P">${sp?'':pct(a-last.sp)+' points'}</td></tr>`;
 box.innerHTML=(ACCOUNT?`<div class="band"><h2>My account</h2><p class="lead" style="margin-top:10px">My broker shows ${pct(ACCOUNT.r)}% for HCR Core Income, from ${day(ACCOUNT.since)} to ${day(ACCOUNT.d)}. That includes the prices I paid, costs and currency moves.</p></div>`:'')+`<div class="band"><div class="hd"><h2>Against the S&amp;P 500</h2><label class="pick">Portfolio <select id="rec-pick">${MODELS.map(M=>`<option value="${M.id}">${M.name}</option>`).join('')}</select></label></div><div class="rev" id="rec-chart"></div></div><div class="band"><div class="hd"><h2>Results so far</h2><p>At the close on ${day(last.d)}. Next update after ${NEXT}.</p></div><table class="versus rec num"><thead><tr><th scope="col">Portfolio</th><th scope="col">Value</th><th scope="col">Last month</th><th scope="col">Since start</th><th scope="col">Against S&amp;P 500</th></tr></thead><tbody>${[...MODELS].sort((a,b)=>last.v[b.id]-last.v[a.id]).map(M=>row(`<a href="#${M.id}">${M.name}</a>`,last.v[M.id],prev.v[M.id])).join('')}${row('S&amp;P 500 with dividends',last.sp,prev.sp,1)}</tbody></table></div>`;
 const draw=()=>{const el=$('rec-chart'),W=el.clientWidth;if(!W)return;const id=$('rec-pick').value,nm=MODELS.find(M=>M.id===id).name.replace('HCR ',''),S=[{n:'S&amp;P 500',c:'var(--b)',v:POINTS.map(p=>p.sp)},{n:nm,c:'var(--a)',v:POINTS.map(p=>p.v[id])}],all=S.flatMap(s=>s.v),step=[1,2,5,10,20,50,100].find(k=>(Math.max(...all)-Math.min(...all))/k<=5)||200,lo=Math.floor(Math.min(...all)/step)*step,hi=Math.max(lo+step,Math.ceil(Math.max(...all)/step)*step),H=320,l=44,r=W<500?108:150,n=POINTS.length-1,x=i=>l+i/n*(W-l-r),y=v=>16+(hi-v)/(hi-lo)*(H-54),t=[];for(let v=lo;v<=hi;v+=step)t.push(v);
  const e=S.map(s=>y(s.v[n]));if(Math.abs(e[0]-e[1])<36){const m=(e[0]+e[1])/2,d=e[0]<=e[1]?-18:18;e[0]=m+d;e[1]=m-d}
  const every=Math.ceil(n/(W<500?2:8));
  el.innerHTML=`<svg height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${S.map(s=>`${s.n}: ${s.v[n].toFixed(1)}`).join(', ')}, from 100 on 31 December 2026">${t.map(v=>`<line class="${v===100?'z':'g'}" x1="${l}" x2="${W-r}" y1="${y(v)}" y2="${y(v)}"/><text class="ax" x="${l-8}" y="${y(v)+5}" text-anchor="end">${v}</text>`).join('')}${POINTS.map((p,i)=>i%every?'':`<text class="ax" x="${x(i)}" y="${H-8}" text-anchor="${i?'middle':'start'}">${new Date(p.d+'T12:00').toLocaleDateString('en-GB',{month:'short',year:W<500||n>9?'2-digit':'numeric'})}</text>`).join('')}${S.map((s,k)=>`<path d="${s.v.map((v,i)=>(i?'L':'M')+x(i).toFixed(1)+' '+y(v).toFixed(1)).join('')}" fill="none" style="stroke:${s.c}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="${x(n)}" cy="${y(s.v[n])}" r="4" style="fill:${s.c}"/><text x="${x(n)+12}" y="${e[k]-2}" style="font-weight:600">${s.v[n].toFixed(1)}</text><text class="ax" x="${x(n)+12}" y="${e[k]+15}">${s.n}</text>`).join('')}</svg>`};
 $('rec-pick').onchange=draw;addEventListener('resize',draw);addEventListener('hashchange',()=>setTimeout(draw));setTimeout(draw)}
$('rec-start').innerHTML=MODELS.map((M,i)=>`<details${i?'':' open'}><summary>${M.name}</summary><table class="start num"><thead><tr><th scope="col">Holding</th><th scope="col">Weight</th><th scope="col">Price</th></tr></thead><tbody>${Object.entries(START.weight[M.id]).map(([t,w])=>{const[c,p]=START.price[t],n=M.holdings.find(h=>h.t===t)?.n||t;return`<tr><td>${n}${n===t?'':`<small>${t}</small>`}</td><td>${w}%</td><td>${c}${p.toLocaleString('en-GB',{minimumFractionDigits:2,maximumFractionDigits:3})}</td></tr>`}).join('')}</tbody></table></details>`).join('')}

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
 if(first)setTimeout(()=>document.querySelector('.hero').classList.add('done'),2200); // play the opening once per visit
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
function show(){let id=location.hash.slice(1);if(id==='main')return;if(id==='compare'||id==='valuations')id='themes';if(id==='portfolio')id='portfolios';const p=$(id)?.classList.contains('page')?$(id):$('home');
 A('.page').forEach(x=>x.classList.toggle('on',x===p));const n=p.classList.contains('paper')?'research':MODELS.some(M=>M.id===p.id)||p.id==='record'?'portfolios':p.id;A('[data-n]').forEach(a=>a.dataset.n===n?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 document.title=p.id==='home'?'HC Research':p.querySelector('h1').textContent+' | HC Research';scrollTo({top:0,behavior:'instant'});rev();map();pies[p.id]?.();{const s=p.querySelector('.sw'),c=s?.querySelector('[aria-current]');if(c)s.scrollLeft=c.offsetLeft-s.offsetLeft-20}mark()}
addEventListener('hashchange',show);show();
}
