export const site = {
  name: "Advait Sharma",
  educationLine: "B.A. Data Science & Economics, UC Berkeley",
  expected: "Expected May 2029",
  location: "Los Angeles, CA",
  schoolLocation: "UC Berkeley, Berkeley, CA",
  email: "advait.sharma.2008@gmail.com",
  github: "https://github.com/Advait-creates",
  linkedin: "https://www.linkedin.com/in/advait-sharma-41a609407",
  intro:
    "I study Data Science and Economics at UC Berkeley, intern at WYATT on AI agent evaluation and red teaming, and co-founded QuantumSites for Los Angeles small businesses.",
} as const;

export const navItems = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
] as const;

export const about = {
  paragraphs: [
    "I study Data Science and Economics at UC Berkeley, expected May 2029, with sophomore standing by credits. I split my time between Los Angeles and Berkeley.",
    "I intern at WYATT, a UC Berkeley SkyDeck AI security startup, working across agent evaluations, red teaming, and models. The work is about how tool-calling agents fail, how those failures become checks, and how smaller models compare with frontier systems.",
    "I co-founded QuantumSites to build fast custom websites for Los Angeles small businesses. I talk with owners, ship a site that fits the storefront, and keep it running.",
    "Before that I was an LA Metro Transportation Career Academy Program (TCAP) intern in summer 2025, and a research intern at UC Santa Cruz's AI Explainability and Accountability Lab from September 2024 to July 2025, writing CARLA autonomous-vehicle simulations in Python.",
  ],
  links: [
    { label: "WYATT", href: "https://wyattagents.xyz" },
    {
      label: "QuantumSites Showcase",
      href: "https://quantumsites-showcase.vercel.app",
    },
  ],
} as const;

export type ProjectCategory = "systems" | "fullstack" | "data";

export const projectFilters: { id: "all" | ProjectCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "systems", label: "Systems & CLI" },
  { id: "fullstack", label: "Full-Stack" },
  { id: "data", label: "Data & ML" },
];

export type ProjectLink = {
  label: string;
  href: string;
};

export type BenchmarkRow = {
  measurement: string;
  result: string;
};

export type Project = {
  id: string;
  name: string;
  tagline?: string;
  summary: string;
  categories: ProjectCategory[];
  stack: string[];
  dates: string;
  privateRepo?: boolean;
  links: ProjectLink[];
  highlights: string[];
  notes: string[];
  benchmarks?: {
    caption: string;
    caveat: string;
    rows: BenchmarkRow[];
  };
};

