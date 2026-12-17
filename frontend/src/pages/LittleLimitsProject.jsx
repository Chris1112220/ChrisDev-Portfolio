import React from "react";
import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";
import { usePageTitle } from "../hooks";
import ZoomableImage from "../components/ZoomableImage";

// Little Limits project page (draft). Screenshots are real iPhone screens sent by Chris on Dec 16, 2026.

const features = [
  {
    title: "Gear limits",
    text: "Each piece of gear stores its weight, height and age limits, from the warning label, a manual or a product link, or typed in by hand. Limits are only saved after a parent confirms them, and numbers are never guessed.",
  },
  {
    title: "Heads-ups before a limit",
    text: "The app compares each baby's latest measurements and age with the confirmed limits. It flags gear that is getting close (80% of a limit or more) or outgrown, so parents can look for what comes next.",
  },
  {
    title: "Recall alerts",
    text: "Saved gear is checked against U.S. CPSC recall notices, with links to the official CPSC and NHTSA recall sites. The app never says a product is in the clear. It says \"No recall found yet\" and points to official sites.",
  },
  {
    title: "For This Age",
    text: "Age-based ideas for food, sleep, car seats, health, safety and development, each linked to an official source such as the AAP, CDC or CPSC. A weekly digest on Sunday morning counts the ideas that fit the baby's age.",
  },
  {
    title: "Adding gear",
    text: "Scan the barcode on the box, paste a product link, photograph the warning label, import a public Babylist registry, or type it in.",
  },
  {
    title: "Family and warranty",
    text: "Parents can share babies and gear with a partner through an invite code. Each product page also keeps warranty and registration details, and for car seats the \"Do not use after\" date.",
  },
];

const steps = [
  { title: "Add your baby", text: "Add a baby with a birth date, then log height and weight over time. The baby page shows a growth chart with WHO and CDC percentiles." },
  { title: "Add your gear", text: "Scan a barcode, paste a link, photograph the label, import a registry, or type the item in. Suggested limits wait for a parent to confirm them." },
  { title: "The app checks the fit", text: "Home shows a to-do list of gear that is getting close to a limit or outgrown, plus any recall matches, with snooze options." },
  { title: "Plan what's next", text: "For This Age shows ideas that fit the baby's age, and the weekly digest reminds parents when there is something new." },
];

const safeguards = [
  "Limits are confirmed by a parent before they count. When the lookup reads a product page, every number must appear in a quoted line from the source, and the parent confirms before it is saved.",
  "Each family's data is separated in the database with Supabase row-level security, and the server functions read data with the signed-in user's own token.",
  "Recall wording stays careful. The app says \"No recall found yet\" instead of claiming a product is safe.",
  "Reminders are local notifications on the phone, with quiet hours, and nothing is scheduled until the parent allows notifications.",
];

const shots = [
  {
    name: "Home",
    src: "/images/little-limits/home.webp",
    caption: "To-do list of gear near a limit and recall checks",
    alt: "Little Limits Home screen: a greeting, Scan a barcode and Add gear buttons, baby filter chips, a list of babies with their age and latest measurements, and a To-do count of 17 things that need you today.",
  },
  {
    name: "My Gear",
    src: "/images/little-limits/my-gear.webp",
    caption: "Saved gear, limit status and recall alerts",
    alt: "Little Limits My Gear screen: counts of 24 checked, 16 need limits and 1 in storage, Add a product and Import from Babylist buttons, a Recalls banner saying 1 saved item looks like a recall, and a Needs limits section.",
  },
  {
    name: "For This Age",
    src: "/images/little-limits/for-this-age.webp",
    caption: "Age-based ideas linked to official sources",
    alt: "Little Limits For This Age screen: ideas for a 15-month-old from official sources, including Save the Poison Help number from HRSA and Touch supervision near water from the AAP, each with Got it and Not for us buttons.",
  },
  {
    name: "Add Product",
    src: "/images/little-limits/add-product.webp",
    caption: "Scan a barcode, paste a link or Babylist registry, or type it in",
    alt: "Little Limits Add Product screen with three choices: Scan barcode, Paste a link or Babylist registry, and Type it in.",
  },
  {
    name: "Baby",
    src: "/images/little-limits/baby.webp",
    caption: "Growth tracking with a WHO and CDC percentile chart (details blurred)",
    alt: "Little Limits Baby screen: baby selector chips, the baby's profile, age, weight and height cards, a growth percentiles section, and a growth chart with an upward line. The birth date, measurements, dates and chart axis numbers are blurred.",
  },
];

const tech = ["React Native", "Expo", "TypeScript", "Supabase", "Supabase Auth", "Row-level security", "Edge Functions", "Barcode scanning", "Local notifications", "Unit tests"];

const bullet = (t) => (
  <li key={t} className="flex gap-3">
    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
    <span>{t}</span>
  </li>
);

