import React from "react";
import { usePageTitle } from "../hooks";

const contacts = [
  {
    label: "Email",
    href: "mailto:Christopher.Roberts11220@gmail.com",
    value: "Christopher.Roberts11220@gmail.com",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/christopher-roberts-philadelphia/",
    value: "linkedin.com/in/christopher-roberts-philadelphia",
    external: true,
  },
  {
    label: "GitHub",
    href: "https://github.com/Chris1112220",
    value: "github.com/Chris1112220",
    external: true,
  },
];

export default function Contact() {
  usePageTitle("Contact | Chris Roberts");
  return (
    <div className="py-2">
      <div className="max-w-xl mx-auto space-y-8">
        <header className="space-y-4 sm:text-center">
          <p className="section-kicker">Contact</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tightish">Let's talk automation</h1>
          <p className="text-lg text-muted leading-relaxed">
            I'm open to RPA, AI automation, and AI engineering roles, remote or hybrid, and I'm always happy to talk about how a bot or AI agent gets built and put into production.
          </p>
        </header>

        <div className="surface-card divide-y divide-line">
          {contacts.map((item) => (
            <div key={item.label} className="px-6 py-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted mb-1.5">{item.label}</p>
              <a
                href={item.href}
                className="text-accent hover:text-accent-hover text-[15px] sm:text-base break-words"
                {...(item.external ? { target: "_blank", rel: "noreferrer" } : {})}
              >
                {item.value}
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