export const projects: Project[] = [
  {
    id: "quantumsites-showcase",
    name: "QuantumSites Showcase",
    tagline: "LA Local Business Websites",
    summary:
      "A multi-site Next.js showcase of 50 custom local business websites for Los Angeles storefronts, plus previous client work.",
    categories: ["fullstack"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    dates: "October 2024 – Present",
    links: [
      { label: "Live site", href: "https://quantumsites-showcase.vercel.app" },
      {
        label: "GitHub",
        href: "https://github.com/Advait-creates/quantumsites-showcase",
      },
    ],
    highlights: [
      "Fifty standalone sites for Los Angeles area storefronts that currently have no official website, each built from verified listing details.",
      "Previous QuantumSites client work, including Hand & Spoon Ice Cream, Racket Swingers, Quickly Boba, and Cardzilla Collectibles.",
      "Search by name or street, then filter by category or neighborhood, and open each business as its own site.",
    ],
    notes: [
      "The showcase is a Next.js App Router app. The home page lists previous client work and the 50 ready-to-go sites; each business also has a standalone page.",
      "Inquiry forms on the business sites are demonstrations and do not send messages.",
      "WessyTrades is left out of the showcase because it is an online community, not a local storefront.",
    ],
  },
  {
    id: "quantlab",
    name: "QuantLab",
    tagline: "Quantitative Strategy Backtester & Risk Analytics",
    summary:
      "Interactive quantitative strategy backtester and risk analytics dashboard with next-bar execution, walk-forward validation, and comparisons against SPY.",
    categories: ["data", "fullstack"],
    stack: ["TypeScript", "Next.js", "Tailwind CSS", "Vitest"],
    dates: "September 2026 – December 2026",
    links: [
      { label: "Live site", href: "https://quantlab-gilt.vercel.app" },
      { label: "GitHub", href: "https://github.com/Advait-creates/QuantLab" },
    ],
    highlights: [
      "Zero-lookahead quantitative backtesting engine in TypeScript with strict next-bar execution, configurable slippage and commission friction modeling, volatility targeting, and max-drawdown circuit breakers across historical ETF OHLCV data and custom CSV uploads.",
      "Multi-strategy evaluation (dual momentum, mean reversion, statistical arbitrage pairs trading, risk parity) with walk-forward IS/OOS splits, CAGR, Sharpe/Sortino, drawdown analytics vs. SPY.",
      "Interactive Next.js / Tailwind CSS dashboard with custom SVG visualizations and Vitest unit tests.",
    ],
    notes: [
      "A signal computed from bar t close fills at bar t+1 open. Buys fill at open plus slippage; sells fill at open minus slippage. Commission is charged on traded notional.",
      "Bundled daily OHLCV covers SPY, QQQ, IWM, TLT, GLD, XLK, XLF, and XLE from 2018-01-02 through 2026-12-24. The live site labels the snapshot as Yahoo Finance history.",
      "Walk-forward split defaults to 70% in-sample and 30% out-of-sample. Metrics are reported for the full period, in-sample, and out-of-sample against SPY buy-and-hold.",
      "Backtests run in the browser. No API keys and no database are required. CI runs lint, typecheck, Vitest, and the production build on Node.js 22.",
      "Historical simulation for quantitative research and education only; not financial advice.",
    ],
  },
  {
    id: "pickgrabr",
    name: "PickGrabr",
    tagline: "Cross-Market Odds & Prediction-Market Pricing Analytics",
    summary:
      "Cross-market odds and prediction-market pricing analytics across sportsbooks and prediction markets. The repository is private.",
    categories: ["data", "fullstack"],
    stack: [
      "Python",
      "pandas",
      "NumPy",
      "FastAPI",
      "React",
      "Next.js",
      "SQLite",
      "Redis",
      "WebSockets",
    ],
    dates: "April 2026 – August 2026",
    privateRepo: true,
    links: [],
    highlights: [
      "Python pipeline polling live sportsbook and prediction-market prices (DraftKings, Kalshi, Polymarket) every 30 min.",
      "pandas / NumPy pricing engine with entity resolution, de-vigged bookmaker prices, EV vs. cross-market consensus, z-score anomaly detection (>5% moves).",
      "React/Next.js frontend, FastAPI backend on Vercel with SQLite price-history storage, Redis caching, WebSocket updates.",
    ],
    notes: [
      "The repository is private, so this site names the project without linking to source.",
    ],
  },
  {
    id: "dungeon-master",
    name: "Dungeon Master",
    tagline: "Gamified Study Platform",
    summary:
      "Gamified study platform that grew to 400+ accounts, with flashcards, timed study, and RPG-style progression.",
    categories: ["fullstack"],
    stack: ["React", "Firebase", "OpenAI API"],
    dates: "July 2025 – September 2025",
    links: [
      { label: "Live site", href: "https://study-app-lilac.vercel.app" },
      {
        label: "GitHub",
        href: "https://github.com/Advait-creates/dungeon-master",
      },
    ],
    highlights: [
      "Study platform built with React and Firebase (Auth, Firestore, Hosting) that grew to 400+ accounts.",
      "Flashcards, Pomodoro timers, OpenAI API via Cloud Functions, RPG progression system (leveling, daily streaks, unlock thresholds, profile customization).",
      "TikTok growth, and recognition from U.S. Rep. Ted Lieu's office (2025).",
    ],
    notes: [
      "The public repository is a fork of Pizzasamrad/study-app. The original commit history is preserved. In November 2026 it was forked to Advait-creates so the work lives in one place.",
    ],
  },
  {
    id: "bear-swap",
    name: "bear-swap",
    summary:
      "A small web app for swapping discussion or lab sections inside one class. Students post the section they have and the sections they would take. The app looks for two-person trades and three-person rotations, then keeps a set of those trades that does not use the same listing twice. It runs on Next.js and TypeScript, with PostgreSQL on Neon, deployed on Vercel.",
    categories: ["fullstack"],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Neon",
      "Tailwind CSS",
      "Vitest",
      "Docker",
    ],
    dates: "December 2026",
    links: [
      { label: "Live site", href: "https://bear-swap.vercel.app" },
      { label: "GitHub", href: "https://github.com/Advait-creates/bear-swap" },
    ],
    highlights: [
      "Create a course room, or join one with a 6-character code.",
      "Find a disjoint set of 2-cycles and 3-cycles. The matcher prefers the set that swaps more people, and ties break the same way every time.",
      "A proposed swap stays pending until everyone in it confirms, or until someone declines.",
      "It does not talk to CalCentral or SIS, and it does not change anyone's enrollment.",
    ],
    notes: [
      "Append-only swap_events log of proposals, confirms, declines, and commits. Triggers reject updates and deletes.",
      "Signed session cookie (HMAC-SHA256). No accounts and no paid APIs.",
      "Confirm and decline lock the swap row with SELECT ... FOR UPDATE. The commit is an UPDATE that matches only a proposed row, so two confirms cannot commit the same cycle twice.",
      "The browser talks to Next.js route handlers, which read and write PostgreSQL. On Vercel the database is Neon.",
      "Demo seed loads two fictional CS 61B discussion rooms (CEDAR2, ASPEN4).",
      "CI uses Node.js 22 and runs lint, typecheck, tests, and the production build. A multi-stage Docker image is included for a long-lived Node host that can reach Postgres.",
    ],
  },
  {
    id: "flint-kv",
    name: "flint-kv",
    summary:
      "A small crash-safe key-value store in Go. The design follows Bitcask: an append-only log on disk, an in-memory hash index, and compaction when the log gets stale.",
    categories: ["systems"],
    stack: ["Go 1.22", "standard library"],
    dates: "December 2026",
    links: [
      { label: "GitHub", href: "https://github.com/Advait-creates/flint-kv" },
    ],
    highlights: [
      "Put appends one record and updates an in-memory hash map of file, offset, and size. Get reads that one record.",
      "Each record starts with a CRC32 (IEEE) over the rest of the bytes. A torn tail from a crash is truncated on open. A bad checksum fails the open.",
      "CLI commands: put, get, list, del, compact.",
      "flint serve speaks a line protocol on localhost (127.0.0.1:7379 by default) and refuses a non-loopback listen address.",
    ],
    notes: [
      "A delete is an appended tombstone.",
      "Compaction copies the newest live value of each key into a new data file, skips tombstones and overwritten values, syncs and renames, then removes the old log.",
      "A hint file lets the next open skip a full scan. A missing or bad hint falls back to a scan.",
      "Optional FsyncOnWrite: false batches writes until Close.",
      "Server commands: SET, GET, DEL, LIST, COMPACT, PING. No authentication and no TLS. It is a local development server.",
      "Non-goals: no replication, Raft, or SQL, and no encryption at rest.",
      "CI runs gofmt, go vet, go test ./..., and go test -race ./... on Go 1.22.",
    ],
    benchmarks: {
      caption:
        "One sample written 2026-12-18 (UTC), on linux/amd64, Intel Xeon, 4 threads, virtual machine, Go 1.22.2. Put and Get use 16-byte keys and 64-byte values.",
      caveat:
        "Another machine will not match these numbers, and fsync time depends on the disk.",
      rows: [
        { measurement: "Put, fsync off", result: "501,505 ops/s" },
        { measurement: "Put, fsync on", result: "11,783 ops/s" },
        { measurement: "Get", result: "1,391,014 ops/s" },
        { measurement: "Compact, 1,000 live keys", result: "4.01 ms" },
        { measurement: "Compact, 10,000 live keys", result: "34.5 ms" },
        { measurement: "Compact, 50,000 live keys", result: "181 ms" },
        { measurement: "Reopen, 1,000 live keys, hint", result: "0.197 ms" },
        { measurement: "Reopen, 1,000 live keys, full scan", result: "1.36 ms" },
        { measurement: "Reopen, 10,000 live keys, hint", result: "1.53 ms" },
        { measurement: "Reopen, 10,000 live keys, full scan", result: "12.8 ms" },
        { measurement: "Reopen, 50,000 live keys, hint", result: "11.0 ms" },
        { measurement: "Reopen, 50,000 live keys, full scan", result: "76.8 ms" },
      ],
    },
  },
  {
    id: "leave-by",
    name: "leave-by",
    summary:
      "A CLI that answers questions like \"What's the latest I can leave to get to campus by 3:10?\" using a public BART GTFS snapshot. It is meant to run fully offline in tests, with no API key.",
    categories: ["systems"],
    stack: ["Python 3.11+", "Typer", "pytest", "ruff"],
    dates: "December 2026",
    links: [
      { label: "GitHub", href: "https://github.com/Advait-creates/leave-by" },
    ],
    highlights: [
      "Arrive-by planning returns the latest on-time departure plus a backup. On the vendored fixture, DBRK to RICH arriving by 15:20 on 2026-12-21 leaves at 15:03, with a 15:12 backup that is 5 minutes late.",
      "Direct trips and one-transfer trips.",
      "Station lookup accepts an abbreviation such as DBRK or a partial name such as berkeley. An origin can be a coordinate; the CLI picks the nearest station with haversine distance and a walking speed of 1.4 m/s.",
      "Tests run offline against the fixture. leave-by serve binds to loopback only.",
    ],
    notes: [
      "A standard-library GTFS parser loads a directory or zip of stops, routes, trips, stop times, calendar, and optional calendar dates. Stop lookup prefers parent stations over platform stops.",
      "Timetable queries store times as seconds since service-day start, so a 25:10:00 arrival stays on that same service day.",
      "Calendar mode reads a local .ics file and prints a leave-by time for each remaining class.",
      "Feed lookup never downloads: --feed, then LEAVE_BY_FEED, then the fetched cache, then the vendored fixture. leave-by fetch replaces the cache only after the download is a zip with the expected GTFS files. If the download fails, the previous snapshot is left alone.",
      "Realtime GTFS-RT updates are not included. Official BART logos and the system map are not used.",
    ],
  },
];

