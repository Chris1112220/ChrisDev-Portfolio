// PROJECTS: the only file you need to edit to add a project.
//
// To add one, copy a block below and fill it in:
//   title     - project name
//   category  - "automation" | "ai" | "web"   (used for the filter buttons)
//   context   - "Personal" or a short setting, e.g. "A large university"
//   summary   - one or two sentences: what it does and who it helps
//   impact    - optional, the result in numbers (e.g. "about $50K a year saved")
//   stack     - list of tools
//   repo      - GitHub link, or "" if the code is private
//   live      - live demo link, or ""
//   featured  - true to also show it on the home page
//   visual    - optional image or pipeline diagram shown on the card
//   compact   - true to list the project in the "More production bots" section instead of a card (needs oneLine)
//   caseStudy - optional route to a case study page
//   showcase  - true to use the richer Showcase section on the home page instead of the featured grid
//
// Projects show in the order they appear here.

const projects = [
  {
    title: "Unidentified Cash Agent",
    caseStudy: "/projects/unidentified-cash-agent",
    visual: {
      type: "image",
      src: "/images/unidentified-cash-flow.png",
      width: 1600,
      height: 720,
      alt: "Flow diagram: a transaction, SharePoint folders, a Copilot agent with RAG over SharePoint knowledge, an outreach and coding check, a human approval gate, then UiPath posts the journal entry.",
    },
    category: "automation",
    context: "A large university",
    summary:
      "A Microsoft 365 Copilot agent in production, with RAG over SharePoint knowledge sources, driven by UiPath. It suggests who to contact about an unidentified cash item and reads the coding from support files. Emails are drafts only, and a person approves every AI-filled row before anything posts.",
    impact: "$1.5M to $1M in unidentified cash within six months",
    stack: ["UiPath", "Microsoft 365 Copilot agent", "RAG", "SharePoint", "Human-in-the-loop approval", "Outlook", "Excel"],
    repo: "",
    live: "",
    featured: true,
    showcase: true,
  },
  {
    title: "Email Triage Agent",
    visual: {
      type: "pipeline",
      steps: ["Gmail", "Classify with Gemini", "Pick label", "Draft reply", "Human approval"],
      alt: "Diagram of the Email Triage flow: Gmail, classify with Gemini, pick a label, draft a reply, then human approval.",
    },
    category: "ai",
    context: "Personal",
    summary:
      "A LangGraph and Gemini agent that reads Gmail, classifies each email into 10 business-inbox categories, can add triage labels, and drafts a reply when one is needed. It never sends email. Classify is traced in LangSmith. A model fallback chain tries three Gemini models, then keyword rules. I directed the AI agents and reviewed their output; AI agents wrote much of the code.",
    impact: "14/15 (93%) on a 15-email eval set; 19 pytest tests in GitHub Actions on every push",
    stack: ["Python", "LangGraph", "Google Gemini", "Structured JSON output", "Gmail API", "LangSmith", "FastAPI", "Docker", "pytest", "GitHub Actions"],
    repo: "https://github.com/Chris1112220/email-triage-agent",
    live: "",
    featured: true,
    showcase: true,
  },
  {
    title: "Invoice Posting Bot (REFramework)",
    category: "automation",
    context: "Personal",
    visual: {
      type: "pipeline",
      steps: ["Invoice register", "Dispatcher", "Orchestrator queue", "Performer", "3-way match", "Journal entry"],
      alt: "Diagram of the Invoice Posting flow: invoice register, Dispatcher, Orchestrator queue, Performer, 3-way match, then journal entry.",
    },
    summary:
      "A UiPath REFramework showcase modeled on real invoice posting work, built with made-up data. A Dispatcher loads an invoice register into an Orchestrator queue, and a Performer works the queue. It checks each invoice against the vendor master and open purchase orders (a 3-way match), builds a balanced journal entry, and posts it to a simulated ERP. Every vendor, PO and amount is fictional.",
    impact: "9 Studio test cases, including one data-driven test with 13 cases",
    stack: ["UiPath", "REFramework", "Orchestrator queues"],
    repo: "https://github.com/Chris1112220/uipath-reframework-invoice-posting",
    live: "",
    featured: true,
  },
  {
    title: "Chok Dee Muay Thai",
    visual: {
      type: "image",
      src: "/images/chok-dee-muay-thai.png",
      width: 1280,
      height: 720,
      alt: "Chok Dee Muay Thai session builder with Training, Fights and History categories, a time budget in minutes, and a Build session button.",
    },
    category: "web",
    context: "Personal",
    summary:
      "A TypeScript Next.js site that builds a timed Muay Thai watch session from a shared YouTube video pool, so page views do not spend API quota. I wrote the spec and tickets, built the session picker test-first, and reviewed the diffs; AI agents wrote much of the application code.",
    impact: "66 Vitest tests in GitHub Actions on every push and pull request",
    stack: ["TypeScript", "Next.js", "React", "Upstash Redis", "Vercel", "YouTube Data API", "Vitest"],
    repo: "https://github.com/Chris1112220/muay-thai-sessions",
    live: "https://luckymuaythai.vercel.app",
    featured: true,
    showcase: true,
  },
  {
    title: "The Little Limits app",
    caseStudy: "/projects/little-limits",
    visual: {
      type: "image",
      src: "/images/little-limits-card.webp",
      width: 1280,
      height: 720,
      alt: "Three iPhone screens from the Little Limits app: My Gear with limit status and a recall banner, Home with the babies and to-do list, and For This Age with safety ideas from official sources.",
    },
    category: "web",
    context: "Personal",
    summary:
      "An iPhone app, built with my partner, that tracks the weight, height and age limits of baby gear and tells parents when their baby is getting close to a limit. It also flags recalls on the gear they own and shares age-based tips. In development, testing on iPhone.",
    impact: "",
    stack: ["React Native", "Expo", "TypeScript", "Supabase", "Row-level security", "Barcode scanning"],
    repo: "",
    live: "",
    featured: false,
  },
  {
    title: "AI Invoice Extraction",
    visual: {
      type: "pipeline",
      steps: ["Drive inbox", "Gemini reads PDF", "Code validates", "Sheet log", "Rename and file", "Email if flagged"],
      alt: "Diagram of the invoice flow: Drive inbox, Gemini reads the PDF, code validates the math, a Google Sheet log, rename and file, and an email only if flagged.",
    },
    category: "ai",
    context: "Personal",
    summary:
      "Accounts-payable intake for small firms: drop a PDF invoice in Google Drive and an AI reads it, code checks the math, a Google Sheet logs it, the file is renamed, and anything off is flagged for a person.",
    impact: "5/5 test invoices handled correctly, including totals that don't add up",
    stack: ["n8n", "Google Gemini", "Google Drive", "Google Sheets", "Gmail"],
    repo: "https://github.com/Chris1112220/invoice-extraction-n8n",
    live: "",
    featured: true,
  },
  {
    title: "ACH PDF Splitter Bot",
    caseStudy: "/projects/ach-pdf-splitter",
    visual: {
      type: "image",
      src: "/images/ach-split-mock.svg",
      width: 960,
      height: 420,
      alt: "Mock diagram: a combined daily ACH file with Vendor A, Vendor B and Vendor C becomes three single-transaction PDFs. Fictional data.",
    },
    category: "automation",
    context: "A large university",
    summary:
      "Splits combined ACH payment PDFs into individual documents, then names and files them. This bot was built in UiPath and put into production through Orchestrator.",
    impact: "about $50K a year saved",
    stack: ["UiPath", "Orchestrator", "PDF"],
    repo: "https://github.com/Chris1112220/uipath-ach-pdf-splitter",
    live: "",
    featured: true,
    showcase: true,
  },
  {
    title: "Journal Entry Upload Bot",
    compact: true,
    oneLine: "Uploads journal entries for finance staff so they stop keying them by hand.",
    category: "automation",
    context: "A large university",
    summary:
      "Automates journal entry uploads for finance staff across the university, so they stop keying entries by hand.",
    impact: "",
    stack: ["UiPath", "RPA"],
    repo: "",
    live: "",
    featured: true,
  },
  {
    title: "Payroll Check Reconciliation Bot",
    compact: true,
    oneLine: "Reconciles payroll checks so the team can close payroll without matching items by hand.",
    category: "automation",
    context: "A large university",
    summary:
      "Reconciles payroll checks so the team can close payroll without matching each item by hand.",
    impact: "",
    stack: ["UiPath", "RPA", "Excel"],
    repo: "",
    live: "",
    featured: true,
  },
  {
    title: "Gift Processing Bot",
    compact: true,
    oneLine: "Processes and validates gift batches before they are posted.",
    category: "automation",
    context: "A large university",
    summary:
      "Processes gift batches and validates them before they are posted.",
    impact: "",
    stack: ["UiPath", "RPA"],
    repo: "",
    live: "",
    featured: false,
  },
  {
    title: "Bank Statement Download Bot",
    compact: true,
    oneLine: "Downloads bank statements on a schedule and files them for the team.",
    category: "automation",
    context: "A large university",
    summary:
      "Downloads bank statements on a schedule and files them for the team.",
    impact: "",
    stack: ["UiPath", "RPA"],
    repo: "",
    live: "",
    featured: true,
  },
  {
    title: "Email Outreach Bot",
    compact: true,
    oneLine: "Emails approvers about outstanding journal entries before month-end close.",
    category: "automation",
    context: "A large university",
    summary:
      "Emails approvers about outstanding journal entries so items are cleared before month-end close.",
    impact: "",
    stack: ["UiPath", "RPA"],
    repo: "",
    live: "",
    featured: false,
  },
  {
    title: "This Portfolio",
    category: "web",
    context: "Personal",
    summary:
      "The site you're on. React and Tailwind, with projects kept in one data file so adding new work takes a minute.",
    impact: "",
    stack: ["React", "Tailwind CSS", "React Router", "Vercel"],
    repo: "https://github.com/Chris1112220/ChrisDev-Portfolio",
    live: "https://chris-dev-portfolio-one.vercel.app",
    featured: false,
  },
];

export const categories = [
  { id: "all", label: "All" },
  { id: "automation", label: "Finance automation" },
  { id: "ai", label: "AI workflows" },
  { id: "web", label: "Web apps" },
];

export default projects;
