// Track record. START is fixed: never edit it. POINTS gets one line a month from tools/update-record.js
// START.fx: dollars per unit, from European Central Bank reference rates. START.price: [currency, closing price]. START.weight: % of each portfolio
const START={"date":"2026-12-31",
"fx":{"$":1,"€":1.0585,"£":1.27071,"kr ":0.099924},
"price":{"ABT":["$",110.01],"ACHR":["$",2.76],"AEM":["$",165.78],"AGRO":["$",8.76],"ALB":["$",81.12],"AMRC":["$",21.83],"ASTS":["$",24.83],"AVAV":["$",127.37],"AWK":["$",151.26],"BDX":["$",211.2],"BE":["$",205.54],"BEP":["$",36.9],"BRK.B":["$",587.01],"BSX":["$",45.9],"CALM":["$",64.27],"CCJ":["$",65.91],"CL":["$",94.06],"CTVA":["$",7.5],"CWCO":["$",24.54],"DAR":["$",48.69],"DD":["$",150.28],"DE":["$",615.51],"DFTX":["$",31.39],"DMC":["$",26.55],"ENB":["$",48.62],"ERAS":["$",17.67],"EVEX":["$",1.28],"EW":["$",103.63],"FCX":["$",56.3],"FELE":["$",97.58],"FNV":["$",252.06],"FRO":["$",54.87],"FSLR":["$",147.05],"GE":["$",340.96],"GMED":["$",78.68],"GSL":["$",42.91],"HEI":["$",337.59],"HL":["$",11.35],"HTGC":["$",15.98],"HWM":["$",239.44],"INSP":["$",55.42],"INSW":["$",117.76],"JNJ":["$",257.09],"JOBY":["$",3.36],"KO":["$",93.24],"LMAT":["$",73.7],"MAIN":["$",60.13],"MO":["$",76.61],"MP":["$",42.14],"MRK":["$",137.39],"NBIS":["$",85.94],"NEE":["$",82.25],"NIO":["$",2.53],"NLST":["$",6.48],"O":["$",57.68],"ORA":["$",82.96],"PEP":["$",139.26],"PFE":["$",26.41],"PG":["$",172.63],"PL":["$",11.53],"PURR":["$",7.96],"RKLB":["$",51.95],"RTX":["$",207.66],"SO":["$",92.63],"STVN":["$",15.08],"SYK":["$",289.61],"TARS":["$",73.43],"TLN":["$",432.75],"TRIN":["$",16.5],"VICI":["$",23.23],"VLTO":["$",115.96],"VRTX":["$",512.51],"VST":["$",138.68],"VZ":["$",51.16],"WM":["$",240.21],"WMT":["$",123.21],"XYL":["$",95.29],"MOO":["$",77.39],"WINC":["£",4.289],"IUKD":["£",10.184],"UKW":["£",1.184],"FGEN":["£",0.921],"TFIF":["£",1.066],"SEQI":["£",0.799],"HO":["€",288.7],"AUSS":["kr ",90],"AENA":["€",27.8],"IAG":["€",5.51],"MEL":["€",11.56],"CIRSA":["€",21.7],"FDR":["€",18.8],"ADZ":["€",6.45],"IDR":["€",72.3],"CAF":["€",74.6],"MVC":["€",10.34],"MAP":["€",4.164],"PSG":["€",3.045]},
"weight":{"core-income":{"WINC":8,"VICI":6,"IUKD":6,"VZ":6,"UKW":6,"MO":5,"INSW":5,"FGEN":5,"HTGC":5,"TFIF":5,"JNJ":5,"ENB":4,"KO":4,"SEQI":4,"GSL":4,"MAIN":4,"PFE":4,"O":4,"PEP":3,"FRO":3,"ASTS":2,"TRIN":2},
 "high-potential":{"RKLB":7,"PL":7,"ASTS":7,"DFTX":7,"ERAS":7,"TARS":7,"NBIS":7,"NLST":9,"VST":9,"DAR":9,"NIO":9,"ACHR":7,"PURR":8},
 "defensive":{"PG":10,"CL":10,"WMT":10,"WM":10,"AWK":10,"SO":10,"JNJ":10,"BDX":10,"BRK.B":10,"RTX":10},
 "healthcare":{"SYK":9,"GMED":9,"INSP":10,"BSX":9,"EW":9,"LMAT":9,"MRK":9,"VRTX":9,"JNJ":8,"STVN":10,"ABT":9},
 "future-of-flight":{"GE":13,"HEI":13,"HWM":13,"EVEX":16,"JOBY":15,"HO":17,"AVAV":13},
 "gold-and-metals":{"AEM":16,"FNV":16,"FCX":17,"ALB":17,"MP":17,"HL":17},
 "farming":{"DMC":18,"AGRO":17,"CALM":18,"AUSS":17,"MOO":16,"DE":7,"CTVA":7},
 "energy":{"ORA":12,"NEE":11,"BEP":10,"TLN":13,"VST":12,"BE":12,"FSLR":11,"CCJ":10,"AMRC":9},
 "water":{"XYL":17,"FELE":17,"AWK":17,"CWCO":16,"VLTO":17,"DD":16},
 "iberia":{"AENA":12,"IAG":9,"MEL":7,"CIRSA":12,"FDR":8,"ADZ":8,"IDR":13,"CAF":8,"MVC":7,"MAP":7,"PSG":9}}};
// d date, v value of each portfolio, sp S&P 500 with dividends. Everything starts at 100
const POINTS=[
{"d":"2026-12-31","v":{"core-income":100,"high-potential":100,"defensive":100,"healthcare":100,"future-of-flight":100,"gold-and-metals":100,"farming":100,"energy":100,"water":100,"iberia":100},"sp":100}
];
const NEXT='29 January 2027';
// The return my broker shows for HCR Core Income, as {d:'2027-01-29',since:'date first bought',r:1.2} in %, or null to leave it off the page
const ACCOUNT=null;
