// t ticker, n name, w weight %, y dividend yield %, c contribution to the 2026 back-test in points, s rationale, r type, g index into GROUPS
const GROUPS=[{"n": "Telecoms", "w": 6}, {"n": "Consumer staples", "w": 12}, {"n": "Property", "w": 10}, {"n": "Shipping", "w": 12}, {"n": "Equity income funds", "w": 14}, {"n": "Healthcare", "w": 9}, {"n": "Lenders and credit", "w": 16}, {"n": "Speculative", "w": 2}, {"n": "Infrastructure", "w": 19}];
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
{"t": "ENB", "n": "Enbridge", "w": 4, "y": 5.52, "c": 0.35, "s": "Oil and gas pipelines and gas utilities across North America, mostly on long contracts or regulated prices. It has raised its dividend for 32 years in a row. Debt is high, and dividends are paid in Canadian dollars.", "r": "Pipelines and utilities", "g": 8},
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

// HCR Defensive. Prices are closing prices on 28 December 2026. u is the currency if it isn't dollars, c is null if there is no fair figure
const DEFENSIVE_GROUPS=[{"n": "Everyday products", "w": 30}, {"n": "Essential services", "w": 30}, {"n": "Healthcare", "w": 20}, {"n": "Insurance and aerospace", "w": 20}];
const DEFENSIVE_HOLDINGS=[
{"t": "PG", "n": "Procter & Gamble", "w": 10, "p": 175.35, "c": 25.9, "s": "Sells everyday brands such as Pampers and Ariel. Shoppers can switch to cheaper own-label products when money is tight.", "r": "Household goods", "g": 0},
{"t": "CL", "n": "Colgate-Palmolive", "w": 10, "p": 95.72, "c": 24.0, "s": "Toothpaste, soap and Hill's pet food. Most sales are outside the US, so a strong dollar hurts.", "r": "Toothpaste and pet food", "g": 0},
{"t": "WMT", "n": "Walmart", "w": 10, "p": 124.33, "c": 12.5, "s": "Often wins customers when people cut back. The shares are expensive at more than 45 times earnings, which leaves room to fall.", "r": "Supermarkets", "g": 0},
{"t": "WM", "n": "WM", "w": 10, "p": 242.98, "c": 12.4, "s": "Collects rubbish and owns landfill sites that are very hard to copy. Growth is steady, not fast.", "r": "Waste collection", "g": 1},
{"t": "AWK", "n": "American Water Works", "w": 10, "p": 153.73, "c": 21.0, "s": "Supplies water to homes at prices set by regulators. It is merging with Essential Utilities, expected to complete in early 2027.", "r": "Water supply", "g": 1},
{"t": "SO", "n": "Southern Company", "w": 10, "p": 94.43, "c": 11.9, "s": "Provides power and gas across the southern US. Large debts make it sensitive to interest rates.", "r": "Electricity and gas", "g": 1},
{"t": "JNJ", "n": "Johnson & Johnson", "w": 10, "p": 259.13, "c": 27.9, "s": "Medicines and medical devices sold worldwide. Patents expire and lawsuits can drag on for years.", "r": "Medicines and devices", "g": 2},
{"t": "BDX", "n": "Becton Dickinson", "w": 10, "p": 213.05, "c": 43.1, "s": "Makes the needles, syringes and supplies hospitals use every day. Tight hospital budgets hold prices down.", "r": "Medical supplies", "g": 2},
{"t": "BRK.B", "n": "Berkshire Hathaway", "w": 10, "p": 589.19, "c": 17.2, "s": "Insurance, railways, energy and a very large cash pile. It pays no dividend, and Warren Buffett no longer runs it.", "r": "Insurance and businesses", "g": 3},
{"t": "RTX", "n": "RTX", "w": 10, "p": 210.25, "c": 16.3, "s": "Engines, aircraft parts and missiles. Repairs bring in money for decades, but it depends on air travel and government budgets.", "r": "Aerospace and defence", "g": 3}
];

