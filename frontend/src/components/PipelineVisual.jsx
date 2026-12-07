import React from "react";

// A small diagram drawn from a project's README flow. Not a screenshot.
export default function PipelineVisual({ steps, label }) {
  return (
    <div
      role="img"
      aria-label={label}
      className="relative overflow-hidden rounded-xl border border-line bg-page px-4 py-5 mb-5"
      style={{
        backgroundImage: "radial-gradient(rgba(45,212,191,0.10) 1px, transparent 1px)",
        backgroundSize: "18px 18px",
      }}
    >
      <ol className="flex flex-wrap gap-2 list-none p-0 m-0" aria-hidden="true">
        {steps.map((step, i) => (
          <li
            key={step}
            className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-2.5 py-1.5 text-xs font-medium text-ink"
          >
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-page">
              {i + 1}
            </span>
            {step}
          </li>
        ))}
      </ol>
    </div>
  );
}
