import React from "react";
import { Link } from "react-router-dom";
import FlowDiagram from "../components/FlowDiagram";
import Reveal from "../components/Reveal";
import { usePageTitle } from "../hooks";
import ZoomableImage from "../components/ZoomableImage";

const steps = [
  { title: "Email arrives", text: "A few large bank ACH PDFs arrive by email each day." },
  { title: "Files go to a shared folder", text: "The files are placed in a shared network folder." },
  { title: "Bot splits each file", text: "The bot picks up the files and splits each one into one PDF per transaction. Transactions of one to three pages stay together." },
  { title: "Names each file", text: "Each file is named by index, company and dollar amount." },
  { title: "Files them", text: "Each PDF is saved in a dated folder under the right fiscal year and period." },
];

const safeguards = [
  "Reports are recognized by content (a SHA-256 hash), so the same report is never processed twice.",
  "Runs on a weekday-morning schedule in UiPath Orchestrator, so nobody has to start it.",
  "Every run is logged, and the bot stops with an error if a report ends mid-transaction.",
];

export default function AchCaseStudy() {
  usePageTitle("ACH PDF Splitter case study | Chris Roberts");

  return (
    <article className="max-w-5xl mx-auto space-y-16">
      <header>
        <Link to="/projects" className="text-sm font-medium text-accent hover:text-accent-hover">
          Back to projects
        </Link>
        <p className="section-kicker mt-8">Case study</p>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tightish leading-[1.1]">
          ACH PDF Splitter Bot
        </h1>
        <p className="text-lg text-muted mt-5 max-w-2xl leading-relaxed">
          A UiPath bot, built at a large university and put into production through Orchestrator, that turns a few
          combined bank ACH PDFs into one filed PDF per payment.
        </p>
      </header>

      <Reveal as="section" aria-labelledby="problem">
        <p className="section-kicker">Problem</p>
        <h2 id="problem" className="section-title mb-5">A daily manual split</h2>
        <div className="space-y-4 text-muted text-[17px] leading-relaxed max-w-3xl">
          <p>
            Bank ACH PDFs arrive by email as a few large daily files. Each file bundles many transactions, usually one
            to three pages each. The files are placed in a shared network folder.
          </p>
          <p>
            Before the bot, two to three accountants split and filed them by hand each day.
          </p>
          <ul className="space-y-2 list-none p-0">
            {[
              "Find where each transaction starts and ends.",
              "Save each page range as its own PDF.",
              "Type a file name with the company and the amount.",
              "File it in the right folder.",
            ].map((t) => (
              <li key={t} className="flex gap-3">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <Reveal as="section" aria-labelledby="visuals">
        <p className="section-kicker">Mock example</p>
        <h2 id="visuals" className="section-title mb-3">One combined file, then one PDF per transaction</h2>
        <p className="text-sm text-muted mb-6 max-w-3xl leading-relaxed">
          The names, amounts and page counts below are fictional placeholders. This is not a real report.
        </p>
        <figure className="surface-card overflow-hidden p-3 sm:p-5">
          <ZoomableImage
            src="/images/ach-split-mock.svg"
            alt="Mock diagram: a combined daily ACH file with Vendor A, Vendor B and Vendor C becomes three single-transaction PDFs named 001_VendorA_$X,XXX.XX.pdf, 002_VendorB_$Y,YYY.YY.pdf and 003_VendorC_$Z,ZZZ.ZZ.pdf."
            width="960"
            height="420"
            className="w-full h-auto"
          />
        </figure>
        <figure className="surface-card overflow-hidden p-3 sm:p-5 mt-5">
          <ZoomableImage
            src="/images/ach-folder-mock.svg"
            alt="Mock folder listing of filed PDFs: 001_VendorA_$X,XXX.XX.pdf, 002_VendorB_$Y,YYY.YY.pdf and 003_VendorC_$Z,ZZZ.ZZ.pdf."
            width="960"
            height="320"
            className="w-full h-auto"
          />
        </figure>
      </Reveal>

      <Reveal as="section" aria-labelledby="how">
        <p className="section-kicker">How it works</p>
        <h2 id="how" className="section-title mb-6">From a shared folder to filed PDFs</h2>
        <p className="text-muted text-[17px] leading-relaxed max-w-3xl mb-6">
          A UiPath bot picks up the files from the folder, splits each into one PDF per transaction, and names and
          files each by index, company and dollar amount. It runs in production through UiPath Orchestrator.
        </p>
        <FlowDiagram steps={steps} label="Steps the bot follows, in order" />
        <ul className="mt-8 space-y-2 list-none p-0 text-muted leading-relaxed max-w-3xl">
          {safeguards.map((t) => (
            <li key={t} className="flex gap-3">
              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal as="section" aria-labelledby="result" className="grid gap-6 md:grid-cols-2">
        <div className="surface-card p-7">
          <p className="section-kicker">Result</p>
          <h2 id="result" className="text-3xl sm:text-4xl font-extrabold tracking-tightish text-ink">
            About $50K a year saved
          </h2>
          <p className="mt-3 text-sm text-muted leading-relaxed">
            My estimate of the staff time the bot replaced. File names and folders are the same every time, with an
            audit trail for each run.
          </p>
          <p className="mt-3 text-sm text-muted leading-relaxed">
            This bot is one of 10+ UiPath bots that together save 2,000+ hours (about $100K) a year.
          </p>
        </div>
        <div className="surface-card p-7">
          <p className="section-kicker">Tech</p>
          <h2 className="sr-only">Tech</h2>
          <ul className="flex flex-wrap gap-2 list-none p-0 mb-5">
            {["UiPath", "Orchestrator"].map((t) => (
              <li key={t} className="bg-page border border-line px-3 py-1 rounded-full text-sm text-ink/90">{t}</li>
            ))}
          </ul>
          <a
            href="https://github.com/Chris1112220/uipath-ach-pdf-splitter"
            target="_blank"
            rel="noreferrer"
            className="btn-primary"
          >
            View the public repo
          </a>
          <p className="mt-3 text-sm text-muted leading-relaxed">
            The repo is a sanitized rebuild of the production bot. The sample report and every name in it are fictional.
          </p>
        </div>
      </Reveal>
    </article>
  );
}
