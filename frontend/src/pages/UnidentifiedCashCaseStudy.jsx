import React from "react";
import { Link } from "react-router-dom";
import FlowDiagram from "../components/FlowDiagram";
import Reveal from "../components/Reveal";
import { usePageTitle } from "../hooks";
import ZoomableImage from "../components/ZoomableImage";

const problemSteps = [
  "Read the emails already sent about the item and see who answered.",
  "Work out which department probably owns it and contact them.",
  "Find the support documents and confirm the coding: fund, org and account.",
  "Only then post the journal entry.",
];

const approach = [
  {
    title: "Outreach Advisor",
    text: "A Microsoft 365 Copilot agent that reads the emails already sent about one transaction. It sorts each person into reach out again, do not contact again, or claimed, and suggests who to contact next. Referrals found in replies come first, then a contacts workbook.",
  },
  {
    title: "Coding Reader",
    text: "A second Copilot agent that reads only the support folder for one transaction. It returns the fund, org and account only when they are written in the documents, with the file and the quoted words. If it is not sure, the answer is NOT FOUND.",
  },
  {
    title: "UiPath bots",
    text: "UiPath does the work around the agents: it asks the question, checks the answer, fills the worksheet, drafts the emails, files the replies and, after a person approves, posts the journal entry.",
  },
];

const steps = [
  { title: "A worksheet row", text: "A monthly bot builds a worksheet with one row per open transaction, plus an outreach folder and a support folder for each." },
  { title: "UiPath asks the agent", text: "For each chosen row, a bot opens Copilot Chat in the browser, sends the folder name to the Outreach Advisor and waits for the full answer." },
  { title: "The agent answers from SharePoint", text: "The agent retrieves the matching emails and the contacts workbook from its SharePoint knowledge sources, then answers in a fixed format." },
  { title: "UiPath checks and fills", text: "The bot checks the answer, fills only empty cells and saves Outlook drafts. It never sends an email." },
  { title: "A person approves, then it posts", text: "AI-filled coding waits on the worksheet. After a person marks it approved and adds initials, the daily bot posts the journal entry." },
];

const safeguards = [
  "A person approves every AI-filled row. The daily bot holds it as Waiting for Approval until AI Approved is TRUE and the approver's initials are entered. A rejected row never posts.",
  "Emails are drafts only. The bot saves them to Outlook Drafts for a person to review and send. It never sends, and it skips accounts payable and accounts receivable contacts.",
  "The bot writes only empty cells, so anything staff already typed is never overwritten. Reruns keep what is filled.",
  "The answer must have the three required lines. If one is missing, the bot skips that row and notes it instead of writing a guess.",
  "The coding agent returns a value only when it is written in the support files, with the file and quote. It ignores coding that staff only proposed, and coding that belongs to another deposit in the same email.",
  "Names and emails are copied from the saved emails or the contacts list, never made up. Any contact found on the web is labeled to verify.",
  "Tested before use. Sandbox workflows run with made-up answers on a copy of the worksheet, and every run is written to a metrics log. The Coding Reader was checked by hand against past transactions with known answers and got 4 of 4, including cases where the right answer was not found. The Outreach Advisor missed on its first test, its instructions were fixed, and the second run matched.",
];

const bullet = (t) => (
  <li key={t} className="flex gap-3">
    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
    <span>{t}</span>
  </li>
);

