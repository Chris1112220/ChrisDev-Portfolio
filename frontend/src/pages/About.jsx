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
            I'm an automation developer. I build finance automations and put them into production at a large university. My 10+ UiPath bots handle 12,000+ journal entries a year and save 2,000+ hours (about $100K) a year.
          </p>
          <p>
            I came up through accounting, with a BBA in Finance from Temple and a graduate certificate in Computer Science. I started building bots on top of my accounting work, and now it's my whole job. On my own time I build AI projects that make my own life better, like an email triage agent for my inbox and a Muay Thai training app.
          </p>
          <p>
            Outside of work, my partner and I are busy taking care of our baby. When I get a free hour, you'll probably find me at Muay Thai.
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
