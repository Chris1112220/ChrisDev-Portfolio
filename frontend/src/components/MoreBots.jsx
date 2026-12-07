import React from "react";

export default function MoreBots({ bots, headingLevel = "h2" }) {
  const Heading = headingLevel;
  if (!bots.length) return null;
  return (
    <section aria-labelledby="more-bots-title" className="surface-card p-6 sm:p-8">
      <p className="section-kicker">A large university</p>
      <Heading id="more-bots-title" className="section-title mb-2">More production bots</Heading>
      <p className="text-sm text-muted mb-6">Code is private. Built on the job.</p>
      <ul className="grid gap-x-10 gap-y-4 sm:grid-cols-2 list-none p-0 m-0">
        {bots.map((b) => (
          <li key={b.title} className="flex gap-3">
            <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
            <p className="text-muted leading-relaxed">
              <span className="font-semibold text-ink">{b.title}.</span> {b.oneLine}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
