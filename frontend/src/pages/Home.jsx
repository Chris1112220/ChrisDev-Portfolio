import React from "react";
import { Link } from "react-router-dom";
import ProjectCard from "../components/ProjectCard";
import ShowcaseCard from "../components/ShowcaseCard";
import TechStack from "../components/TechStack";
import StatTiles from "../components/StatTiles";
import MoreBots from "../components/MoreBots";
import Reveal from "../components/Reveal";
import { usePageTitle } from "../hooks";
import projects from "../data/projects";
import showcase from "../data/showcase";

const services = [
  {
    title: "Production automations",
    text: "UiPath bots built and put into production for journal entries, bank postings, document filing, and month-end reporting.",
  },
  {
    title: "AI document workflows",
    text: "Invoices and statements read by AI, then checked by validation rules before anything is posted.",
  },
  {
    title: "Reporting and data flows",
    text: "Power Query, Excel, and Power BI so teams get current numbers without rebuilding spreadsheets by hand.",
  },
];

export default function Home() {
  usePageTitle("Chris Roberts | RPA & AI Automation Developer");
  const featured = projects.filter((p) => p.featured && !p.showcase && !p.compact);
  const moreBots = projects.filter((p) => p.compact);

  return (
    <div className="max-w-6xl mx-auto space-y-24">
      <section aria-labelledby="hero-title" className="relative pt-2 sm:pt-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 hidden h-[28rem] w-[28rem] rounded-full lg:block"
          style={{ background: "radial-gradient(circle, rgba(45,212,191,0.16), rgba(45,212,191,0) 65%)" }}
        />
        <h1
          id="hero-title"
          className="text-4xl sm:text-6xl font-extrabold tracking-tightish leading-[1.1] max-w-3xl"
        >
          Chris Roberts
          <span className="block text-3xl sm:text-5xl font-bold text-accent mt-3 leading-tight">
            RPA & AI Automation Developer
          </span>
        </h1>
        <p className="text-base sm:text-lg text-muted mt-3 font-medium">
          Automator by Job, AI by Passion, Muay Thai by Necessity
        </p>
        <p className="text-lg text-muted mt-8 max-w-2xl leading-relaxed">
          I started the automation program at a large university and built it from the ground up.
          Today I build UiPath bots and a Microsoft 365 Copilot agent and put them into production
          for finance operations.
        </p>
        <div className="flex flex-wrap gap-4 mt-10">
          <Link to="/projects" className="btn-primary">
            See my work
          </Link>
          <Link to="/contact" className="btn-secondary">
            Get in touch
          </Link>
        </div>
        <StatTiles />
      </section>

      <Reveal as="section">
        <p className="section-kicker">Services</p>
        <h2 className="section-title mb-8">What I do</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} className="surface-card p-6 sm:p-7">
              <h3 className="font-semibold text-lg tracking-tight text-ink mb-3">{s.title}</h3>
              <p className="text-muted leading-relaxed">{s.text}</p>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal as="section">
        <p className="section-kicker">Selected work</p>
        <h2 className="section-title mb-8">Showcase</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {showcase.map((p) => (
            <ShowcaseCard key={p.title} {...p} />
          ))}
        </div>
      </Reveal>

      <Reveal as="section">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <p className="section-kicker">Portfolio</p>
            <h2 className="section-title">Featured work</h2>
          </div>
          <Link to="/projects" className="text-accent hover:text-accent-hover text-sm font-medium shrink-0">
            All projects
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {featured.map((p) => (
            <ProjectCard key={p.title} {...p} />
          ))}
        </div>
        <div className="mt-6">
          <MoreBots bots={moreBots} />
        </div>
      </Reveal>

      <Reveal as="section">
        <p className="section-kicker">Tools</p>
        <h2 className="section-title mb-8">Tech stack</h2>
        <TechStack />
      </Reveal>

      <Reveal as="section" className="surface-card px-8 py-12 sm:px-12 sm:py-14 text-center">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tightish mb-4">Let's talk automation</h2>
        <p className="text-muted mb-8 leading-relaxed max-w-2xl mx-auto">
          I'm open to RPA, AI automation, and AI engineering roles, remote or hybrid. Questions about a project, or want a walkthrough of how a bot works? Send me a message.
        </p>
        <Link to="/contact" className="btn-primary">
          Get in touch
        </Link>
      </Reveal>
    </div>
  );
}
