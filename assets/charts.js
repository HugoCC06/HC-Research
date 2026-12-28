// Read-only charts inside reports. In index.html: <div class="rev" data-chart="key" data-alt="description"></div>
{
const K=['var(--a)','var(--b)','var(--k2,#b9c5d4)','var(--k3,#e3e8ef)'],m=v=>String(v).replace('-','\u2212'),pc=v=>m(v)+'%',signed=v=>(v>0?'+':'')+m(v.toFixed(1));
// bar: c categories, s series {n name, v values}, f number format, top/step axis. steps: a waterfall. sides: bars either side of zero. stack: parts of 100%. line: x labels and series
const CHARTS={
 'vici-tenants':{t:'stack',c:['VICI','Realty Income'],n:['Largest tenant','Second','Third','Everyone else'],v:[[38,32,9,21],[3.3,3,2.9,90.8]]},
 'vici-growth':{t:'bar',c:['2025','2026,|company guidance'],s:[{n:'VICI',v:[5.1,4]},{n:'Realty Income',v:[2.1,4.1]}],f:v=>v.toFixed(1)+'%',top:6,step:2},
 'vici-rent':{t:'line',x:['0%','10%','20%','30%','40%','50%'],s:[{n:'Realty Income',v:[13.45,13.45,13.45,13.45,13.45,13.45],e:'13.5x',k:1},{n:'VICI',v:[9.73,10,10.28,10.57,10.89,11.22],e:'11.2x',k:0}],lo:8,top:14,step:2,f:v=>v+'x',d:v=>v.toFixed(1)+'x'},
 'vici-debt':{t:'bar',c:['2026','2027','2028','2029','2030'],s:[{n:'VICI',v:[0,9,12,10,13]},{n:'Realty Income',v:[7,9,12,14,8]}],f:pc,top:15,step:5},
 'vici-returns':{t:'bar',c:['Bad','Middle','Good'],s:[{n:'VICI',v:[2.5,9.3,16.2]},{n:'Realty Income',v:[3,9,13.2]}],f:v=>v.toFixed(1)+'%',top:20,step:5},
 'ukw-price':{t:'bar',c:['February 2026','September 2026','24 December 2026'],s:[{n:'Share price',v:[92.8,115.5,118.6]},{n:'Latest net asset value',v:[133.5,135.7,135.7]}],f:v=>v+'p',top:150,step:50},
 'ukw-bridge':{t:'steps',lo:128,top:138,step:2,f:v=>v+'p',v:[['June',134.1],['Cash|earned',2.1],['Dividend',-2.7],['Wear on|assets',-2.2],['Power|prices',3.6],['Windfall|levy',-.5],['Discount|rates',-2.8],['Inflation',3],['Debt|value',1.1],['Sept',135.7]]},
 'ukw-power':{t:'line',x:Array.from({length:25},(_,i)=>2026+i),every:4,dots:0,s:[{n:'Price',v:[79.8,62.7,62.8,71.2,68,66.6,59.9,58.8,59.1,59.7,61.5,62.4,61.7,61.3,60.3,60,59,57.3,57.9,57.1,56.3,55.8,55.6,56.8,56.7],e:'£57',k:0}],lo:0,top:80,step:20,f:v=>'£'+v,d:v=>'about £'+Math.round(v)},
 'ukw-cover':{t:'line',x:['2027','2028','2029','2030','2031'],s:[{n:'Forecast',v:[1.6,1.7,1.9,2,2],k:0},{n:'£50',v:[1.4,1.4,1.5,1.5,1.5],k:1},{n:'£40',v:[1.3,1.3,1.3,1.3,1.3],k:1},{n:'£30',v:[1.2,1.1,1.1,1.1,1.1],k:1},{n:'£20',v:[1,.9,.9,.9,.8],k:1},{n:'£10',v:[.9,.8,.7,.7,.6],k:1}],mark:1,lo:0,top:2,step:.5,f:v=>v.toFixed(1)+'x',d:v=>v.toFixed(1)+'x'},
 'ukw-sensitivity':{t:'sides',c:['Wind farm life, 5 years','Power prices, 10%','Wind output, 10-year range','Discount rate, 0.75 points','Inflation, 0.5 points'],n:['Bad direction','Good direction'],v:[[-16.2,11.2],[-13.6,13.6],[-13.2,13.2],[-5.6,5.9],[-5.5,5.8]],f:v=>signed(v)+'p'},
 'ukw-debt':{t:'bar',c:['2027','2028','2029','2030','2031','2032','2033','2034','2036'],s:[{n:'Loans',v:[450,250,175,350,265,100,50,50,390]}],f:v=>'£'+v+'m',top:500,step:100},
 'ukw-returns':{t:'bar',c:['Bad','Middle','Good'],s:[{n:'Return',v:[2,9.2,12.3]}],f:v=>v.toFixed(1)+'%',top:15,step:5},
 'winc-sectors':{t:'bar',flat:1,c:['Technology','Financials','Health care','Communication','Industrials','Consumer discretionary','Consumer staples','Energy','Utilities','Other sectors','Cash and derivatives'],s:[{n:'Share',v:[25.7,13.6,11.3,9.9,9.5,7.4,7.3,5.6,4.4,2.8,2.6]}],f:v=>v.toFixed(1)+'%',top:30,step:10},
 'winc-payments':{t:'bar',c:['Apr|2024','Jul|2024','Oct|2024','Jan|2025','Apr|2025','Jul|2025','Oct|2025','Jan|2026','Apr|2026','Jul|2026','Sep|2026','Oct|2026','Nov|2026','Dec|2026'],s:[{n:'Payment',v:[3.1,11.6,10.6,13.7,10.8,17,12,13,15,17.1,8.9,4.7,3.8,6.9]}],f:v=>v.toFixed(1),top:20,step:5,a:v=>v},
 'winc-yield':{t:'bar',c:['As quoted','Last 3 payments','Corrected'],s:[{n:'Yield',v:[12.6,11.2,10.8]}],f:v=>v.toFixed(1)+'%',top:15,step:5},
 'winc-returns':{t:'bar',c:['Year to|Sep 2025','Calendar|2025','Year to|Sep 2026','Latest|12 months','Since launch,|per year'],s:[{n:'WINC',v:[16,20.8,16.6,9.7,14.4]},{n:'MSCI World',v:[17.3,21.1,15.2,8.3,14]}],f:v=>v.toFixed(1)+'%',top:25,step:5},
 'winc-path':{t:'line',x:['Today','Year 1','Year 2','Year 3','Year 4','Year 5'],s:[{n:'Good',v:[5.51,5.51,5.51,5.51,5.51,5.51],e:'$5.51',k:1},{n:'Middle',v:[5.51,5.26,5.03,4.8,4.58,4.37],e:'$4.37',k:0},{n:'Bad',v:[5.51,4.88,4.32,3.82,3.38,2.99],e:'$2.99',k:1}],lo:0,top:6,step:2,f:v=>'$'+v,d:v=>'$'+v.toFixed(2)}};
const txt=(x,y,s,a='middle',c='')=>`<text x="${x}" y="${y}" text-anchor="${a}"${c?` class="${c}"`:''}>${s}</text>`,wide=s=>s.length*7.6;
const ticks=c=>{const r=[];for(let v=c.lo||0;v<=c.top+1e-9;v+=c.step)r.push(+v.toFixed(2));return r};
const box=(x,y,w,h,k,t)=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" fill="${K[k]}"${k===3?' stroke="var(--a)"':''}><title>${t}</title></rect>`;
function legend(names,W){let x=0,y=0,o='';for(const[n,k]of names){const w=wide(n)+42;if(x&&x+w>W){x=0;y+=24}o+=`<rect x="${x+.5}" y="${y+.5}" width="12" height="12" fill="${K[k]}"${k===3?' stroke="var(--a)"':''}/>`+txt(x+20,y+11,n,'start');x+=w}return[o,y+34]}
function columns(c,W){ // bar and steps share this: rows of {n, m:[{lo,hi,k,t}]}
 let rows,names=[],lo=c.lo||0;
 if(c.t==='steps'){let at=0;rows=c.v.map(([n,v],i)=>{const end=!i||i===c.v.length-1,a=end?lo:at;at=end?v:+(at+v).toFixed(1);return{n,m:[{lo:Math.min(a,at),hi:Math.max(a,at),k:end?0:v>0?1:3,t:end?v+'p':signed(v)}]}});names=[['Total',0],['Added',1],['Taken away',3]]}
 else{rows=c.c.map((n,i)=>({n,m:c.s.map((s,k)=>({lo,hi:s.v[i],k,t:c.f(s.v[i])}))}));if(c.s.length>1)names=c.s.map((s,k)=>[s.n,k])}
 const n=rows[0].m.length,[L,top]=names.length?legend(names,W):['',18],T=ticks(c),fa=c.a||(String(c.f(1))==='1.0%'?pc:c.f),tip=(r,b,k)=>`${r.n.replace('|',' ')}${n>1?', '+names[k][0]:''}: ${b.t}`;let o=L;
 const slot=(W-60)/rows.length;if(!c.flat&&n*(n>1?46:38)<=slot&&rows.every(r=>r.n.split('|').every(q=>wide(q)*.8<=slot))){const l=c.t==='steps'?46:Math.max(...T.map(v=>wide(String(fa(v)))))+22,H=top+220,y=v=>H-(v-lo)/(c.top-lo)*220,s=(W-l)/rows.length,w=Math.min(64,s*(W<560?.92:.72)/n);
  for(const v of T)o+=`<line class="${v===lo?'z':'g'}" x1="${l}" x2="${W}" y1="${y(v)}" y2="${y(v)}"/>`+txt(l-10,y(v)+5,fa(v),'end','ax');
  rows.forEach((r,i)=>{const x=l+s*(i+.5)-w*n/2;r.m.forEach((b,k)=>{o+=box(x+w*k+1,y(b.hi),w-2,y(b.lo)-y(b.hi),b.k,tip(r,b,k))+txt(x+w*(k+.5),y(b.hi)-7,b.t)});r.n.split('|').forEach((q,j)=>o+=txt(l+s*(i+.5),H+21+j*17,q,'middle','ax'))});
  return[o,H+(rows.some(r=>r.n.includes('|'))?46:28)]}
 const l=Math.max(...rows.map(r=>wide(r.n)))+14,x=v=>l+(v-lo)/(c.top-lo)*(W-l-50),bh=n>1?17:20,gap=n>1?16:12;let y=top-10;
 for(const r of rows){o+=txt(0,y+bh*n/2+5,r.n.replace('|',' '),'start');r.m.forEach((b,k)=>{o+=box(x(b.lo),y+bh*k+1,x(b.hi)-x(b.lo),bh-2,b.k,tip(r,b,k))+txt(x(b.hi)+7,y+bh*k+bh/2+5,b.t,'start')});y+=bh*n+gap}
 return[o+`<line class="z" x1="${l}" x2="${l}" y1="${top-14}" y2="${y-gap+4}"/>`,y]}
function stack(c,W){let[o,y]=legend(c.n.map((n,k)=>[n,k]),W);y+=6;c.c.forEach((n,i)=>{o+=txt(0,y+4,n,'start');let x=0;c.v[i].forEach((v,k)=>{const w=v/100*W;o+=box(x+1,y+13,w-2,34,k,`${n}, ${c.n[k]}: ${v}%`);if(w>44)o+=`<text x="${x+w/2}" y="${y+35}" text-anchor="middle"${k?'':' style="fill:#fff"'}>${v}%</text>`;x+=w});y+=76});return[o,y-20]}
function sides(c,W){let[o,y]=legend(c.n.map((n,k)=>[n,k]),W);const narrow=W<560,l=narrow?0:Math.max(...c.c.map(wide)),mid=(l+W)/2,s=((W-l)/2-52)/Math.max(...c.v.flat().map(Math.abs)),y0=y-6;c.c.forEach((n,i)=>{o+=txt(0,narrow?y+8:y+16,n,'start');if(narrow)y+=18;const[a,b]=c.v[i];o+=box(mid+a*s,y,-a*s,22,0,n+': '+c.f(a))+box(mid,y,b*s,22,1,n+': '+c.f(b))+txt(mid+a*s-7,y+16,c.f(a),'end')+txt(mid+b*s+7,y+16,c.f(b),'start');y+=narrow?40:36});return[o+(narrow?'':`<line class="z" x1="${mid}" x2="${mid}" y1="${y0}" y2="${y-8}"/>`),y]}
function lines(c,W){const T=ticks(c),l=Math.max(...T.map(v=>wide(String(c.f(v)))))+18,end=c.s.map(s=>c.s.length>1?`${s.n} ${s.e||c.d(s.v.at(-1))}`:s.e),r=Math.max(...end.map(wide))+16,H=250,y=v=>H-(v-c.lo)/(c.top-c.lo)*230,x=i=>l+10+i/(c.x.length-1)*(W-l-r-10);let o='';
 for(const v of T)o+=`<line class="${v===(c.mark??c.lo)?'z':'g'}" x1="${l}" x2="${W-r+10}" y1="${y(v)}" y2="${y(v)}"/>`+txt(l-10,y(v)+5,c.f(v),'end','ax');
 const ev=c.every?(W<560?8:c.every):W<480&&c.x.length>5?(c.x.length-1):1;c.x.forEach((q,i)=>{if(i%ev===0)o+=txt(x(i),H+22,q,'middle','ax')});
 c.s.forEach((s,j)=>{o+=`<polyline points="${s.v.map((v,i)=>x(i)+','+y(v)).join(' ')}" fill="none" stroke="${K[s.k]}" stroke-width="${s.k?2:3}" stroke-linejoin="round"/>`+s.v.map((v,i)=>`<circle cx="${x(i)}" cy="${y(v)}" r="${c.dots===0?8:4}" ${c.dots===0?'fill="transparent"':`fill="${K[s.k]}"`}><title>${s.n}, ${c.x[i]}: ${c.d(v)}</title></circle>`).join('')+txt(x(s.v.length-1)+12,y(s.v.at(-1))+5,end[j],'start')});return[o,H+30]}
const draw=()=>document.querySelectorAll('[data-chart]').forEach(e=>{const W=e.clientWidth,c=CHARTS[e.dataset.chart];if(!W||!c)return;const[o,H]=({stack,sides,line:lines}[c.t]||columns)(c,W);e.innerHTML=`<svg height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${e.dataset.alt}">${o}</svg>`});
draw();addEventListener('hashchange',draw);let t;addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(draw,120)});
}
