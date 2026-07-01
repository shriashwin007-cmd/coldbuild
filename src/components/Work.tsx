"use client";

import { ArrowUpRight } from "lucide-react";
import { Section, Eyebrow, Reveal } from "./ui";

const projects = [
  {
    name: "Nova Finance",
    category: "Fintech · SaaS",
    result: "+180% signups",
    gradient: "from-sky-500/25 via-cyan-400/10 to-transparent",
  },
  {
    name: "Atlas Studio",
    category: "Agency · Portfolio",
    result: "Awwwards honoree",
    gradient: "from-indigo-500/25 via-blue-400/10 to-transparent",
  },
  {
    name: "Peak Outdoor",
    category: "E-commerce · DTC",
    result: "+2.4x revenue",
    gradient: "from-teal-500/25 via-emerald-400/10 to-transparent",
  },
  {
    name: "Signal AI",
    category: "AI · Developer tool",
    result: "12k waitlist",
    gradient: "from-cyan-500/25 via-sky-400/10 to-transparent",
  },
];

export default function Work() {
  return (
    <Section id="work" className="py-24 sm:py-32">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <Reveal>
          <Eyebrow>Selected work</Eyebrow>
          <h2 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Builds that <span className="text-accent">perform.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="max-w-sm text-sm text-muted">
            A few recent projects. Every one custom-designed and shipped to
            production — not a template in sight.
          </p>
        </Reveal>
      </div>

      <div className="mt-14 grid gap-5 sm:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.name} delay={(i % 2) * 0.08}>
            <a
              href="#contact"
              className="group relative block overflow-hidden rounded-2xl border border-border bg-surface"
            >
              <div
                className={`relative flex h-60 items-center justify-center bg-gradient-to-br ${p.gradient}`}
              >
                <div className="absolute inset-0 grid-bg opacity-60" />
                <span className="relative font-mono text-2xl font-bold tracking-tight text-foreground/90">
                  {p.name}
                </span>
                <ArrowUpRight className="absolute right-5 top-5 h-6 w-6 text-foreground/40 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
              </div>
              <div className="flex items-center justify-between border-t border-border px-6 py-4">
                <div>
                  <div className="text-sm font-semibold text-foreground">
                    {p.name}
                  </div>
                  <div className="text-xs text-muted">{p.category}</div>
                </div>
                <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-xs text-accent-2">
                  {p.result}
                </span>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
