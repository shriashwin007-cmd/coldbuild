import {
  Code2,
  Palette,
  Rocket,
  Search,
  Smartphone,
  Zap,
} from "lucide-react";
import { Section, Eyebrow, Reveal } from "./ui";

const services = [
  {
    icon: Palette,
    title: "Brand & Web Design",
    desc: "Distinct visual identity and pixel-perfect interfaces designed to make you look like the category leader.",
  },
  {
    icon: Code2,
    title: "Custom Development",
    desc: "Hand-coded in Next.js & React. No page-builder bloat — fast, clean, and yours to own forever.",
  },
  {
    icon: Zap,
    title: "Landing Pages",
    desc: "High-converting pages engineered to turn cold traffic into booked calls and paying customers.",
  },
  {
    icon: Smartphone,
    title: "Responsive Everywhere",
    desc: "Flawless from a 375px phone to an ultrawide monitor. Every breakpoint hand-tuned.",
  },
  {
    icon: Search,
    title: "SEO & Performance",
    desc: "100 Lighthouse scores, semantic markup, and structured data so you rank and load instantly.",
  },
  {
    icon: Rocket,
    title: "Launch & Support",
    desc: "Deploy, monitor, iterate. We stay on after launch to keep the numbers moving up.",
  },
];

export default function Services() {
  return (
    <Section id="services" className="py-24 sm:py-32">
      <Reveal className="max-w-2xl">
        <Eyebrow>What we do</Eyebrow>
        <h2 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl">
          Everything you need to{" "}
          <span className="text-accent">win online.</span>
        </h2>
        <p className="mt-4 text-muted">
          One team, end-to-end. From the first wireframe to the final deploy —
          designed, built, and shipped in-house.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <Reveal key={s.title} delay={(i % 3) * 0.06}>
            <div className="group h-full rounded-2xl border border-border bg-surface p-7 transition-colors hover:border-accent/40 hover:bg-surface-2">
              <div className="grid h-11 w-11 place-items-center rounded-xl border border-border bg-surface-2 text-accent transition-colors group-hover:border-accent/40">
                <s.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-foreground">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {s.desc}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