export type Role = {
  title: string;
  org: string;
  dates: string;
  location: string;
  bullets: string[];
  links?: ProjectLink[];
};

export const roles: Role[] = [
  {
    title: "AI / ML Engineering Intern",
    org: "WYATT",
    dates: "December 2026 – Present",
    location: "San Francisco, CA / Remote",
    bullets: [
      "Engineered adversarial red-team agents in Python (AsyncIO, OpenAI/Anthropic APIs) for the Evals and Red Team, fuzzing tool-calling refund, payment, shopping, and trading agents against prompt-injection and social-engineering exploits and converting bypasses into automated pytest guardrail regression checks.",
      "Built structured LLM evaluation harnesses (JSON schema validation, deterministic replay) quantifying attack-success-rate and false-positive tradeoffs when WYATT intercepts financial tool calls before execution, publishing reproducible benchmarks to Prime Intellect's Environments Hub.",
      "Benchmarked small open-weight models (PyTorch, Hugging Face) against frontier LLMs on the Models team across scam-detection precision/recall, p95 latency, and token cost, building NER/regex PII redaction pipelines and synthetic training-data workflows.",
    ],
  },
  {
    title: "Co-Founder",
    org: "QuantumSites",
    dates: "October 2024 – October 2026",
    location: "Torrance, CA",
    bullets: [
      "Co-founded a web development studio delivering custom websites for 21 small businesses on Vercel: $2,000+ revenue, 18,000+ combined page views; responsive design systems, SEO metadata, DNS/SSL configuration, and performance optimization.",
      "Managed the full sales cycle: cold-called dozens of local owners and converted free pilot projects into recurring monthly paid contracts.",
      "Built contact forms backed by serverless functions to route client inquiries.",
    ],
    links: [
      {
        label: "Showcase",
        href: "https://quantumsites-showcase.vercel.app",
      },
    ],
  },
  {
    title: "TCAP Intern",
    org: "LA Metro Transportation Career Academy Program",
    dates: "June 2025 – August 2025",
    location: "Los Angeles, CA",
    bullets: [
      "Designed scaled architectural blueprints and 3D models in AutoCAD and SketchUp for a Mariachi Plaza redesign with housing and underground parking.",
      "Iterated the plaza layout through weekly design reviews; the final design took 1st place in its project sector.",
    ],
  },
  {
    title: "Research Intern",
    org: "UC Santa Cruz AI Explainability and Accountability Lab",
    dates: "September 2024 – July 2025",
    location: "Santa Cruz, CA",
    bullets: [
      "Scripted autonomous-vehicle simulation scenarios in CARLA and Python under Prof. Leilani Gilpin, varying traffic, road, and edge-case conditions to stress-test self-driving decisions.",
      "Built a pandas workflow that parses simulation logs and classifies decision failures through automated event tagging, scenario replay, and root-cause clustering.",
      "Led an independent study on AI's impact on high schoolers: collected 350+ survey responses, visualized results in Matplotlib, and modeled patterns with scikit-learn (logistic regression, random forest); published findings as a research paper.",
    ],
  },
];

