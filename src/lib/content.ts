export const site = {
  name: "Advait Sharma",
  educationLine: "B.A. Data Science & Economics, UC Berkeley",
  expected: "Expected May 2029",
  location: "Torrance / Berkeley, CA",
  email: "advait_sharma@berkeley.edu",
  github: "https://github.com/Advait-creates",
  linkedin: "https://www.linkedin.com/in/advait-sharma-41a609407",
  intro:
    "I study Data Science and Economics at UC Berkeley and build small systems, command-line tools, and full-stack applications.",
} as const;

export const navItems = [
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
] as const;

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
  summary: string;
  categories: ProjectCategory[];
  stack: string[];
  dates?: string;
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
    id: "quantlab",
    name: "QuantLab",
    summary:
      "An interactive quantitative strategy backtester. Signals computed on bar t close fill at bar t+1 open, with slippage and commissions. Walk-forward splits report in-sample and out-of-sample results. Four strategies run on real 2018–2026 daily ETF bars for SPY, QQQ, IWM, TLT, GLD, XLK, XLF, and XLE, or on a custom CSV: volatility-targeted trend following, mean reversion, pairs trading, and adaptive risk parity.",
    categories: ["data", "fullstack"],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vitest"],
    links: [
      { label: "Live site", href: "https://quantlab-gilt.vercel.app" },
      { label: "GitHub", href: "https://github.com/Advait-creates/QuantLab" },
    ],
    highlights: [
      "A signal computed from bar t close fills at bar t+1 open. Buys fill at open plus slippage; sells fill at open minus slippage. Commission is charged on traded notional.",
      "Four strategies: dual-SMA trend with engine-level volatility targeting, z-score mean reversion, pairs trading with a rolling OLS hedge ratio, and inverse-volatility risk parity across SPY, TLT, and GLD.",
      "Walk-forward split defaults to 70% in-sample and 30% out-of-sample. Metrics are reported for the full period, in-sample, and out-of-sample against SPY buy-and-hold.",
      "Upload a date,open,high,low,close,volume CSV, or export the trade log.",
    ],
    notes: [
      "Bundled daily OHLCV covers SPY, QQQ, IWM, TLT, GLD, XLK, XLF, and XLE from 2018-01-02 through 2026-12-24. The live site labels the snapshot as Yahoo Finance history.",
      "Volatility targeting scales gross exposure by target volatility divided by realized volatility, capped by max leverage and max position size. A drawdown circuit breaker flattens the book once peak-to-trough loss reaches the configured threshold.",
      "A 2D out-of-sample Sharpe heatmap shows whether a parameter choice sits in a stable region or a fragile peak.",
      "Backtests run in the browser. No API keys and no database are required. CI runs lint, typecheck, Vitest, and the production build on Node.js 22.",
      "Historical simulation for quantitative research and education only; not financial advice.",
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
  {
    id: "pickgrabr",
    name: "PickGrabr",
    summary:
      "Compares NBA moneyline odds from sportsbooks, Polymarket, and Kalshi and shows which bets look best by expected value. The repository is private.",
    categories: ["data", "fullstack"],
    stack: [
      "Python",
      "FastAPI",
      "pandas",
      "NumPy",
      "SQLite",
      "Next.js",
      "React",
      "TypeScript",
    ],
    dates: "April 2026 – Present",
    privateRepo: true,
    links: [],
    highlights: [
      "Co-built an end-to-end Python pipeline that ingests live odds via The Odds API (polling every 30 min) and normalizes odds formats (DraftKings, Kalshi, Polymarket) into implied probabilities.",
      "Built the core analytics in pandas/NumPy, matching equivalent markets across platforms to compare odds and payouts, remove vig, and compute expected value.",
      "Implemented a line-movement signal storing price history in SQLite and flagging moves greater than 5% within 30 minutes as unusual activity.",
      "Shipped a live dashboard with a React/Next.js frontend and a FastAPI backend. The resume notes the dashboard was deployed on Vercel; no public URL is listed.",
    ],
    notes: [
      "Verified odds-conversion math against hand-computed test cases.",
      "Sample mode uses saved data and needs no API key. Live sportsbook odds use ODDS_API_KEY from The Odds API. Polymarket and Kalshi do not need a key.",
      "README endpoints: GET /games, POST /refresh, GET /games/{id}/history, GET /games/{id}/movement (flagged if it moves more than 5% in 30 minutes).",
    ],
  },
  {
    id: "dungeon-master",
    name: "Dungeon Master",
    summary:
      "An RPG-style study platform that turns studying into a game: earn XP, level up, keep streaks alive, and unlock profile customizations while you learn. Grew to 400+ registered accounts.",
    categories: ["fullstack"],
    stack: [
      "React",
      "Firebase",
      "Tailwind CSS",
      "React Router",
      "Recharts",
    ],
    dates: "July 2025 – October 2025",
    links: [
      { label: "Live site", href: "https://study-app-lilac.vercel.app" },
      {
        label: "GitHub",
        href: "https://github.com/Advait-creates/dungeon-master",
      },
    ],
    highlights: [
      "Built a full study platform with React and Firebase (Auth, Firestore, Hosting), growing to 400+ registered accounts, combining flashcards, concept explanations generated via the OpenAI API through Cloud Functions, and Pomodoro timers for active recall and timed study.",
      "Designed the data model and gamification layer — RPG progression with leveling, daily streaks, and customizable profiles.",
      "Earned recognition from U.S. Rep. Ted Lieu's office (2025) for developing the platform.",
    ],
    notes: [
      "README features include flashcards with multiple study modes, spaced repetition, a Pomodoro timer, brain blurts, study logging and analytics, RPG progression, and unlockable avatars and themes.",
      "The public repository is a fork of Pizzasamrad/study-app. The original commit history (July–November 2025) is preserved. In November 2026 it was forked to Advait-creates so the work lives in one place.",
      "The resume describes Firebase Hosting and OpenAI concept explanations through Cloud Functions. The current README describes a Vercel deployment and does not mention the OpenAI API or Cloud Functions.",
    ],
  },
];

