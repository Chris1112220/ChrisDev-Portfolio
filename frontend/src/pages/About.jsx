import React from "react";
import TechStack from "../components/TechStack";
import { usePageTitle } from "../hooks";
import Headshot from "../components/Headshot";

export default function About() {
  usePageTitle("About | Chris Roberts");
  return (
    <div className="py-2">
      <div className="max-w-3xl mx-auto space-y-10">
        <header className="space-y-3 sm:text-center">
          <div className="sm:flex sm:justify-center mb-5">
            <Headshot size={112} />
          </div>
          <p className="section-kicker">About</p>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tightish leading-[1.1]">
            Hey I'm Chris
            <span className="block text-3xl sm:text-5xl font-bold text-accent mt-3 leading-tight">RPA & AI Automation Developer</span>
          </h1>
          <p className="text-base sm:text-lg text-muted font-medium">Automator by Job, AI by Passion</p>
        </header>

        <div className="space-y-5 text-[17px] text-muted leading-relaxed">
          <p>
            I am an automation developer. I design, build, and put finance automations into production at a large university.
          </p>
          <p>
            I have built 10+ UiPath bots that process 12,000+ journal entries a year and save 2,000+ hours (about $100K) a year. The ACH PDF splitter alone saves about $50K a year. I also helped the team close year-end while we were down one person.
          </p>
          <p>
            I came up through accounting. I earned a BBA in Finance from Temple University (2007 to 2012), then a graduate certificate in Computer Science (Foundations) from 2023 to January 2024. I started building bots on top of a full accounting workload, and that work is now what I do.
          </p>
          <p>
            On my own time I build AI and web projects. Email Triage is a LangGraph and Gemini agent that reads Gmail, classifies mail, and drafts a reply when one is needed. It never sends email. Chok Dee Muay Thai is a Next.js app that builds a timed watch session from a shared YouTube pool.
          </p>
          <p>
            I direct AI agents and review their output. AI agents wrote much of the code on those projects.
          </p>
        </div>

        <div>
          <p className="section-kicker">Credentials</p>
          <h2 className="section-title mb-4">Learning and credentials</h2>
          <ul className="list-none p-0 m-0 space-y-2 text-muted">
            <li className="flex gap-3">
              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              <span>Microsoft Applied Skills: Power Automate (October 2026)</span>
            </li>
          </ul>
        </div>

        <div>
          <p className="section-kicker">Tools</p>
          <h2 className="section-title mb-8">Tech stack</h2>
          <TechStack />
        </div>

        <p className="sm:text-center text-muted pt-2">
          If you want to talk automation, or Muay Thai, send me a message.
        </p>
      </div>
    </div>
  );
}
