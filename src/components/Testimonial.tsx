import { Section, Reveal } from "./ui";

export default function Testimonial() {
  return (
    <Section className="py-16">
      <Reveal>
        <figure className="relative overflow-hidden rounded-3xl border border-border bg-surface p-9 sm:p-14">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/10 blur-[90px]" />
          <blockquote className="relative max-w-3xl text-balance text-2xl font-medium leading-snug tracking-tight text-foreground sm:text-3xl">
            &ldquo;COLDBUILD rebuilt our site in 11 days and our demo bookings
            literally doubled the first month. It finally looks like the company
            we&apos;re trying to be.&rdquo;
          </blockquote>
          <figcaption className="relative mt-8 flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-full bg-accent font-bold text-[#04121c]">
              M
            </div>
            <div>
              <div className="text-sm font-semibold text-foreground">
                Maya Chen
              </div>
              <div className="text-xs text-muted">Founder & CEO, Nova Finance</div>
            </div>
          </figcaption>
        </figure>
      </Reveal>
    </Section>
  );
}