// HCR Healthcare. Prices are closing prices on 28 December 2026. u is the currency if it isn't dollars, c is null if there is no fair figure
const HEALTHCARE_GROUPS=[{"n": "Surgery and implants", "w": 28}, {"n": "Heart and blood vessels", "w": 27}, {"n": "Medicines", "w": 26}, {"n": "Tests and supplies", "w": 19}];
const HEALTHCARE_HOLDINGS=[
{"t": "SYK", "n": "Stryker", "w": 9, "p": 299.24, "c": -14.1, "s": "Makes replacement joints and the robots that help fit them. Growth depends on hospitals doing more operations.", "r": "Joints and robots", "g": 0},
{"t": "GMED", "n": "Globus Medical", "w": 9, "p": 80.54, "c": -7.8, "s": "Implants and robots for spine surgery. A smaller company facing much larger rivals.", "r": "Spine surgery", "g": 0},
{"t": "INSP", "n": "Inspire Medical", "w": 10, "p": 53.14, "c": -42.4, "s": "An implant for people who stop breathing in their sleep. US billing problems cut sales in 2026, and weight-loss drugs could shrink its market.", "r": "Sleep apnoea", "g": 0},
{"t": "BSX", "n": "Boston Scientific", "w": 9, "p": 47.04, "c": -50.7, "s": "Its two main heart products stopped growing and it cut its 2026 forecast three times. Management expects 2027 to be the low point.", "r": "Heart devices", "g": 1},
{"t": "EW", "n": "Edwards Lifesciences", "w": 9, "p": 105.39, "c": 23.6, "s": "Leads in heart valves fitted without open surgery. It depends heavily on that one type of treatment.", "r": "Heart valves", "g": 1},
{"t": "LMAT", "n": "LeMaitre Vascular", "w": 9, "p": 75.45, "c": -5.9, "s": "Small tools and grafts for artery surgeons, a niche too small to attract the giants. Any one product problem would matter.", "r": "Artery surgery", "g": 1},
{"t": "MRK", "n": "Merck", "w": 9, "p": 138.22, "c": 34.9, "s": "Its cancer drug Keytruda is one of the best-selling medicines in the world. The main US patents end around 2028, so it needs replacements.", "r": "Medicines", "g": 2},
{"t": "VRTX", "n": "Vertex", "w": 9, "p": 522.51, "c": 15.3, "s": "Dominates cystic fibrosis treatment and is moving into pain and kidney disease. Most sales still come from one illness.", "r": "Rare diseases", "g": 2},
{"t": "JNJ", "n": "Johnson & Johnson", "w": 8, "p": 259.13, "c": 27.9, "s": "The steadiest company here, with medicines and devices sold worldwide. Patents expire and lawsuits can be costly.", "r": "Medicines and devices", "g": 2},
{"t": "STVN", "n": "Stevanato", "w": 10, "p": 15.45, "c": -22.9, "s": "Italian maker of the glass that holds injected medicines. A cut in orders for weight-loss drugs means slow growth in 2027.", "r": "Vials and syringes", "g": 3},
{"t": "ABT", "n": "Abbott", "w": 9, "p": 107.52, "c": -12.1, "s": "Blood tests, glucose monitors and nutrition. Broad and steady, though it competes hard on price.", "r": "Tests and glucose monitors", "g": 3}
];

// HCR Future of Flight. Prices are closing prices on 28 December 2026. u is the currency if it isn't dollars, c is null if there is no fair figure
const FUTURE_OF_FLIGHT_GROUPS=[{"n": "Engines and parts", "w": 39}, {"n": "Air taxis", "w": 31}, {"n": "Defence and drones", "w": 30}];
const FUTURE_OF_FLIGHT_HOLDINGS=[
{"t": "GE", "n": "GE Aerospace", "w": 13, "p": 359.23, "c": 17.3, "s": "Makes engines and earns most of its money servicing them for decades. A fall in air travel would slow that work.", "r": "Jet engines", "g": 0},
{"t": "HEI", "n": "HEICO", "w": 13, "p": 347.12, "c": 7.4, "s": "Sells approved spare parts for less than the original makers. The shares are expensive, so results have to stay strong.", "r": "Replacement parts", "g": 0},
{"t": "HWM", "n": "Howmet", "w": 13, "p": 249.42, "c": 21.9, "s": "Casts the metal blades that sit inside jet engines. Depends on Airbus and Boeing building more aircraft.", "r": "Engine components", "g": 0},
{"t": "EVEX", "n": "Eve Air Mobility", "w": 16, "p": 1.22, "c": -69.4, "s": "Backed by Embraer. Its prototype first completed the switch to flying on its wings in December 2026. Approval may not come until 2028.", "r": "Air taxis", "g": 1},
{"t": "JOBY", "n": "Joby Aviation", "w": 15, "p": 3.53, "c": -73.3, "s": "The best-funded air taxi developer, with about $2.2bn in cash. US test flights that count towards approval have slipped to 2027.", "r": "Air taxis", "g": 1},
{"t": "HO", "n": "Thales", "w": 17, "p": 286.2, "c": 26.8, "s": "French maker of radar, aircraft electronics and satellites. Orders rose 15% in the first nine months of 2026.", "r": "Defence electronics", "g": 2, "u": "€"},
{"t": "AVAV", "n": "AeroVironment", "w": 13, "p": 130.62, "c": -46.0, "s": "Makes small military drones. Orders are at a record, but it lost its exclusive hold on a Space Force contract and is using up cash.", "r": "Military drones", "g": 2}
];

