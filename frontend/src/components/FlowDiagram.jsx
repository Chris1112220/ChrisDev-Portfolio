import React from "react";

function Arrow() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-6 w-6 shrink-0 text-accent rotate-90 md:rotate-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="M13 6l6 6-6 6" />
    </svg>
  );
}

export default function FlowDiagram({ steps, label }) {
  return (
    <ol
      aria-label={label}
      className="flex flex-col md:flex-row md:items-stretch gap-3 md:gap-2 list-none p-0 m-0"
    >
      {steps.map((s, i) => (
        <React.Fragment key={s.title}>
          <li className="flex-1 surface-card p-5 min-w-0">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-accent text-page text-sm font-bold mb-3">
              {i + 1}
            </span>
            <h3 className="font-semibold text-ink leading-snug mb-1.5">{s.title}</h3>
            <p className="text-sm text-muted leading-relaxed">{s.text}</p>
          </li>
          {i < steps.length - 1 && (
            <li aria-hidden="true" className="flex items-center justify-center md:px-0.5 py-0.5">
              <Arrow />
            </li>
          )}
        </React.Fragment>
      ))}
    </ol>
  );
}
