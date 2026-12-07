import React from "react";
import { Link } from "react-router-dom";
import ProjectVisual from "./ProjectVisual";

export default function ProjectCard({ title, context, summary, impact, stack = [], repo, live, underConstruction, visual, caseStudy }) {
  const isPrivate = !repo && !live && !underConstruction && !caseStudy;

  return (
    <article className="flex flex-col h-full bg-surface border border-line rounded-2xl p-6 sm:p-7 shadow-card hover:border-accent/40 hover:shadow-lift transition-all duration-200">
      <ProjectVisual visual={visual} />
      <p className="text-xs uppercase tracking-[0.16em] text-muted mb-2">{context}</p>
      <h3 className="text-xl font-semibold tracking-tight text-ink mb-3">{title}</h3>
      <p className="text-muted leading-relaxed mb-4">{summary}</p>

      {impact && (
        <p className="text-sm font-medium text-accent mb-4">{impact}</p>
      )}

      <ul className="flex flex-wrap gap-2 mb-6 list-none p-0">
        {stack.map((tool) => (
          <li key={tool} className="text-xs bg-page text-muted border border-line px-2.5 py-1 rounded-full">
            {tool}
          </li>
        ))}
      </ul>

      <div className="mt-auto flex flex-wrap gap-5 text-sm font-medium">
        {caseStudy && (
          <Link to={caseStudy} className="text-accent hover:text-accent-hover">
            Read the case study
          </Link>
        )}
        {repo && (
          <a href={repo} target="_blank" rel="noreferrer" className="text-accent hover:text-accent-hover">
            View code
          </a>
        )}
        {live && (
          <a href={live} target="_blank" rel="noreferrer" className="text-accent hover:text-accent-hover">
            Live demo
          </a>
        )}
        {underConstruction && (
          <span className="inline-flex items-center text-xs font-medium uppercase tracking-wider text-amber-300 bg-amber-500/10 border border-amber-500/30 px-3 py-1 rounded-full">
            Under construction
          </span>
        )}
        {isPrivate && (
          <span className="text-sm text-muted">Code is private. Built on the job.</span>
        )}
      </div>
    </article>
  );
}