// HCR Gold and Metals. Prices are closing prices on 28 December 2026. u is the currency if it isn't dollars, c is null if there is no fair figure
const GOLD_AND_METALS_GROUPS=[{"n": "Gold", "w": 32}, {"n": "Copper", "w": 17}, {"n": "Lithium", "w": 17}, {"n": "Rare earths", "w": 17}, {"n": "Silver", "w": 17}];
const GOLD_AND_METALS_HOLDINGS=[
{"t": "AEM", "n": "Agnico Eagle Mines", "w": 16, "p": 169.89, "c": 1.1, "s": "Mines gold mainly in Canada, one of the safer places to do it. Profits still rise and fall with the gold price.", "r": "Gold mining", "g": 0},
{"t": "FNV", "n": "Franco-Nevada", "w": 16, "p": 254.3, "c": 23.6, "s": "Takes a share of what other companies mine, so it avoids most running costs. It still depends on those mines staying open.", "r": "Gold royalties", "g": 0},
{"t": "FCX", "n": "Freeport-McMoRan", "w": 17, "p": 51.47, "c": 2.3, "s": "One of the largest copper miners. Much of its output comes from a single site in Indonesia.", "r": "Copper mining", "g": 1},
{"t": "ALB", "n": "Albemarle", "w": 17, "p": 82.61, "c": -40.8, "s": "A leading producer of lithium for batteries. Its price has swung wildly, and the shares have followed.", "r": "Lithium", "g": 2},
{"t": "MP", "n": "MP Materials", "w": 17, "p": 42.09, "c": -16.7, "s": "Runs the main US rare earth mine, with backing from the US government. China still controls most of the market.", "r": "Rare earths", "g": 3},
{"t": "HL", "n": "Hecla Mining", "w": 17, "p": 11.59, "c": -39.6, "s": "A leading US silver miner. It fell further than silver in 2026 and is more than 60% below its January high.", "r": "Silver mining", "g": 4}
];

// HCR Farming. Prices are closing prices on 28 December 2026. u is the currency if it isn't dollars, c is null if there is no fair figure
const FARMING_GROUPS=[{"n": "Crops and fruit", "w": 35}, {"n": "Eggs and fish", "w": 35}, {"n": "Farming fund", "w": 16}, {"n": "Machines and crop protection", "w": 14}];
const FARMING_HOLDINGS=[
{"t": "DMC", "n": "Del Monte", "w": 18, "p": 26.37, "c": -23.2, "s": "Bananas, pineapples and packaged food. Formerly Fresh Del Monte, with the ticker FDP. Profit margins are thin and storms can ruin a crop.", "r": "Fresh fruit", "g": 0},
{"t": "AGRO", "n": "Adecoagro", "w": 17, "p": 8.57, "c": 10.5, "s": "Sugar, rice, dairy and fertiliser in Argentina and Brazil. It borrowed heavily to buy a fertiliser maker, and Tether owns most of the company.", "r": "South American farming", "g": 0},
{"t": "CALM", "n": "Cal-Maine Foods", "w": 18, "p": 63.09, "c": -19.7, "s": "The largest US egg producer. Profits jump when eggs are scarce and shrink when supply recovers, as it did in 2026.", "r": "Eggs", "g": 1},
{"t": "AUSS", "n": "Austevoll Seafood", "w": 17, "p": 89.9, "c": -0.9, "s": "Norwegian salmon farming and fishing. Sea lice, fishing limits and disruption in Peru all affect results.", "r": "Salmon and fishing", "g": 1, "u": "kr "},
{"t": "MOO", "n": "VanEck Agribusiness ETF", "w": 16, "p": 78.58, "c": 9.6, "s": "A fund of about 50 farming companies. Deere is its largest holding, so the two overlap.", "r": "Farming fund", "g": 2},
{"t": "DE", "n": "Deere", "w": 7, "p": 639.28, "c": 38.4, "s": "The best-known name in farm machinery. Sales fall when farmers earn less and delay buying.", "r": "Tractors", "g": 3},
{"t": "CTVA", "n": "Corteva", "w": 7, "p": 7.75, "c": null, "s": "Makes products that protect crops from weeds and insects. It split off its seed business, now called Vylor, in October 2026.", "r": "Crop protection", "g": 3}
];

