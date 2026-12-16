import React, { useState } from "react";
import ProjectCard from "../components/ProjectCard";
import MoreBots from "../components/MoreBots";
import Reveal from "../components/Reveal";
import { usePageTitle } from "../hooks";
import projects, { categories } from "../data/projects";

export default function Projects() {
  usePageTitle("Projects | Chris Roberts");
  const [active, setActive] = useState("all");
  const matches = active === "all" ? projects : projects.filter((p) => p.category === active);
  const cards = matches.filter((p) => !p.compact);
  // Automation work (finance automation and AI workflows) comes before personal web projects.
  const automationCards = cards.filter((p) => p.category !== "web");
  const webCards = cards.filter((p) => p.category === "web");
  const moreBots = matches.filter((p) => p.compact);

  const grid = (list) => (
    <div className="grid gap-6 md:grid-cols-2">
      {list.map((p) => (
        <Reveal key={p.title} className="h-full">
          <ProjectCard {...p} />
        </Reveal>
      ))}
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto">
      <p className="section-kicker">Work</p>
      <h1 className="section-title text-3xl sm:text-4xl mb-4">Projects</h1>
      <p className="text-muted mb-10 max-w-2xl leading-relaxed">
        Production automations I have built at work, plus my own AI and web projects. Work projects run on private systems, so they are described here without code.
      </p>

      <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2 mb-10">
        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => setActive(c.id)}
            aria-pressed={active === c.id}
            className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${
              active === c.id
                ? "bg-accent text-page border-accent"
                : "border-line text-muted hover:border-muted hover:text-ink"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      <h2 className="sr-only">Project list</h2>
      {automationCards.length > 0 && grid(automationCards)}

      {moreBots.length > 0 && (
        <Reveal className={automationCards.length > 0 ? "mt-6" : ""}>
          <MoreBots bots={moreBots} />
        </Reveal>
      )}

      {webCards.length > 0 && (
        <div className={automationCards.length > 0 || moreBots.length > 0 ? "mt-16" : ""}>
          {automationCards.length > 0 && (
            <div className="mb-8">
              <p className="section-kicker">Personal</p>
              <h2 className="section-title">Web projects</h2>
            </div>
          )}
          {grid(webCards)}
        </div>
      )}
    </div>
  );
}
