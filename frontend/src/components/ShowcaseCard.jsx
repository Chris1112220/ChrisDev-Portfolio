import React from "react";
import { Link } from "react-router-dom";
import ProjectVisual from "./ProjectVisual";

export default function ShowcaseCard({
  title,
  context,
  bullets = [],
  buildNote,
  stack = [],
  repo,
  live,
  liveNote,
  visual,
  caseStudy,
  wide = false,
}) {
  const left = (
    <div className={wide ? "md:w-5/12 md:shrink-0" : ""}>
      <ProjectVisual visual={visual} />
      <p className="text-xs uppercase tracking-[0.16em] text-muted mb-2">{context}</p>
      <h3 className="text-xl font-semibold tracking-tight text-ink mb-4">{title}</h3>
      {wide && (
        <ul className="flex flex-wrap gap-2 list-none p-0">
          {stack.map((tool) => (
            <li key={tool} className="text-xs bg-page text-muted border border-line px-2.5 py-1 rounded-full">
              {tool}
            </li>
          ))}
        </ul>
      )}
    </div>
  );

  const right = (
    <div className={wide ? "md:flex-1 flex flex-col mt-5 md:mt-0" : "flex flex-col flex-1"}>
      <ul className="space-y-2.5 text-muted leading-relaxed mb-4 list-none p-0">
        {bullets.map((b) => (
          <li key={b} className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
            <span>{b}</span>
          </li>
        ))}
      </ul>

      {buildNote && <p className="text-muted/90 leading-relaxed mb-4">{buildNote}</p>}

      {!wide && (
        <ul className="flex flex-wrap gap-2 mb-6 list-none p-0">
          {stack.map((tool) => (
            <li key={tool} className="text-xs bg-page text-muted border border-line px-2.5 py-1 rounded-full">
              {tool}
            </li>
          ))}
        </ul>
      )}

      <div className={`mt-auto flex flex-wrap gap-3 ${wide ? "pt-2" : ""}`}>
        {caseStudy && (
          <Link to={caseStudy} className="btn-primary">
            Read the case study
          </Link>
        )}
        {live && (
          <a href={live} target="_blank" rel="noreferrer" className="btn-primary">
            Live demo
          </a>
        )}
        {repo && (
          <a href={repo} target="_blank" rel="noreferrer" className="btn-secondary">
            View code
          </a>
        )}
        {!live && !caseStudy && (
          <p className="self-center text-sm text-muted">{liveNote || "No public live demo yet."}</p>
        )}
      </div>
    </div>
  );

  return (
    <article
      className={`bg-surface border border-line rounded-2xl p-6 sm:p-7 shadow-card hover:border-accent/40 hover:shadow-lift transition-all duration-200 ${
        wide ? "md:col-span-2 md:flex md:gap-8 h-full" : "flex flex-col h-full"
      }`}
    >
      {left}
      {right}
    </article>
  );
}
