import React from "react";
import skills from "../data/skills";

export default function TechStack() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
      {skills.map((group, i) => (
        <div key={group.label} className={`surface-card p-5 ${i < 3 ? "lg:col-span-2" : "lg:col-span-3"}`}>
          <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-accent mb-3">{group.label}</h3>
          <ul className="flex flex-wrap gap-2 list-none p-0 m-0">
            {group.items.map((item) => (
              <li key={item} className="bg-page border border-line px-3 py-1 rounded-full text-sm text-ink/90">
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
