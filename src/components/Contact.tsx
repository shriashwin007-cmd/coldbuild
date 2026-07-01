"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Mail } from "lucide-react";
import { Eyebrow } from "./ui";

const budgets = ["$2.5k–$5k", "$5k–$10k", "$10k+", "Not sure yet"];

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [budget, setBudget] = useState(budgets[1]);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(
      `New project — ${data.get("name") || "COLDBUILD lead"}`
    );
    const body = encodeURIComponent(
      `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nBudget: ${budget}\n\n${data.get("message")}`
    );
    // Fire an email draft as a lightweight fallback (no backend).
    window.location.href = `mailto:hello@coldbuild.studio?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <section
      id="contact"
      className="relative mx-auto w-full max-w-7xl px-5 py-24 sm:px-8 sm:py-32"
    >
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[360px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[120px]" />
      <div className="relative grid gap-10 overflow-hidden rounded-3xl border border-border bg-surface p-8 sm:p-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <Eyebrow>Start a project</Eyebrow>
          <h2 className="mt-5 text-balance text-4xl font-extrabold tracking-tight sm:text-5xl">
            Let&apos;s build something{" "}
            <span className="text-accent">cold.</span>
          </h2>
          <p className="mt-4 max-w-md text-muted">
            Tell us what you&apos;re building. We reply within 24 hours with next
            steps and a ballpark quote — no sales fluff.
          </p>

          <a
            href="mailto:hello@coldbuild.studio"
            className="mt-8 inline-flex items-center gap-2.5 rounded-xl border border-border bg-surface-2 px-4 py-3 text-sm text-foreground transition-colors hover:border-accent/40"
          >
            <Mail className="h-4 w-4 text-accent" />
            hello@coldbuild.studio
          </a>
        </div>

        {sent ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center rounded-2xl border border-accent/30 bg-surface-2 p-10 text-center"
          >
            <div className="grid h-14 w-14 place-items-center rounded-full bg-accent text-[#04121c]">
              <Check className="h-7 w-7" />
            </div>
            <h3 className="mt-5 text-xl font-semibold text-foreground">
              Your draft is ready
            </h3>
            <p className="mt-2 max-w-xs text-sm text-muted">
              We opened an email for you. Hit send and we&apos;ll be in touch
              within a day.
            </p>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Field label="Name" htmlFor="name">
              <input
                id="name"
                name="name"
                required
                autoComplete="name"
                placeholder="Jane Founder"
                className="input"
              />
            </Field>
            <Field label="Email" htmlFor="email">
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="jane@company.com"
                className="input"
              />
            </Field>

            <div>
              <span className="mb-1.5 block text-sm font-medium text-foreground/90">
                Budget
              </span>
              <div className="flex flex-wrap gap-2">
                {budgets.map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setBudget(b)}
                    className={`rounded-lg border px-3 py-2 text-sm transition-colors ${
                      budget === b
                        ? "border-accent/50 bg-accent/10 text-accent-2"
                        : "border-border bg-surface-2 text-muted hover:text-foreground"
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>

            <Field label="What are you building?" htmlFor="message">
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                placeholder="A new marketing site for our SaaS launching in August…"
                className="input resize-none"
              />
            </Field>

            <button
              type="submit"
              className="group mt-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-[#04121c] transition-transform hover:scale-[1.02] active:scale-95"
            >
              Send project brief
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </form>
        )}
      </div>

      <style>{`
        .input {
          width: 100%;
          border-radius: 0.75rem;
          border: 1px solid var(--border);
          background: var(--surface-2);
          padding: 0.75rem 0.9rem;
          font-size: 0.9rem;
          color: var(--foreground);
          outline: none;
          transition: border-color 0.15s ease, box-shadow 0.15s ease;
        }
        .input::placeholder { color: var(--muted); }
        .input:focus {
          border-color: rgba(56,189,248,0.6);
          box-shadow: 0 0 0 3px rgba(56,189,248,0.12);
        }
      `}</style>
    </section>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className="block">
      <span className="mb-1.5 block text-sm font-medium text-foreground/90">
        {label}
      </span>
      {children}
    </label>
  );
}
