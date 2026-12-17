import React from "react";
import { Link } from "react-router-dom";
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
            Chris Roberts
            <span className="block text-3xl sm:text-5xl font-bold text-accent mt-3 leading-tight">RPA & AI Automation Developer</span>
          </h1>
          <p className="text-base sm:text-lg text-muted font-medium">Automator by Job, AI by Passion, Muay Thai by Necessity</p>
        </header>

        <div className="space-y-5 text-[17px] text-muted leading-relaxed">
          <p>
            I'm an automation developer in Philly. I build AI and finance automations and put them into production at a large university, where I started the automation program. My bots save about $100K a year doing things like processing 12,000+ journal entries, splitting ACH files, researching unidentified cash, and a lot more.
          </p>
          <p>
            I came up through accounting, with a finance degree (BBA) from Temple and a graduate certificate in computer science. I started building bots on top of my accounting work, and now it's my whole job.
          </p>
          <p>
            On my own time, I build AI projects that solve real problems, at work and in everyday life, like an email triage agent and the <Link to="/projects/little-limits" className="text-accent hover:text-accent-hover underline underline-offset-4">Little Limits app</Link> (an iPhone app that tracks baby gear limits and recalls).
          </p>
          <p>
            Outside of work, my girlfriend and I are busy taking care of our 15-month-old. Before that, I competed in amateur Muay Thai and finished with a 3-2 record. Then my girlfriend talked me into trading the gloves for rackets, so these days I play tennis.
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
          If you want to talk automation, AI, or tennis, send me a message.
        </p>
      </div>
    </div>
  );
}
