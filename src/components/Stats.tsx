import { Section, Reveal } from "./ui";

const stats = [
  { value: "40+", label: "Websites shipped" },
  { value: "3.2x", label: "Avg. conversion lift" },
  { value: "14d", label: "Typical turnaround" },
  { value: "100%", label: "Custom-coded" },
];

export default function Stats() {
  return (
    <Section className="py-12">
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.06}>
            <div className="bg-surface px-6 py-8 text-center">
              <div className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                {s.value}
              </div>
              <div className="mt-1.5 text-sm text-muted">{s.label}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