export type Role = {
  title: string;
  org: string;
  dates: string;
  location: string;
  bullets: string[];
};

export const roles: Role[] = [
  {
    title: "Co-Founder",
    org: "QuantumSites",
    dates: "October 2024 – Present",
    location: "Torrance, CA",
    bullets: [
      "Self-taught HTML, CSS, and JavaScript; delivered client websites end-to-end for 21 small businesses deployed on Vercel, generating 18,000+ combined page views per Google Analytics.",
      "Built site backends handling contact forms via serverless functions and ran the full sales cycle: cold-called dozens of owners, converted free pilots into monthly paid contracts that generated $2,000+ cumulative revenue.",
    ],
  },
  {
    title: "Paid Fellow",
    org: "Green Careers Pathways",
    dates: "November 2025 – July 2026",
    location: "Torrance, CA",
    bullets: [
      "Researched and authored a technical career profile on how data scientists support the shift from fossil-fuel to clean transit, translating data pipelines and statistical analysis into accessible language.",
      "Helped build the program website in WordPress — information architecture, page structure, navigation — and published the finished profiles/resources.",
    ],
  },
  {
    title: "Paid TCAP Intern",
    org: "LA Metro Transportation Career Academy Program",
    dates: "June 2025 – August 2025",
    location: "Los Angeles, CA",
    bullets: [
      "Collaborated on a redesign of Mariachi Plaza, producing scaled architectural blueprints and 3D models/renders in AutoCAD + SketchUp for housing and underground parking, balancing housing footprint, open plaza space, and parking access.",
      "Iterated spatial layouts through weekly technical review sessions until the plan converged; final design took 1st place in its project sector.",
    ],
  },
  {
    title: "Research Intern",
    org: "UC Santa Cruz AI Explainability and Accountability Lab",
    dates: "September 2024 – July 2025",
    location: "Santa Cruz, CA",
    bullets: [
      "Ran autonomous-vehicle simulation scenarios in CARLA scripted in Python under Prof. Leilani Gilpin, varying traffic, road, and edge-case conditions to stress-test self-driving decision-making.",
      "Analyzed simulation logs in pandas to log and categorize failure cases where the system's decision-making broke down vs. held up.",
      "Proposed, designed, and led a study on AI's impact on high schoolers' academic proficiency: collected 350+ responses via Google Forms, cleaned and validated the dataset, ran descriptive statistics and cross-group comparisons, visualized the results in Matplotlib, and modeled response patterns with scikit-learn before publishing the findings as a research paper.",
    ],
  },
  {
    title: "Regional Officer & Data Manager",
    org: "Athena EdTech",
    dates: "August 2024 – May 2025",
    location: "Torrance, CA",
    bullets: [
      "Managed student data in Google Sheets; led monthly sessions on ethical AI use and AI literacy in schools.",
      "Mentored 20+ students through small-group builds of personalized chatbots on Dialogflow, taking them from initial idea to functional educational apps.",
    ],
  },
];

export const education = {
  school: "University of California, Berkeley",
  degree: "B.A. in Data Science & Economics",
  expected: "Expected May 2029",
  location: "Berkeley, CA",
} as const;

export const skillGroups = [
  {
    label: "Languages",
    items: [
      "Python",
      "Java",
      "C++",
      "JavaScript",
      "TypeScript",
      "Go",
      "HTML",
      "CSS",
      "SQL",
    ],
  },
  {
    label: "Frameworks & Libraries",
    items: [
      "React",
      "Next.js",
      "FastAPI",
      "Firebase",
      "pandas",
      "NumPy",
      "Matplotlib",
      "scikit-learn",
      "SQLite",
      "REST APIs",
      "Tailwind CSS",
    ],
  },
  {
    label: "Tools",
    items: [
      "Git",
      "GitHub",
      "VS Code",
      "pytest",
      "Figma",
      "Vercel",
      "Jupyter Notebook",
      "Excel",
      "Google Sheets",
    ],
  },
] as const;
