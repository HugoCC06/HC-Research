// t ticker, n name, w weight %, y dividend yield %, c contribution to the 2026 back-test in points, s rationale, r type, g index into GROUPS
const GROUPS=[{"n": "Technology and telecoms", "w": 10}, {"n": "Consumer staples", "w": 12}, {"n": "Property", "w": 10}, {"n": "Shipping", "w": 12}, {"n": "Equity income funds", "w": 14}, {"n": "Healthcare", "w": 9}, {"n": "Lenders and credit", "w": 16}, {"n": "Speculative", "w": 2}, {"n": "Infrastructure", "w": 15}];
const HOLDINGS=[
{"t": "WINC", "n": "iShares World Equity High Income ETF", "w": 8, "y": 12.1, "c": 0.693, "s": "Global shares plus option selling to raise monthly income. That gives up some growth when markets rise.", "r": "Global income fund", "g": 4},
{"t": "VICI", "n": "VICI Properties", "w": 6, "y": 7.64, "c": -0.472, "s": "Property income from long leases, with rent growth built in.", "r": "Property income", "g": 2},
{"t": "IUKD", "n": "iShares UK Dividend ETF", "w": 6, "y": 4.55, "c": 0.54, "s": "Fifty high-yielding UK shares in one fund, adding income from outside the US.", "r": "UK dividend fund", "g": 4},
{"t": "VZ", "n": "Verizon", "w": 6, "y": 5.52, "c": 1.97, "s": "Mobile and broadband bills that customers pay every month, supporting a high dividend. Growth is slow and the debt is large.", "r": "Telecoms", "g": 0},
{"t": "UKW", "n": "Greencoat UK Wind", "w": 6, "y": 8.95, "c": 1.499, "s": "Owns stakes in UK wind farms and pays out much of the cash they produce. Low wind and falling power prices are the main risks.", "r": "Wind farm fund", "g": 8},
{"t": "MO", "n": "Altria", "w": 5, "y": 5.73, "c": 1.994, "s": "A high-income position backed by cash generation, pricing and shareholder distributions.", "r": "Consumer dividend", "g": 1},
{"t": "INSW", "n": "International Seaways", "w": 5, "y": 15.37, "c": 7.988, "s": "Crude and fuel tankers. It pays out heavily when shipping rates are high, and far less when they fall.", "r": "Tankers", "g": 3},
{"t": "FGEN", "n": "Foresight Environmental Infrastructure", "w": 5, "y": 8.8, "c": 2.131, "s": "Owns stakes in renewable energy and other environmental projects, mostly in the UK. Results depend on power prices, weather and interest rates.", "r": "Environmental infrastructure fund", "g": 8},
{"t": "HTGC", "n": "Hercules Capital", "w": 5, "y": 11.72, "c": -0.239, "s": "Lends to technology and life science companies backed by venture capital. High income, with losses likely to rise if start-up funding dries up.", "r": "Business lending", "g": 6},
{"t": "TFIF", "n": "TwentyFour Income Fund", "w": 5, "y": 10.16, "c": -0.096, "s": "Holds European asset-backed bonds, such as those secured on mortgages and consumer loans. High income, earned by taking credit risk.", "r": "Credit fund", "g": 6},
{"t": "JNJ", "n": "Johnson & Johnson", "w": 5, "y": 2.08, "c": 1.356, "s": "Medicines and medical devices, with one of the longest records of dividend increases. Patent expiries and legal claims are the risks.", "r": "Healthcare income", "g": 5},
{"t": "MSFT", "n": "Microsoft", "w": 4, "y": 0.84, "c": -0.11, "s": "Recurring software income, cloud exposure, AI upside and strong cash generation in one business.", "r": "Software and cloud", "g": 0},
{"t": "KO", "n": "Coca-Cola", "w": 4, "y": 2.25, "c": 1.504, "s": "A defensive consumer business with a strong brand, pricing power and a long dividend record.", "r": "Consumer dividend", "g": 1},
{"t": "SEQI", "n": "Sequoia Economic Infrastructure", "w": 4, "y": 8.62, "c": 0.164, "s": "Lends to infrastructure projects through loans and bonds. The income is steady while borrowers keep paying, so credit losses are the main risk.", "r": "Infrastructure lending fund", "g": 8},
{"t": "GSL", "n": "Global Ship Lease", "w": 4, "y": 6.54, "c": 1.093, "s": "Owns container ships and leases them to shipping lines at fixed rates. The leases make income more predictable than for tankers, until they come up for renewal.", "r": "Container ships", "g": 3},
{"t": "MAIN", "n": "Main Street Capital", "w": 4, "y": 7.3, "c": 0.233, "s": "Lends to smaller US companies and takes stakes in them. It pays monthly, with extra dividends when results allow. The risk is loan losses in a downturn.", "r": "Business lending", "g": 6},
{"t": "PFE", "n": "Pfizer", "w": 4, "y": 6.44, "c": 0.567, "s": "Healthcare income. The questions are the pipeline, post-COVID earnings and dividend sustainability.", "r": "Healthcare income", "g": 5},
{"t": "O", "n": "Realty Income", "w": 4, "y": 5.5, "c": 0.464, "s": "Thousands of properties on long leases, paying a monthly dividend. Growth is slow and sensitive to interest rates.", "r": "Property income", "g": 2},
{"t": "PEP", "n": "PepsiCo", "w": 3, "y": 4.17, "c": 0.089, "s": "Snacks and drinks brands with pricing power and an established dividend.", "r": "Consumer dividend", "g": 1},
{"t": "FRO", "n": "Frontline", "w": 3, "y": 16.31, "c": 5.207, "s": "A large crude tanker fleet that passes most of its profit to shareholders. The dividend moves with freight rates.", "r": "Tankers", "g": 3},
{"t": "ASTS", "n": "AST SpaceMobile", "w": 2, "y": 0.0, "c": -1.234, "s": "A high-risk satellite connectivity bet, kept small because execution and financing risk are substantial.", "r": "Satellites", "g": 7},
{"t": "TRIN", "n": "Trinity Capital", "w": 2, "y": 12.49, "c": 0.508, "s": "Lends to venture-backed and growing companies. High monthly income, earned by taking credit risk.", "r": "Business lending", "g": 6}
];

