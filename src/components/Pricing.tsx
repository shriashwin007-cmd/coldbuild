"use client";

import { Check, ArrowUpRight } from "lucide-react";
import { Section, Eyebrow, Reveal } from "./ui";

const tiers = [
  {
    name: "Launch",
    price: "$2,500",
    tagline: "For founders who need to look legit, fast.",
    features: [
      "Up to 5 custom pages",
      "Mobile-first responsive build",
      "Basic SEO + analytics",
      "Contact form + integrations",
      "2-week delivery",
    ],
    featured: false,
  },
  {
    name: "Growth",
    price: "$6,000",
    tagline: "Our most popular build for scaling brands.",
    features: [
      "Up to 12 pages + CMS",
      "Custom animations & interactions",
      "Advanced SEO + performance tuning",
      "Copywriting support",
      "Priority delivery + 30-day support",
    ],
    featured: true,
  },
  {
    name: "Scale",
    price: "Custom",
    tagline: "Full platforms, apps, and ongoing partnership.",
    features: [
      "Unlimited pages / web app",
      "Bespoke design system",
      "Dedicated project lead",
      "Integrations & automations",
      "Ongoing retainer available",
    ],
    featured: false,
  },
];

export default function Pricing() {
  return (
    <Section id="pricing" className="py-24 sm:py-32">
      <Reveal className="mx-auto max-w-2xl text-center">
        <div className="flex justify-center">
          <Eyebrow>Pricing</Eyebrow>
        </div>
        <h2 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl">
          Straight pricing. <span className="text-accent">No games.</span>
        </h2>
        <p className="mt-4 text-muted">
          Fixed quotes, agreed upfront. You always know what you&apos;re paying
          before we start.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-5 lg:grid-cols-3 lg:items-center">
        {tiers.map((t, i) => (
          <Reveal key={t.name} delay={i * 0.08}>
            <div
              className={`relative flex h-full flex-col rounded-2xl border p-7 ${
                t.featured
                  ? "border-accent/50 bg-surface-2 accent-glow lg:scale-[1.04]"
                  : "border-border bg-surface"
              }`}
            >
              {t.featured && (
                <span className="absolute -top-3 left-7 rounded-full bg-accent px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#04121c]">
                  Most popular
                </span>
              )}
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted">
                {t.name}
              </h3>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="text-4xl font-extrabold tracking-tight text-foreground">
                  {t.price}
                </span>
                {t.price !== "Custom" && (
                  <span className="text-sm text-muted">/ project</span>
                )}
              </div>
              <p className="mt-3 text-sm text-muted">{t.tagline}</p>

              <ul className="mt-6 flex-1 space-y-3">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <span className="text-foreground/85">{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`group mt-7 inline-flex items-center justify-center gap-1.5 rounded-xl px-5 py-3 text-sm font-semibold transition-transform hover:scale-[1.02] active:scale-95 ${
                  t.featured
                    ? "bg-accent text-[#04121c]"
                    : "border border-border bg-surface-2 text-foreground hover:bg-surface"
                }`}
              >
                Get started
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
