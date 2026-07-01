import { Section, Eyebrow, Reveal } from "./ui";

const steps = [
  {
    n: "01",
    title: "Discovery",
    desc: "We dig into your goals, audience, and competitors. You get a clear strategy and a fixed quote — no surprises.",
  },
  {
    n: "02",
    title: "Design",
    desc: "High-fidelity designs in Figma, iterated fast. You see exactly what you're getting before a line of code is written.",
  },
  {
    n: "03",
    title: "Build",
    desc: "Custom-coded in Next.js. Clean, fast, animated, and responsive. Reviewed daily so you're never in the dark.",
  },
  {
    n: "04",
    title: "Launch",
    desc: "We deploy, test, and hand over the keys. Then we monitor performance and optimize for the metrics that matter.",
  },
];

export default function Process() {
  return (
    <Section id="process" className="py-24 sm:py-32">
      <Reveal className="max-w-2xl">
        <Eyebrow>How we work</Eyebrow>
        <h2 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl">
          From cold start to{" "}
          <span className="text-accent">live launch.</span>
        </h2>
        <p className="mt-4 text-muted">
          A tight, transparent process. Most projects go from kickoff to
          production in about two weeks.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => (
          <Reveal key={s.n} delay={i * 0.07}>
            <div className="relative h-full rounded-2xl border border-border bg-surface p-7">
              <span className="font-mono text-4xl font-bold text-accent/25">
                {s.n}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-foreground">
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