export const education = {
  school: "University of California, Berkeley",
  degree: "B.A. in Data Science & Economics",
  expected: "Expected May 2029",
  location: "Berkeley, CA",
  coursework: [
    "Data Structures (CS 61B)",
    "Structure & Interpretation of Computer Programs (CS 61A)",
    "Foundations of Data Science (Data C8)",
    "Multivariable Calculus (Math 53)",
    "Calculus I & II (Math 51, 52)",
    "Intro to Economics (Econ 2)",
  ],
} as const;

export const skillGroups = [
  {
    label: "Languages",
    items: [
      "Python",
      "Rust",
      "Java",
      "C/C++",
      "SQL (SQLite, PostgreSQL)",
      "TypeScript",
      "JavaScript",
      "HTML/CSS",
    ],
  },
  {
    label: "Developer Tools",
    items: [
      "Git",
      "GitHub",
      "Vercel",
      "Jupyter Notebook",
      "pytest",
      "Docker",
      "CI/CD",
      "Postman",
      "Vitest",
    ],
  },
  {
    label: "Libraries / Models",
    items: [
      "pandas",
      "NumPy",
      "Matplotlib",
      "scikit-learn",
      "PyTorch",
      "Hugging Face",
      "OpenAI/Anthropic APIs",
    ],
  },
  {
    label: "Frameworks",
    items: [
      "React",
      "Next.js",
      "FastAPI",
      "Firebase",
      "Tailwind CSS",
      "Redis",
      "WebSockets",
    ],
  },
] as const;
