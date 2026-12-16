// Showcase writeups for the home page. Keep claims exact.
// Email Triage has no public live demo. Do not invent a Cloud Run URL.

const showcase = [
  {
    title: "Unidentified Cash Agent",
    context: "A large university",
    visual: {
      type: "image",
      src: "/images/unidentified-cash-flow.png",
      width: 1600,
      height: 720,
      alt: "Flow diagram: a transaction, SharePoint folders, a Copilot agent with RAG over SharePoint knowledge, an outreach and coding check, a human approval gate, then UiPath posts the journal entry.",
    },
    bullets: [
      "A Microsoft 365 Copilot agent in production, with RAG over SharePoint knowledge sources, driven by UiPath bots, that researches unidentified cash items before a journal entry is posted.",
      "One agent reads the saved outreach emails and suggests who to contact next. A second reads the support files and returns the coding only when it is written there, with the file and quote.",
      "UiPath asks the agent, checks the answer format, fills only empty worksheet cells and saves Outlook drafts. It never sends an email.",
      "A person approves every AI-filled row before the daily bot posts the journal entry.",
      "Result: within six months, unidentified cash at a large university dropped from about $1.5 million to about $1 million.",
    ],
    buildNote:
      "Real data stays private. Every image in the case study uses made-up data.",
    stack: ["UiPath", "Microsoft 365 Copilot agent", "RAG", "SharePoint", "Human-in-the-loop approval", "Outlook", "Excel"],
    repo: "",
    live: "",
    caseStudy: "/projects/unidentified-cash-agent",
    wide: true,
  },
  {
    title: "ACH PDF Splitter Bot",
    context: "A large university",
    visual: {
      type: "image",
      src: "/images/ach-split-mock.svg",
      width: 960,
      height: 420,
      alt: "Mock diagram: a combined daily ACH file with Vendor A, Vendor B and Vendor C becomes three single-transaction PDFs. Fictional data.",
    },
    bullets: [
      "A UiPath bot picks up combined bank ACH PDFs from a shared folder and splits each into one PDF per transaction.",
      "Each file is named by index, company and dollar amount, then filed in a dated folder under the right fiscal year and period.",
      "It runs in production through UiPath Orchestrator on a weekday-morning schedule. Reports are recognized by content, so the same report is never processed twice.",
      "About $50K a year saved (my estimate of the staff time the bot replaced).",
    ],
    buildNote:
      "Before the bot, two to three accountants split and filed these by hand each day. The example image uses made-up data.",
    stack: ["UiPath", "Orchestrator", "PDF"],
    repo: "https://github.com/Chris1112220/uipath-ach-pdf-splitter",
    live: "",
    caseStudy: "/projects/ach-pdf-splitter",
  },
  {
    title: "Email Triage Agent",
    context: "Personal",
    visual: {
      type: "pipeline",
      steps: ["Gmail", "Classify with Gemini", "Pick label", "Draft reply", "Human approval"],
      alt: "Diagram of the Email Triage flow: Gmail, classify with Gemini, pick a label, draft a reply, then human approval.",
    },
    bullets: [
      "A LangGraph and Gemini agent that reads Gmail, classifies each email into 10 business-inbox categories, can add triage labels, and drafts a reply when one is needed. It never sends email.",
      "A human approval gate is always on, so nothing is sent without a person. Gmail writes are label-only, no-reply senders are skipped, and an unknown model answer falls back to \"other.\"",
      "A model fallback chain tries three Gemini models, then keyword rules if they fail. LangSmith traces the classify step only (classify and classify_batch).",
      "After category definitions were tightened, a 10-email eval went from 6/10 to 10/10. A later 15-email set scored 14/15 (93%). 19 pytest tests run in GitHub Actions on every push.",
    ],
    buildNote:
      "I directed the AI agents and reviewed their output. AI agents wrote much of the code.",
    stack: ["Python", "LangGraph", "Google Gemini", "Structured JSON output", "Gmail API", "LangSmith", "FastAPI", "Docker", "pytest", "GitHub Actions"],
    repo: "https://github.com/Chris1112220/email-triage-agent",
    live: "",
    liveNote: "The API is deployed on Google Cloud Run. A daily scheduled run processes my own inbox. No public live demo.",
  },
  {
    title: "Chok Dee Muay Thai",
    context: "Personal",
    visual: {
      type: "image",
      src: "/images/chok-dee-muay-thai.png",
      width: 1280,
      height: 720,
      alt: "Chok Dee Muay Thai session builder with Training, Fights and History categories, a time budget in minutes, and a Build session button.",
    },
    bullets: [
      "Builds a timed Muay Thai watch session from a shared YouTube video pool, so page views do not spend API quota.",
      "A daily cron refreshes the pools. Each run uses 9 of the 100 daily YouTube search.list calls (3 phrases each for Training, Fights, and History). Results are cached in Upstash Redis under one key.",
      "About 50 eligible videos per category: embeddable, not age-restricted, not live, and at least 10,000 views, ranked by views. If a category fails, yesterday's pool stays.",
      "66 Vitest tests, run in GitHub Actions on every push and pull request.",
    ],
    buildNote:
      "I wrote the spec and tickets, built the session picker test-first, and reviewed the diffs. AI agents wrote much of the application code.",
    stack: ["TypeScript", "Next.js", "React", "Upstash Redis", "Vercel", "YouTube Data API", "Vitest"],
    repo: "https://github.com/Chris1112220/muay-thai-sessions",
    live: "https://luckymuaythai.vercel.app",
    wide: true,
  },
];

export default showcase;