// HCR Energy. Prices are closing prices on 28 December 2026. u is the currency if it isn't dollars, c is null if there is no fair figure
const ENERGY_GROUPS=[{"n": "Utilities and renewables", "w": 33}, {"n": "Nuclear and gas power", "w": 25}, {"n": "Fuel cells and solar panels", "w": 23}, {"n": "Uranium", "w": 10}, {"n": "Energy saving", "w": 9}];
const ENERGY_HOLDINGS=[
{"t": "ORA", "n": "Ormat", "w": 12, "p": 86.04, "c": -21.8, "s": "Makes power from underground heat, which runs day and night. New sites are slow and costly to develop.", "r": "Geothermal power", "g": 0},
{"t": "NEE", "n": "NextEra Energy", "w": 11, "p": 84.14, "c": 7.9, "s": "Runs Florida's main electricity supplier and a large wind and solar business. It has agreed to buy Dominion Energy for about $67bn.", "r": "Utility and renewables", "g": 0},
{"t": "BEP", "n": "Brookfield Renewable", "w": 10, "p": 34.67, "c": 34.7, "s": "Owns hydro, wind and solar sites around the world. It relies on borrowing, so higher interest rates hurt.", "r": "Hydro, wind and solar", "g": 0},
{"t": "TLN", "n": "Talen Energy", "w": 13, "p": 444.7, "c": 18.6, "s": "Has a 17-year deal to supply Amazon with nuclear power. Politicians want to limit what US customers pay for electricity.", "r": "Nuclear and gas", "g": 1},
{"t": "VST", "n": "Vistra", "w": 12, "p": 147.99, "c": -7.7, "s": "Owns nuclear and gas power stations, and signed a 20-year deal to supply Amazon. Lower Texas power prices would hurt.", "r": "Nuclear and gas", "g": 1},
{"t": "BE", "n": "Bloom Energy", "w": 12, "p": 214.14, "c": 146.5, "s": "Fuel cells that power data centres on site. The shares have more than doubled in 2026, and much depends on Oracle building as planned.", "r": "Fuel cells", "g": 2},
{"t": "FSLR", "n": "First Solar", "w": 11, "p": 149.97, "c": -42.6, "s": "The largest US solar panel maker. New orders slowed and it cut its 2026 forecast. Much of its profit comes from US tax credits.", "r": "Solar panels", "g": 2},
{"t": "CCJ", "n": "Cameco", "w": 10, "p": 67.08, "c": -26.5, "s": "Mines uranium in Canada and owns part of reactor builder Westinghouse. New reactors take many years.", "r": "Uranium", "g": 3},
{"t": "AMRC", "n": "Ameresco", "w": 9, "p": 23.09, "c": -21.2, "s": "Upgrades buildings so they use less energy, often for governments. It carries a lot of debt for its size.", "r": "Energy saving", "g": 4}
];

// HCR Water. Prices are closing prices on 28 December 2026. u is the currency if it isn't dollars, c is null if there is no fair figure
const WATER_GROUPS=[{"n": "Pumps and equipment", "w": 34}, {"n": "Supply and desalination", "w": 33}, {"n": "Testing and filtration", "w": 33}];
const WATER_HOLDINGS=[
{"t": "XYL", "n": "Xylem", "w": 17, "p": 98.36, "c": -26.6, "s": "Pumps, meters and treatment systems for cities. It relies on councils and utilities approving budgets.", "r": "Pumps and meters", "g": 0},
{"t": "FELE", "n": "Franklin Electric", "w": 17, "p": 101.94, "c": 7.9, "s": "Pumps for wells, farms and homes. Dry weather helps sales and weak house building hurts them.", "r": "Pumps", "g": 0},
{"t": "AWK", "n": "American Water Works", "w": 17, "p": 153.73, "c": 21.0, "s": "The largest listed US water supplier, with prices set by regulators. It is merging with Essential Utilities.", "r": "Water supply", "g": 1},
{"t": "CWCO", "n": "Consolidated Water", "w": 16, "p": 25.13, "c": -27.5, "s": "Turns seawater into drinking water in the Caribbean. Its large Hawaii project has been delayed to 2027.", "r": "Desalination", "g": 1},
{"t": "VLTO", "n": "Veralto", "w": 17, "p": 117.88, "c": 18.7, "s": "Tests and treats water, and prints the codes on food packaging. Customers keep buying supplies after the first sale.", "r": "Water testing", "g": 2},
{"t": "DD", "n": "DuPont", "w": 16, "p": 153.48, "c": 29.3, "s": "Makes filters that clean water, along with healthcare and industrial materials. Water is only part of the business.", "r": "Filters", "g": 2}
];

