import React from "react";
import skills from "../data/skills";

export default function TechStack() {
  return (
    <div className="space-y-7">
      {skills.map((group) => (
        <div key={group.label}>
          <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted mb-3">{group.label}</h3>
          <div className="flex flex-wrap gap-2 text-sm text-ink/90">
            {group.items.map((item) => (
              <span key={item} className="bg-surface border border-line px-3 py-1.5 rounded-full">
                {item}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