export default function LittleLimitsProject() {
  usePageTitle("The Little Limits app | Chris Roberts");

  return (
    <article className="max-w-5xl mx-auto space-y-16">
      <header>
        <Link to="/projects" className="text-sm font-medium text-accent hover:text-accent-hover">
          Back to projects
        </Link>
        <p className="section-kicker mt-8">Personal project</p>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tightish leading-[1.1]">
          The Little Limits app
        </h1>
        <p className="mt-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-sm font-medium text-amber-300">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-300" aria-hidden="true" />
            In development, testing on iPhone
          </span>
        </p>
        <p className="text-lg text-muted mt-5 max-w-2xl leading-relaxed">
          An iPhone app, built with my partner, that tracks the usage limits of baby gear, such as the weight, height or
          age when a car seat, stroller or bassinet is outgrown. It tells parents when their baby is getting close to a
          limit, flags recalls on the gear they own, and shares age-based tips.
        </p>
      </header>

      <Reveal as="section" aria-labelledby="problem">
        <p className="section-kicker">Problem</p>
        <h2 id="problem" className="section-title mb-5">Baby gear has limits that are easy to miss</h2>
        <div className="space-y-4 text-muted text-[17px] leading-relaxed max-w-3xl">
          <p>
            Baby products come with usage limits printed on small warning labels, like a weight where a car seat insert
            comes out or a height and weight where a seat is outgrown. Babies grow fast, so parents have to keep checking
            those numbers against their baby's latest measurements.
          </p>
          <p>
            Recalls add another thing to track. We wanted one place that keeps the gear we own, our baby's growth, and
            recall notices together.
          </p>
        </div>
      </Reveal>

      <Reveal as="section" aria-labelledby="features">
        <p className="section-kicker">What it does</p>
        <h2 id="features" className="section-title mb-6">Limits, recalls and age-based tips in one app</h2>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="surface-card p-6">
              <h3 className="font-semibold text-ink mb-2">{f.title}</h3>
              <p className="text-sm text-muted leading-relaxed">{f.text}</p>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal as="section" aria-labelledby="screens">
        <p className="section-kicker">Screens</p>
        <h2 id="screens" className="section-title mb-3">Inside the app</h2>
        <p className="text-sm text-muted mb-6 max-w-3xl leading-relaxed">
          Real screens from the iPhone app. Tap any screen to enlarge it.
        </p>
        <ul className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-5 list-none p-0 m-0">
          {shots.map((s) => (
            <li key={s.name} className="flex flex-col">
              <figure className="m-0 flex h-full flex-col">
                <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-card">
                  <ZoomableImage
                    src={s.src}
                    alt={s.alt}
                    width="1170"
                    height="2382"
                    loading="lazy"
                    decoding="async"
                    className="block w-full h-auto"
                  />
                </div>
                <figcaption className="mt-3">
                  <p className="font-semibold text-ink">{s.name}</p>
                  <p className="mt-1 text-sm text-muted leading-relaxed">{s.caption}</p>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal as="section" aria-labelledby="how">
        <p className="section-kicker">How it works</p>
        <h2 id="how" className="section-title mb-6">From adding a baby to planning what's next</h2>
        <ol className="grid gap-5 md:grid-cols-2 list-none p-0">
          {steps.map((s, i) => (
            <li key={s.title} className="surface-card p-6 flex gap-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/10 text-sm font-semibold text-accent">
                {i + 1}
              </span>
              <div>
                <h3 className="font-semibold text-ink mb-2">{s.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Reveal>

      <Reveal as="section" aria-labelledby="safeguards">
        <p className="section-kicker">Care and safety</p>
        <h2 id="safeguards" className="section-title mb-6">Built to be careful with baby data and safety advice</h2>
        <ul className="space-y-3 list-none p-0 text-muted text-[17px] leading-relaxed max-w-3xl">
          {safeguards.map(bullet)}
        </ul>
      </Reveal>

      <Reveal as="section" aria-labelledby="status" className="grid gap-6 md:grid-cols-2">
        <div className="surface-card p-7">
          <p className="section-kicker">Status</p>
          <h2 id="status" className="text-2xl sm:text-3xl font-extrabold tracking-tightish text-ink">
            In development, testing on iPhone
          </h2>
          <p className="mt-3 text-sm text-muted leading-relaxed">
            The app is not on the App Store yet. My partner and I are testing it on our iPhones and working toward a
            TestFlight beta.
          </p>
          <p className="mt-3 text-sm text-muted leading-relaxed">
            The code is private for now.
          </p>
        </div>
        <div className="surface-card p-7">
          <p className="section-kicker">Tech</p>
          <h2 className="sr-only">Tech</h2>
          <ul className="flex flex-wrap gap-2 list-none p-0 mb-5">
            {tech.map((t) => (
              <li key={t} className="bg-page border border-line px-3 py-1 rounded-full text-sm text-ink/90">{t}</li>
            ))}
          </ul>
          <p className="text-sm text-muted leading-relaxed">
            React Native and Expo with TypeScript on the phone, and Supabase for sign-in, the database, file storage and
            server functions. Unit tests cover the limits logic and growth percentiles.
          </p>
        </div>
      </Reveal>
    </article>
  );
}