// HCR Iberia. Prices are closing prices on 28 December 2026. u is the currency if it isn't dollars, c is null if there is no fair figure
const IBERIA_GROUPS=[{"n": "Travel", "w": 28}, {"n": "Leisure and shopping", "w": 28}, {"n": "Defence and trains", "w": 21}, {"n": "Property and insurance", "w": 14}, {"n": "Security", "w": 9}];
const IBERIA_HOLDINGS=[
{"t": "AENA", "n": "Aena", "w": 12, "p": 28.36, "c": 23.3, "s": "Runs almost every commercial airport in Spain. The state owns about half, and regulators limit its fees.", "r": "Airports", "g": 0, "u": "€"},
{"t": "IAG", "n": "IAG", "w": 9, "p": 5.5, "c": 17.6, "s": "Owns Iberia, British Airways and Vueling. Fuel prices and recessions hit airlines quickly.", "r": "Airlines", "g": 0, "u": "€"},
{"t": "MEL", "n": "Meliá Hotels", "w": 7, "p": 11.63, "c": 48.6, "s": "Spanish hotel group with resorts in the Mediterranean and Caribbean. Bookings drop quickly when people stop travelling.", "r": "Hotels", "g": 0, "u": "€"},
{"t": "CIRSA", "n": "Cirsa", "w": 12, "p": 21.15, "c": 47.9, "s": "Slot machines, casinos and online betting. It is being absorbed by Italy's Lottomatica, expected by mid-2027.", "r": "Casinos and betting", "g": 1, "u": "€"},
{"t": "FDR", "n": "Fluidra", "w": 8, "p": 18.9, "c": -16.1, "s": "Equipment for swimming pools worldwide. It depends on people building and repairing pools, especially in the US.", "r": "Swimming pools", "g": 1, "u": "€"},
{"t": "ADZ", "n": "Adolfo Domínguez", "w": 8, "p": 6.15, "c": 21.8, "s": "A small Galician fashion brand. Few shares trade each day, so the price can jump and selling can be slow.", "r": "Fashion", "g": 1, "u": "€"},
{"t": "IDR", "n": "Indra", "w": 13, "p": 71.6, "c": 48.2, "s": "Spain's main defence technology company, with the state as its largest shareholder. Government decisions can move it either way.", "r": "Defence technology", "g": 2, "u": "€"},
{"t": "CAF", "n": "CAF", "w": 8, "p": 73.3, "c": 26.9, "s": "Builds trains, trams and Solaris buses. Contracts run for years, so rising costs can eat the profit.", "r": "Trains and buses", "g": 2, "u": "€"},
{"t": "MVC", "n": "Metrovacesa", "w": 7, "p": 10.44, "c": 33.2, "s": "Builds homes on land it already owns. It profits from Spain's housing shortage, and suffers if prices or lending turn.", "r": "House building", "g": 3, "u": "€"},
{"t": "MAP", "n": "Mapfre", "w": 7, "p": 4.118, "c": -0.2, "s": "Spain's best-known insurer, also large in Latin America. Storms and weak currencies there affect results.", "r": "Insurance", "g": 3, "u": "€"},
{"t": "PSG", "n": "Prosegur", "w": 9, "p": 3.015, "c": 21.1, "s": "Guards, alarms and cash transport. People use less cash, and Latin American currencies often weaken.", "r": "Security and cash transport", "g": 4, "u": "€"}
];

const price=h=>(h.u||'$')+h.p.toFixed(2);

