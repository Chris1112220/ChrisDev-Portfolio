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
  const moreBots = matches.filter((p) => p.compact);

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
      <div className="grid gap-6 md:grid-cols-2">
        {cards.map((p) => (
          <Reveal key={p.title} className="h-full">
            <ProjectCard {...p} />
          </Reveal>
        ))}
      </div>

      {moreBots.length > 0 && (
        <Reveal className="mt-6">
          <MoreBots bots={moreBots} />
        </Reveal>
      )}
    </div>
  );
}
