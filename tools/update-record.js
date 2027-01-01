// Adds one month to the track record in assets/record.js:  node tools/update-record.js month.json
// month.json: {"date":"2027-01-29","next":"26 February 2027","fx":{"€":1.05,"£":1.26,"kr ":0.1},
//  "price":{"VZ":51.2, ...every ticker in START.price, in the same currency (pounds, not pence)},
//  "dividend":{"VZ":0.69, ...total per share since 31 December 2026, counted from the ex-dividend date},
//  "split":{"ABC":2}, optional: shares now held for each one at the start
//  "sp500tr":[level on 31 December 2026, level now]}   the S&P 500 Total Return index
const fs=require('fs'),path=require('path'),file=path.join(__dirname,'../assets/record.js'),src=fs.readFileSync(file,'utf8'),{START,POINTS}=new Function(src+';return{START,POINTS}')(),m=JSON.parse(fs.readFileSync(process.argv[2]));
const fx={$:1,...m.fx},missing=Object.keys(START.price).filter(t=>!(m.price[t]>0));
if(missing.length)throw Error('No price for '+missing.join(', '));
if(!(m.date>POINTS.at(-1).d))throw Error('The date must be after '+POINTS.at(-1).d);
for(const c of new Set(Object.values(START.price).map(p=>p[0])))if(!(fx[c]>0))throw Error('No exchange rate for '+c);
if(!(m.sp500tr?.length===2&&m.next))throw Error('sp500tr and next are needed');
const growth=t=>{const[c,p]=START.price[t],n=m.split?.[t]||1;return(m.price[t]*n+(m.dividend?.[t]||0))*fx[c]/(p*START.fx[c])};
for(const t in START.price){const g=growth(t);if(g<.5||g>2)console.log('Check',t,'x'+g.toFixed(2))}
const v=Object.fromEntries(Object.entries(START.weight).map(([id,w])=>[id,+Object.entries(w).reduce((s,[t,x])=>s+x*growth(t),0).toFixed(2)])),line=JSON.stringify({d:m.date,v,sp:+(100*m.sp500tr[1]/m.sp500tr[0]).toFixed(2)});
fs.writeFileSync(file,src.replace(/\n\];\nconst NEXT='[^']*'/,`,\n${line}\n];\nconst NEXT='${m.next}'`));console.log(line);
