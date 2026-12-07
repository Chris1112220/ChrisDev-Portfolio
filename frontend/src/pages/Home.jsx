import React from "react";
import { Link } from "react-router-dom";
import ProjectCard from "../components/ProjectCard";
import ShowcaseCard from "../components/ShowcaseCard";
import TechStack from "../components/TechStack";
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
  const featured = projects.filter((p) => p.featured && !p.showcase);

  return (
    <div className="max-w-6xl mx-auto space-y-24">
      <section className="pt-2 sm:pt-6">
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tightish leading-[1.1] max-w-3xl">
          Hey I'm Chris
        </h1>
        <p className="text-3xl sm:text-5xl font-bold tracking-tightish text-accent mt-3 leading-tight">
          Automation Developer
        </p>
        <p className="text-base sm:text-lg text-muted mt-3 font-medium">
          Automator by Job, AI by Passion
        </p>
        <p className="text-lg text-muted mt-8 max-w-2xl leading-relaxed">
          I build automations and put them into production. At a large university I have built{" "}
          <span className="text-ink font-semibold">10+ UiPath bots</span> that process 12,000+ journal
          entries a year and save 2,000+ hours (about $100K) a year. The ACH PDF splitter alone saves
          about $50K a year. My focus is reliable production automations for finance operations, from
          document intake to posting and filing.
        </p>
        <div className="flex flex-wrap gap-4 mt-10">
          <Link to="/projects" className="btn-primary">
            See my work
          </Link>
          <Link to="/contact" className="btn-secondary">
            Get in touch
          </Link>
        </div>
      </section>

      <section>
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
      </section>

      <section>
        <p className="section-kicker">Selected work</p>
        <h2 className="section-title mb-8">Showcase</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {showcase.map((p) => (
            <ShowcaseCard key={p.title} {...p} />
          ))}
        </div>
      </section>

      <section>
        <p className="section-kicker">Tools</p>
        <h2 className="section-title mb-8">Tech stack</h2>
        <TechStack />
      </section>

      <section>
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
      </section>

      <section className="surface-card px-8 py-12 sm:px-12 sm:py-14 text-center">
        <h3 className="text-2xl sm:text-3xl font-bold tracking-tightish mb-4">Let's connect</h3>
        <p className="text-muted mb-8 leading-relaxed max-w-2xl mx-auto">
          Questions about one of these projects, or want a walkthrough of how a bot works? I'm always happy to talk automation.
        </p>
        <Link to="/contact" className="btn-primary">
          Get in touch
        </Link>
      </section>
    </div>
  );
}