export default function UnidentifiedCashCaseStudy() {
  usePageTitle("Unidentified Cash Agent case study | Chris Roberts");

  return (
    <article className="max-w-5xl mx-auto space-y-16">
      <header>
        <Link to="/projects" className="text-sm font-medium text-accent hover:text-accent-hover">
          Back to projects
        </Link>
        <p className="section-kicker mt-8">Case study</p>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tightish leading-[1.1]">
          Unidentified Cash Agent
        </h1>
        <p className="mt-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-sm font-medium text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            In production at a large university
          </span>
        </p>
        <p className="text-lg text-muted mt-5 max-w-2xl leading-relaxed">
          A Microsoft 365 Copilot agent with RAG over SharePoint knowledge sources, driven by UiPath bots at a large
          university. It helps research unidentified cash items before a journal entry is posted, and a person approves
          everything the AI fills in.
        </p>
      </header>

      <Reveal as="section" aria-labelledby="problem">
        <p className="section-kicker">Problem</p>
        <h2 id="problem" className="section-title mb-5">Every unidentified item is a research project</h2>
        <div className="space-y-4 text-muted text-[17px] leading-relaxed max-w-3xl">
          <p>
            A large university had about $1.5 million in unidentified transactions. That was about 500 transactions with
            only a couple of pieces of support, like dollar amounts, and no clear idea of who to contact.
          </p>
          <p>
            Unidentified cash items are deposits that nobody has claimed yet. Each one has a folder of saved outreach
            emails and a folder of support documents. Before one can be posted, someone has to dig through both.
          </p>
          <ul className="space-y-2 list-none p-0">{problemSteps.map(bullet)}</ul>
        </div>
      </Reveal>

      <Reveal as="section" aria-labelledby="approach">
        <p className="section-kicker">Approach</p>
        <h2 id="approach" className="section-title mb-5">Two agents with one job each, and bots around them</h2>
        <p className="text-muted text-[17px] leading-relaxed max-w-3xl mb-6">
          RAG here means each agent looks up the relevant files in its SharePoint knowledge sources and answers from
          them. Each agent has fixed instructions and a fixed answer format, so a bot can read the result.
        </p>
        <div className="grid gap-5 md:grid-cols-3">
          {approach.map((a) => (
            <div key={a.title} className="surface-card p-6">
              <h3 className="font-semibold text-ink mb-2">{a.title}</h3>
              <p className="text-sm text-muted leading-relaxed">{a.text}</p>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal as="section" aria-labelledby="how">
        <p className="section-kicker">How it works</p>
        <h2 id="how" className="section-title mb-6">From a worksheet row to an approved posting</h2>
        <figure className="surface-card overflow-hidden p-3 sm:p-5 mb-8">
          <ZoomableImage
            src="/images/unidentified-cash-flow.png"
            alt="Flow diagram in six boxes: a transaction, the SharePoint folders, the Copilot agent with RAG over SharePoint knowledge, the outreach and coding check, the human approval gate, and UiPath posting the journal entry. Drawn arrows join the boxes in that order."
            width="1600"
            height="720"
            loading="lazy"
            className="w-full h-auto"
          />
        </figure>
        <FlowDiagram steps={steps} label="Steps from a worksheet row to a posted entry, in order" />
      </Reveal>

      <Reveal as="section" aria-labelledby="visuals">
        <p className="section-kicker">Sample data</p>
        <h2 id="visuals" className="section-title mb-3">What the worksheet and the agent answer look like</h2>
        <p className="text-sm text-muted mb-6 max-w-3xl leading-relaxed">
          Both images are rebuilt mockups. Every vendor, person, folder name and amount is made up. They are not
          screenshots.
        </p>
        <figure className="surface-card overflow-hidden p-3 sm:p-5">
          <ZoomableImage
            src="/images/unidentified-cash-workbook.png"
            alt="Mock worksheet labeled sample data. Four fictional rows show Suggested Contact, Already Contacted, coding, Filled By, AI Approved and Approved By columns. One AI-filled row is Waiting for Approval and one approved row is Ready for Processing."
            width="1600"
            height="440"
            loading="lazy"
            className="w-full h-auto"
          />
        </figure>
        <figure className="surface-card overflow-hidden p-3 sm:p-5 mt-5">
          <ZoomableImage
            src="/images/unidentified-cash-agent-answer.png"
            alt="Mock Copilot agent answer labeled sample data. It lists who to reach out to again, who not to contact again, who claimed it and suggested new contacts, then a FOR THE WORKBOOK block with three filled lines: Suggested Contact, Already Contacted and Contact Why. All names are fictional."
            width="1200"
            height="850"
            loading="lazy"
            className="w-full h-auto max-w-3xl mx-auto"
          />
        </figure>
      </Reveal>

      <Reveal as="section" aria-labelledby="safeguards">
        <p className="section-kicker">Safeguards</p>
        <h2 id="safeguards" className="section-title mb-6">The AI suggests. A person decides.</h2>
        <ul className="space-y-3 list-none p-0 text-muted text-[17px] leading-relaxed max-w-3xl">
          {safeguards.map(bullet)}
        </ul>
      </Reveal>

      <Reveal as="section" aria-labelledby="result" className="grid gap-6 md:grid-cols-2">
        <div className="surface-card p-7">
          <p className="section-kicker">Result</p>
          <p className="text-3xl sm:text-4xl font-extrabold tracking-tightish text-ink">$1.5M to $1M</p>
          <p className="mt-1 text-sm font-medium text-accent">Unidentified cash, within six months</p>
          <h2 id="result" className="mt-5 text-2xl sm:text-3xl font-extrabold tracking-tightish text-ink">
            A $500K drop in unidentified cash in six months
          </h2>
          <p className="mt-3 text-sm text-muted leading-relaxed">
            The agent centralized the research, made outreach easier, and pointed staff to better contacts to reach out
            to. Within six months, unidentified cash dropped from about $1.5 million to about $1 million, a $500K drop.
          </p>
          <p className="mt-3 text-sm text-muted leading-relaxed">
            The bots run in production against the live worksheet. They read the files, suggest who to contact next,
            fill the empty cells and draft the emails. A person still reviews every AI-filled row and sends every email.
          </p>
        </div>
        <div className="surface-card p-7">
          <p className="section-kicker">Tech</p>
          <h2 className="sr-only">Tech</h2>
          <ul className="flex flex-wrap gap-2 list-none p-0 mb-5">
            {["UiPath", "Microsoft 365 Copilot agent", "RAG", "SharePoint", "Human-in-the-loop approval", "Outlook", "Excel"].map((t) => (
              <li key={t} className="bg-page border border-line px-3 py-1 rounded-full text-sm text-ink/90">{t}</li>
            ))}
          </ul>
          <p className="text-sm text-muted leading-relaxed">
            Real data stays private. The code and files are private work at a large university, and every image on this
            page uses made-up data.
          </p>
        </div>
      </Reveal>
    </article>
  );
}
