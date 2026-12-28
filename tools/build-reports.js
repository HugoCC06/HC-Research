// Turns each report in index.html into a plain printed document in assets/reports/.
// Run after changing a report:  node tools/build-reports.js   (needs Playwright with Chromium)
const fs=require('fs'),path=require('path'),http=require('http'),{chromium}=require('playwright');
const root=path.join(__dirname,'..'),types={'.html':'text/html','.css':'text/css','.js':'text/javascript','.woff2':'font/woff2'};
const server=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(new URL(q.url,'http://x').pathname).replace(/\/$/,'/index.html'));
 if(!f.startsWith(root)||!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(fs.readFileSync(f))});
const CSS=`
:root{--a:#222;--b:#8a8a8a;--k2:#bdbdbd;--k3:#eee}*{box-sizing:border-box}
body{margin:0;color:#000;font:10.5pt/1.45 "Liberation Serif","Times New Roman",serif;font-variant-numeric:lining-nums}
h1{font-size:23pt;line-height:1.15;font-weight:600;margin:0 0 5pt}.sub{font-size:12pt;line-height:1.45;margin:0 0 13pt;color:#333}
h2{font-size:13.5pt;font-weight:600;margin:17pt 0 5pt;break-after:avoid}h3{font-size:10.5pt;font-weight:700;margin:12pt 0 3pt;break-after:avoid}
p{margin:0 0 6.5pt;orphans:3;widows:3}a{color:inherit;text-decoration:underline;text-decoration-color:#999;text-underline-offset:2pt}
.info{border-top:1.2pt solid #000;border-bottom:.5pt solid #000;margin-bottom:15pt}.info td{border:0;padding:3pt 14pt 3pt 0;width:25%}.info td:nth-child(odd){color:#555;width:21%}
figure{margin:12pt 0 14pt;break-inside:avoid}figcaption{font-weight:700;font-size:9.5pt;margin-bottom:5pt;break-after:avoid}figcaption span{font-weight:400;color:#555}
.src{font-size:8.5pt;line-height:1.4;color:#555;margin:5pt 0 0}
table{border-collapse:collapse;width:100%;font-size:9.5pt;line-height:1.3;font-variant-numeric:lining-nums tabular-nums}th,td{text-align:left;vertical-align:top;padding:3.4pt 10pt 3.4pt 0;border-bottom:.4pt solid #bbb}thead th{border-top:1pt solid #000;border-bottom:.6pt solid #000;vertical-align:bottom}tr{break-inside:avoid}
.n td:not(:first-child),.n th:not(:first-child){text-align:right;padding:3.4pt 0 3.4pt 10pt}.sum td{font-weight:700;border-top:.6pt solid #000}.base{font-weight:700;text-decoration:underline}tbody tr:last-child td{border-bottom:.6pt solid #000}td .muted{color:#555}
.pair{align-items:end;display:grid;grid-template-columns:1fr 1fr;gap:0 26pt}svg{display:block;width:100%;height:auto;overflow:visible}svg text{font:12px "Liberation Serif","Times New Roman",serif;fill:#000}svg .g{stroke:#ddd}svg .z{stroke:#555}
.cones{display:grid;grid-template-columns:repeat(auto-fit,minmax(200pt,1fr));gap:0 20pt}.cones h3{margin-top:0}.cones .small{font-size:9pt;color:#555;margin-bottom:6pt}
table:not(.n):not(.info):not(.watch) td:first-child{white-space:nowrap}.one svg{width:270pt}
.end{break-inside:avoid;border-top:.5pt solid #000;margin-top:15pt;padding-top:7pt;font-size:8.5pt;line-height:1.4}.end h2{font-size:11pt;margin:0 0 5pt}.end p{margin-bottom:3.5pt}`;
// runs in the page: rebuild one report section as a document
function convert([id,css]){
 const $=(q,r)=>r.querySelector(q),all=(q,r)=>[...r.querySelectorAll(q)],S=document.getElementById(id),clean=e=>{const c=e.cloneNode(true);all('a[href^="#"]',c).forEach(a=>a.replaceWith(a.textContent));return c.innerHTML.trim().replace('The shaded figure','The underlined figure').replace(' See the disclosures.','')};
 const NAME={'Valuation':'Five-year assumptions','How the prices were worked out':'Middle-case assumptions','Against analyst targets':'Price targets','What would change the view':'Events to watch','AI news this week':'News and its effect on Amazon','Third-quarter results':'Results by segment'};
 let fig=0,tab=0,no=0,out='';
 const cap=(t,s,k)=>`<figcaption>${k} ${k==='Figure'?++fig:++tab}. ${t}${s?` <span>(${s.charAt(0).toLowerCase()===s.charAt(0)||/^(AWS|US|December|GAAP)/.test(s)?s:s.charAt(0).toLowerCase()+s.slice(1)})</span>`:''}</figcaption>`;
 const columns=(b,W)=>{const R=all('.bar-line',b).map(l=>({n:l.children[0].textContent,w:parseFloat($('.bar-fill',l).style.width),v:l.children[2].textContent,l:$('.bar-fill',l).classList.contains('light')})),H=W>400?176:170,s=W/R.length,bw=Math.min(54,s*.6),h=H-44;
  return`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${R.map(r=>r.n+' '+r.v).join(', ')}">${R.map((r,i)=>{const x=s*i+s/2,t=h*r.w/100,y=H-22-t;return`<rect x="${x-bw/2}" y="${y}" width="${bw}" height="${t}" fill="${r.l?'#8a8a8a':'#222'}"/><text x="${x}" y="${y-6}" text-anchor="middle">${r.v}</text><text x="${x}" y="${H-5}" text-anchor="middle">${r.n}</text>`}).join('')}<line x1="0" x2="${W}" y1="${H-22}" y2="${H-22}" class="z"/></svg>`};
 const table=t=>`<table class="${t.classList.contains('num')||/Datadog/.test(t.tHead.textContent)&&/\$/.test(t.textContent)?'n':t.classList.contains('watch')?'watch':''}">${all('tr',t).map((r,i)=>(i?'':'<thead>')+`<tr class="${r.className}">${[...r.cells].map(c=>`<${c.tagName} class="${c.className}"${/^\d+ to /.test(c.textContent)?' style="white-space:normal"':''}>${clean(c)}</${c.tagName}>`).join('')}</tr>`+(i?'':'</thead><tbody>')).join('')}</tbody></table>`;
 const chart=(e,h2,W)=>{const t=$('.chart-title h3',e)?.textContent,s=$('.chart-title .muted',e)?.textContent,T=$('table',e),src=[...e.children].filter(x=>x.matches('.small.muted')).map(x=>`<p class="src">${clean(x)}</p>`).join('');
  let k='Figure',b;if(T){k='Table';b=table(T)}else if($('.bar-chart',e))b=columns(e,W||620);else if($('.cones',e))b=`<div class="cones ${all('svg',e).length>1?'':'one'}">${$('.cones',e).innerHTML}</div>`;else b=$('.rev',e).innerHTML;
  const name=t||(T?(T.tHead.rows[0].cells[0].textContent==='Share price'?'Price scenarios':NAME[h2]||h2):'Price scenarios, change from today');
  return`<figure${T&&T.rows.length>9?' style="break-inside:auto"':''}>${cap(name,s,k)}${b}${src}</figure>`};
 const body=(e,h2)=>{let o='';const K=[...e.children];if($('.cones',e))K.sort((a,b)=>b.matches('.paper-copy')-a.matches('.paper-copy')); // text first, so a tall figure doesn't leave a gap
  for(const c of K){if(c.tagName==='H2')continue;
  if(c.matches('.paper-copy'))o+=[...c.children].map(p=>`<p>${clean(p)}</p>`).join('');
  else if(c.matches('.pairs'))o+=`<div class="pair">${[...c.children].map(x=>chart(x,h2,300)).join('')}</div>`;
  else if(c.matches('.chart-box'))o+=chart(c,h2);
  else if(c.matches('.risk-grid,.scenario-grid'))o+=[...c.children].map(x=>`<p><b>${$('h3',x).textContent}.</b> ${[...x.children].slice(1).map(y=>clean(y)).join(' ')}</p>`).join('');
  else o+=`<p class="src" style="margin-bottom:9pt">${clean(c)}</p>`}return o};
 const dl=all('.rh dl>div',S).map(d=>[$('dt',d).textContent,$('dd',d).textContent]);let info='';for(let i=0;i<dl.length;i+=2)info+=`<tr>${[dl[i],dl[i+1]||['','']].map(d=>`<td>${d[0]}</td><td>${d[1]}</td>`).join('')}</tr>`;
 out=`<h1>${$('h1',S).textContent}</h1><p class="sub">${$('.rh .lead',S).textContent}</p><table class="info"><tbody>${info}</tbody></table><h2 style="margin-top:0">Summary</h2>${all('.thesis-box',S).map(b=>`<p><b>${$('h3',b).textContent}.</b> ${$('p',b).textContent}</p>`).join('')}
 ${/>Key figures<\/h2>/.test(S.innerHTML)?'':`<figure>${cap('Key figures','','Table')}<table class="n"><thead><tr><th>Measure</th><th>Figure</th></tr></thead><tbody>${all('.data-card',S).map(d=>`<tr><td>${$('span',d).textContent}</td><td>${$('strong',d).textContent}</td></tr>`).join('')}</tbody></table></figure>`}`;
 let last='';for(const p of all('.paper-section',S)){const h=$(':scope>h2',p);if(!h){last+=[...p.children].map(x=>`<p>${clean(x)}</p>`).join('');continue}out+=`<h2>${++no}. ${h.textContent}</h2>${body(p,h.textContent)}`}
 out+=`<div class="end"><h2>Important information</h2>${last}${all('#disclosures .legal>div',document).filter(d=>!/Performance/.test($('h3',d).textContent)).map(d=>`<p><b>${$('h3',d).textContent}.</b> ${$('p',d).textContent}</p>`).join('')}</div>`;
 const title=$('h1',S).textContent,date=dl.find(d=>/Published|Updated/.test(d[0]))[1];
 return{file:$('a[download]',S).getAttribute('href'),title,date,html:`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>${title} | HC Research</title><style>${css}</style></head><body>${out}</body></html>`}}
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const base=`http://127.0.0.1:${server.address().port}/`,b=await chromium.launch();
 try{const p=await b.newPage({viewport:{width:760,height:900}}),ids=await(await p.goto(base),p.evaluate(()=>[...document.querySelectorAll('.paper')].map(s=>s.id)));
 for(const id of ids){await p.goto(base+'#'+id);await p.reload();await p.evaluate(()=>document.fonts.ready);await p.addStyleTag({content:'.content{display:block!important}.cones{width:'+(id==='amazon'?420:340)+'px!important;grid-template-columns:1fr!important}'});await p.setViewportSize({width:700,height:900});await p.evaluate(()=>dispatchEvent(new Event('resize')));await p.waitForTimeout(350);
  const d=await p.evaluate(convert,[id,CSS]),q=await b.newPage();await q.route('**/print.html',r=>r.fulfill({contentType:'text/html',body:d.html}));await q.goto(base+'print.html');await q.evaluate(()=>document.fonts.ready);
  const bar=(l,r)=>`<div style="width:100%;padding:0 20mm;display:flex;justify-content:space-between;font:8px Georgia,serif;color:#444"><span>${l}</span><span>${r}</span></div>`;
  await q.pdf({path:path.join(root,d.file),format:'A4',margin:{top:'20mm',bottom:'18mm',left:'20mm',right:'20mm'},displayHeaderFooter:true,headerTemplate:bar('HC Research',d.title),footerTemplate:bar(d.date,'Page <span class="pageNumber"></span> of <span class="totalPages"></span>'),tagged:true,outline:true});
  console.log(d.file,Math.round(fs.statSync(path.join(root,d.file)).size/1024)+'KB');await q.close()}}finally{await b.close();server.close()}})();