// HCR High Potential. t, n, w, s, r and g as above, p closing price in dollars on 24 December 2026, c share price change in 2026 up to that date, %
const HP_GROUPS=[{"n": "Space", "w": 21}, {"n": "Medicine", "w": 21}, {"n": "AI and memory", "w": 16}, {"n": "Power and fuel", "w": 18}, {"n": "Transport", "w": 16}, {"n": "Crypto", "w": 8}];
const HP_HOLDINGS=[
{"t": "RKLB", "n": "Rocket Lab", "w": 7, "p": 56.44, "c": -19.4, "s": "Launches small rockets and builds satellites. Orders reached $3.6bn, but its larger Neutron rocket has slipped to 2027 after a fault in a fuel tank.", "r": "Rockets and satellites", "g": 0},
{"t": "PL", "n": "Planet Labs", "w": 7, "p": 12.57, "c": -36.5, "s": "Photographs the Earth every day and sells the data. Revenue grew 32% last quarter and losses are shrinking. It relies heavily on government and defence customers.", "r": "Satellite images", "g": 0},
{"t": "ASTS", "n": "AST SpaceMobile", "w": 7, "p": 27.83, "c": -61.8, "s": "Wants to connect ordinary phones from space. It has 13 satellites and needs about 45 by mid-2027. Any delay means raising more money.", "r": "Satellites", "g": 0},
{"t": "DFTX", "n": "Definium Therapeutics", "w": 7, "p": 35.4, "c": 163.5, "s": "Three late-stage trials of its LSD-based treatment for anxiety and depression succeeded in 2026. It still needs approval, and has nothing on sale yet.", "r": "Psychiatric medicine", "g": 1},
{"t": "ERAS", "n": "Erasca", "w": 7, "p": 19.61, "c": 427.1, "s": "Its lead cancer drug shrank tumours in early trials. The patient groups were small, and most drugs at this stage never reach the market.", "r": "Cancer medicine", "g": 1},
{"t": "TARS", "n": "Tarsus Pharmaceuticals", "w": 7, "p": 78.31, "c": -4.8, "s": "Already sells an approved treatment for an eyelid disease, so it carries less risk than the other two. It depends on that one product.", "r": "Eye medicine", "g": 1},
{"t": "NBIS", "n": "Nebius", "w": 7, "p": 95.17, "c": 13.0, "s": "Rents out computing power for AI. Sales are growing very fast, but three customers bring in about 70% of them and it plans to spend at least $40bn in 2027.", "r": "AI cloud", "g": 2},
{"t": "NLST", "n": "Netlist", "w": 9, "p": 5.34, "c": 510.8, "s": "Licenses memory technology. Micron is paying it $600m over five years. Courts have ruled key patent claims invalid, so renewing those deals may be hard.", "r": "Memory patents", "g": 2},
{"t": "VST", "n": "Vistra", "w": 9, "p": 148.74, "c": -7.6, "s": "Owns nuclear and gas power stations, and signed a 20-year deal to supply Amazon. The steadiest company here, though lower Texas power prices would hurt.", "r": "Power", "g": 3},
{"t": "DAR", "n": "Darling Ingredients", "w": 9, "p": 48.33, "c": 34.3, "s": "Turns food waste into ingredients and renewable diesel. It makes a profit, which swings with commodity prices and US fuel policy.", "r": "Renewable fuel", "g": 3},
{"t": "NIO", "n": "NIO", "w": 9, "p": 2.66, "c": -47.8, "s": "Chinese electric cars. Close to making a profit, and deliveries rose 33% in the first 11 months of 2026. It expects the last quarter to be 17% to 19% lower than a year earlier.", "r": "Electric cars", "g": 4},
{"t": "ACHR", "n": "Archer Aviation", "w": 7, "p": 2.99, "c": -60.2, "s": "Building an electric air taxi. It can now fly test flights in Los Angeles but has no full approval, and it lost $275m last quarter.", "r": "Air taxis", "g": 4},
{"t": "PURR", "n": "Hyperliquid Strategies", "w": 8, "p": 8.46, "c": 136.6, "s": "Holds about 38.5 million HYPE tokens. The shares follow that one cryptocurrency, up and down.", "r": "Crypto", "g": 5}
];

// ---------- model portfolios: add a new one here, then give it a page in index.html ----------
// id is the page, note(h) is the line shown for a holding, avg shows the average yield of a group
const MODELS=[
 {id:'core-income',name:'HCR Core Income',flag:'Main portfolio',aim:'A high income from dividends, lending and infrastructure, spread across 22 holdings.',risk:'Medium to high',suits:'Income now, with some growth',worst:'Interest rates, credit losses and shipping rates',facts:[['Holdings','22'],['Yield','7.6%'],['Largest','8%']],groups:GROUPS,holdings:HOLDINGS,avg:true,note:h=>h.y?h.y.toFixed(1)+'% yield':'No yield'},
 {id:'high-potential',name:'HCR High Potential',flag:'New',aim:'Thirteen companies that could be worth several times more, or very little. None is more than 9%.',risk:'Very high',suits:'Growth, with money that can be lost',worst:'Failed trials, delays and running out of cash',facts:[['Holdings','13'],['Yield','Near zero'],['Largest','9%']],groups:HP_GROUPS,holdings:HP_HOLDINGS,note:h=>'$'+h.p.toFixed(2)}
];