// ---------- model portfolios: add a new one here, then give it a page in index.html ----------
// id is the page, note(h) is the line shown for a holding, avg shows the average yield of a group
const MODELS=[
 {id:'core-income',name:'HCR Core Income',real:true,flag:'Real portfolio',aim:'A high income from dividends, lending and infrastructure, spread across 22 holdings.',risk:'Medium to high',suits:'Income now, with some growth',worst:'Interest rates, credit losses and shipping rates',facts:[['Holdings','22'],['Yield','7.8%'],['Largest','8%']],groups:GROUPS,holdings:HOLDINGS,avg:true,note:h=>h.y?h.y.toFixed(1)+'% yield':'No yield'},
 {id:'high-potential',name:'HCR High Potential',flag:'Model portfolio',aim:'Thirteen companies that could be worth several times more, or very little. None is more than 9%.',risk:'Very high',suits:'Growth, with money that can be lost',worst:'Failed trials, delays and running out of cash',facts:[['Holdings','13'],['Yield','Near zero'],['Largest','9%']],groups:HP_GROUPS,holdings:HP_HOLDINGS,note:price},
 {id:"defensive",name:"HCR Defensive",flag:'Model portfolio',aim:"Ten companies selling things people need in good years and bad. Held in equal amounts.",risk:"Lower",suits:"Falling less when markets fall",worst:"Rising interest rates, or paying too much for safety",facts:[['Holdings','10'],['Groups','4'],['Largest','10%']],groups:DEFENSIVE_GROUPS,holdings:DEFENSIVE_HOLDINGS,note:price},
 {id:"healthcare",name:"HCR Healthcare",flag:'Model portfolio',aim:"Eleven medicine and medical device companies, from giants to small specialists.",risk:"Medium to high",suits:"Long-term demand for treatment",worst:"Payment cuts, failed trials and new rivals",facts:[['Holdings','11'],['Groups','4'],['Largest','10%']],groups:HEALTHCARE_GROUPS,holdings:HEALTHCARE_HOLDINGS,note:price},
 {id:"future-of-flight",name:"HCR Future of Flight",flag:'Model portfolio',aim:"Proven engine and parts makers alongside air taxis and drones that are still being developed.",risk:"Very high",suits:"How people and drones will fly next",worst:"Certification delays and companies running short of cash",facts:[['Holdings','7'],['Groups','3'],['Largest','17%']],groups:FUTURE_OF_FLIGHT_GROUPS,holdings:FUTURE_OF_FLIGHT_HOLDINGS,note:price},
 {id:"gold-and-metals",name:"HCR Gold and Metals",flag:'Model portfolio',aim:"Gold for protection, plus the silver, copper, lithium and rare earths used in modern industry.",risk:"High",suits:"Protection from inflation, and metals the world needs",worst:"Falling metal prices",facts:[['Holdings','6'],['Groups','5'],['Largest','17%']],groups:GOLD_AND_METALS_GROUPS,holdings:GOLD_AND_METALS_HOLDINGS,note:price},
 {id:"farming",name:"HCR Farming",flag:'Model portfolio',aim:"Seven holdings across fruit, eggs, fish, crops, machinery and one farming fund.",risk:"Medium to high",suits:"Food demand and rising food prices",worst:"Falling crop, egg and salmon prices, or bad weather",facts:[['Holdings','7'],['Groups','4'],['Largest','18%']],groups:FARMING_GROUPS,holdings:FARMING_HOLDINGS,note:price},
 {id:"energy",name:"HCR Energy",flag:'Model portfolio',aim:"Nine companies that make, fuel or save electricity as data centres push up demand.",risk:"High",suits:"Rising demand for electricity",worst:"Lower power prices, or less spending on data centres",facts:[['Holdings','9'],['Groups','5'],['Largest','13%']],groups:ENERGY_GROUPS,holdings:ENERGY_HOLDINGS,note:price},
 {id:"water",name:"HCR Water",flag:'Model portfolio',aim:"Six companies that supply, pump, test and clean water.",risk:"Medium",suits:"Clean water, a need that never goes away",worst:"Delayed projects and slow public spending",facts:[['Holdings','6'],['Groups','3'],['Largest','17%']],groups:WATER_GROUPS,holdings:WATER_HOLDINGS,note:price},
 {id:"iberia",name:"HCR Iberia",flag:'Model portfolio',aim:"Eleven companies listed in Spain, from airports and hotels to defence and trains.",risk:"Medium to high",suits:"Spanish companies few investors outside Spain follow",worst:"A weaker Spanish economy or fewer tourists",facts:[['Holdings','11'],['Groups','5'],['Largest','13%']],groups:IBERIA_GROUPS,holdings:IBERIA_HOLDINGS,note:price}
];
