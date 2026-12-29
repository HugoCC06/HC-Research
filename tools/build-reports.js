// Turns each report in index.html into a plain printed document in assets/reports/.
// Run after changing a report:  node tools/build-reports.js   (needs Playwright with Chromium)
const fs=require('fs'),path=require('path'),http=require('http'),{chromium}=require('playwright');
const root=path.join(__dirname,'..'),types={'.html':'text/html','.css':'text/css','.js':'text/javascript','.woff2':'font/woff2'};
const server=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(new URL(q.url,'http://x').pathname).replace(/\/$/,'/index.html'));
 if(!f.startsWith(root)||!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(fs.readFileSync(f))});
const CSS=`
:root{--a:#404040;--b:#a6a6a6;--k2:#d0d0d0;--k3:#f2f2f2}*{box-sizing:border-box}
body{margin:0;color:#000;font:11pt/1.35 Calibri,Carlito,sans-serif;font-variant-numeric:lining-nums}
h1{font-size:18pt;line-height:1.2;font-weight:700;margin:0 0 2pt}.sub{margin:0 0 10pt}.info{margin:0 0 12pt}.info p{margin:0}
h2{font-size:13pt;font-weight:700;margin:15pt 0 4pt;break-after:avoid}
p{margin:0 0 8pt;orphans:3;widows:3}a{color:#0563c1;text-decoration:underline}
figure{margin:10pt 0 12pt;break-inside:avoid}figcaption{font-weight:700;font-size:10.5pt;margin-bottom:4pt;break-after:avoid}figcaption span{font-weight:400}
.plot{border:.75pt solid #bfbfbf;padding:9pt 12pt 7pt;width:400pt;margin:0 auto}.plot figcaption{text-align:center;font-weight:400;font-size:12pt;color:#404040;margin-bottom:7pt}.pair .plot{width:auto}
.src{font-size:9pt;line-height:1.35;margin:4pt 0 0}.plot+.src{width:400pt;margin:4pt auto 0}.pair .plot+.src{width:auto}
table{border-collapse:collapse;width:100%;font-size:10pt;line-height:1.3;font-variant-numeric:lining-nums tabular-nums}th,td{text-align:left;vertical-align:top;padding:2.5pt 5.4pt;border:.5pt solid #000}th{font-weight:700}tr{break-inside:avoid}
.n td:not(:first-child),.n th:not(:first-child){text-align:right}.sum td,.base{font-weight:700}
.pair{align-items:end;display:grid;grid-template-columns:1fr 1fr;gap:0 14pt}svg{display:block;width:100%;height:auto;overflow:visible}svg text{font:12px Calibri,Carlito,sans-serif;fill:#404040}svg .g{stroke:#d9d9d9}svg .z{stroke:#8c8c8c}
.cones{display:grid;grid-template-columns:repeat(auto-fit,minmax(170pt,1fr));gap:0 18pt}.cones h3{margin:0 0 3pt;font-size:10.5pt}.cones .small{font-size:9pt;margin-bottom:6pt}
table:not(.n):not(.watch) td:first-child{white-space:nowrap}.one svg{width:270pt;margin:0 auto}
.end{margin-top:14pt;font-size:9.5pt}`;
// runs in the page: rebuild one report section as a document
function convert([id,css]){
 const $=(q,r)=>r.querySelector(q),all=(q,r)=>[...r.querySelectorAll(q)],S=document.getElementById(id),clean=e=>{const c=e.cloneNode(true);all('a[href^="#"]',c).forEach(a=>a.replaceWith(a.textContent));return c.innerHTML.trim().replace('The shaded figure','The figure in bold').replace(' See the disclosures.','')};
 const NAME={'Valuation':'Five-year assumptions','Method':'Middle-case assumptions','Analyst targets':'Price targets','What to watch':'','Recent AI news':'News and its effect on Amazon','Third-quarter results':'Results by segment'};
 let out='';
 const cap=(t,s)=>t?`<figcaption>${t}${s?` <span>(${/^(AWS|US|December|GAAP|GW)/.test(s)?s:s.charAt(0).toLowerCase()+s.slice(1)})</span>`:''}</figcaption>`:'';
 const columns=(b,W)=>{const R=all('.bar-line',b).map(l=>({n:l.children[0].textContent,w:parseFloat($('.bar-fill',l).style.width),v:l.children[2].textContent,l:$('.bar-fill',l).classList.contains('light')})),H=W>400?176:170,s=W/R.length,bw=Math.min(54,s*.6),h=H-44;
  return`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${R.map(r=>r.n+' '+r.v).join(', ')}">${R.map((r,i)=>{const x=s*i+s/2,t=h*r.w/100,y=H-22-t;return`<rect x="${x-bw/2}" y="${y}" width="${bw}" height="${t}" fill="${r.l?'#a6a6a6':'#404040'}"/><text x="${x}" y="${y-6}" text-anchor="middle">${r.v}</text><text x="${x}" y="${H-5}" text-anchor="middle">${r.n}</text>`}).join('')}<line x1="0" x2="${W}" y1="${H-22}" y2="${H-22}" class="z"/></svg>`};
 const table=t=>`<table class="${t.classList.contains('num')||/Datadog/.test(t.tHead.textContent)&&/\$/.test(t.textContent)?'n':t.classList.contains('watch')?'watch':''}">${all('tr',t).map((r,i)=>(i?'':'<thead>')+`<tr class="${r.className}">${[...r.cells].map(c=>`<${c.tagName} class="${c.className}"${/^\d+ to /.test(c.textContent)?' style="white-space:normal"':''}>${clean(c)}</${c.tagName}>`).join('')}</tr>`+(i?'':'</thead><tbody>')).join('')}</tbody></table>`;
 const chart=(e,h2,W)=>{const t=$('.chart-title h3',e)?.textContent,s=$('.chart-title .muted',e)?.textContent,T=$('table',e),src=[...e.children].filter(x=>x.matches('.small.muted')).map(x=>`<p class="src">${clean(x)}</p>`).join('');
  let k='Figure',b;if(T){k='Table';b=table(T)}else if($('.bar-chart',e))b=columns(e,W||620);else if($('.cones',e))b=`<div class="cones ${all('svg',e).length>1?'':'one'}">${$('.cones',e).innerHTML}</div>`;else b=$('.rev',e).innerHTML;
  const name=t||(T?(T.tHead.rows[0].cells[0].textContent==='Share price'?'Price scenarios':h2==='Key figures'?'':NAME[h2]??h2):'Price scenarios, change from today');
  return T?`<figure${T.rows.length>9?' style="break-inside:auto"':''}>${cap(name===h2?'':name,s)}${b}${src}</figure>`:`<figure><div class="plot">${cap(name,s)}${b}</div>${src}</figure>`};
 const body=(e,h2)=>{let o='';const K=[...e.children];if($('.cones',e))K.sort((a,b)=>b.matches('.paper-copy')-a.matches('.paper-copy')); // text first, so a tall figure doesn't leave a gap
  for(const c of K){if(c.tagName==='H2')continue;
  if(c.matches('.paper-copy'))o+=[...c.children].map(p=>`<p>${clean(p)}</p>`).join('');
  else if(c.matches('.pairs'))o+=`<div class="pair">${[...c.children].map(x=>chart(x,h2,300)).join('')}</div>`;
  else if(c.matches('.chart-box'))o+=chart(c,h2);
  else if(c.matches('.risk-grid,.scenario-grid'))o+=[...c.children].map(x=>`<p><b>${$('h3',x).textContent}.</b> ${[...x.children].slice(1).map(y=>clean(y)).join(' ')}</p>`).join('');
  else o+=`<p class="src" style="margin-bottom:9pt">${clean(c)}</p>`}return o};
 const dl=all('.rh dl>div',S).map(d=>[$('dt',d).textContent,$('dd',d).textContent]),when=dl.find(d=>/Published|Updated/.test(d[0]))[1];
 out=`<h1>${$('h1',S).textContent}</h1><p class="sub">${when}</p><div class="info">${dl.filter(d=>!/Published|Updated/.test(d[0])).map(d=>`<p>${d[0]}: ${d[1]}</p>`).join('')}</div><h2>Summary</h2>${all('.thesis-box',S).map(b=>`<p>${$('p',b).textContent}</p>`).join('')}
 ${/>Key figures<\/h2>/.test(S.innerHTML)?'':`<figure><table class="n"><thead><tr><th>Measure</th><th>Figure</th></tr></thead><tbody>${all('.data-card',S).map(d=>`<tr><td>${$('span',d).textContent}</td><td>${$('strong',d).textContent}</td></tr>`).join('')}</tbody></table></figure>`}`;
 let last='';for(const p of all('.paper-section',S)){const h=$(':scope>h2',p);if(!h){last+=[...p.children].map(x=>`<p>${clean(x)}</p>`).join('');continue}const t=h.textContent;
  if(t==='Sources'){out+=`<h2>Sources</h2>${all('a',p).map(a=>`<p class="links" style="margin:0 0 2pt">${a.outerHTML}</p>`).join('')}`;continue}
  out+=`${t==='Summary'?'':`<h2>${t}</h2>`}${body(p,t)}`}
 // the site speaks as a firm, the downloads as one author
 const doc=document.createElement('div');doc.innerHTML=out+`<div class="end">${last}<p>I am not authorised by the Financial Conduct Authority and do not manage money for others. Forecasts are my own assumptions, correct only at the dates shown. Investments can fall as well as rise.</p></div>`;
 const w=document.createTreeWalker(doc,4);for(let n;n=w.nextNode();)if(!n.parentNode.closest('a'))n.data=n.data.replace(/\b[Ww]e are\b/g,'I am').replace(/\b[Ww]e(?= were told)/g,'investors').replace(/\b[Ww]e\b/g,'I').replace(/\bOur\b/g,'My').replace(/\bour\b/g,'my').replace(/\bUs\b/g,'Us');
 out=doc.innerHTML.replace('<th class="">HC Research</th>','<th>My middle case</th>').replace(/(<div class="end">[\s\S]*?)(This is not personal financial advice\.)/,(m,a,b)=>a+(/HCR Core Income/.test(a)&&!/real portfolio/.test(a)?'HCR Core Income is my real portfolio, so I have money in its holdings. ':'')+b).replace('HCR Core Income, my real portfolio, does not own it.','My real portfolio, HCR Core Income, does not own it.');
 const title=$('h1',S).textContent,date=when;
 return{file:$('a[download]',S).getAttribute('href'),title,date,html:`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>${title} | HC Research</title><style>${css}</style></head><body>${out}</body></html>`}}
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const base=`http://127.0.0.1:${server.address().port}/`,b=await chromium.launch();
 try{const p=await b.newPage({viewport:{width:760,height:900}}),ids=await(await p.goto(base),p.evaluate(()=>[...document.querySelectorAll('.paper')].map(s=>s.id)));
 for(const id of ids){await p.goto(base+'#'+id);await p.reload();await p.evaluate(()=>document.fonts.ready);await p.addStyleTag({content:'.content{display:block!important}.cones{width:'+(id==='amazon'?420:340)+'px!important;grid-template-columns:1fr!important}'});await p.setViewportSize({width:700,height:900});await p.evaluate(()=>dispatchEvent(new Event('resize')));await p.waitForTimeout(350);
  const d=await p.evaluate(convert,[id,CSS]),q=await b.newPage();await q.route('**/print.html',r=>r.fulfill({contentType:'text/html',body:d.html}));await q.goto(base+'print.html');await q.evaluate(()=>document.fonts.ready);
  await q.pdf({path:path.join(root,d.file),format:'A4',margin:{top:'25.4mm',bottom:'25.4mm',left:'25.4mm',right:'25.4mm'},displayHeaderFooter:true,headerTemplate:'<span></span>',footerTemplate:'<div style="width:100%;text-align:center;font:10px Carlito,Calibri,sans-serif"><span class="pageNumber"></span></div>',tagged:true,outline:true});
  console.log(d.file,Math.round(fs.statSync(path.join(root,d.file)).size/1024)+'KB');await q.close()}}finally{await b.close();server.close()}})();
