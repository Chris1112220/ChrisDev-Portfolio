import React from "react";

const stats = [
  { value: "10+", label: "UiPath bots in production" },
  { value: "12,000+", label: "journal entries a year" },
  { value: "2,000+", label: "hours saved a year" },
  { value: "About $100K", label: "saved a year" },
];

export default function StatTiles() {
  return (
    <dl className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-12">
      {stats.map((s) => (
        <div key={s.label} className="surface-card px-5 py-5">
          <dt className="sr-only">{s.label}</dt>
          <dd className="text-2xl sm:text-3xl font-extrabold tracking-tightish text-ink">{s.value}</dd>
          <dd className="mt-1 text-sm text-muted leading-snug" aria-hidden="true">{s.label}</dd>
        </div>
      ))}
    </dl>
  );
}
