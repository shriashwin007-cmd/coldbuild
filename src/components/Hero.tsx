"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Star } from "lucide-react";

const clients = ["VERCEL", "LINEAR", "STRIPE", "FRAMER", "SUPABASE", "RAYCAST"];

export default function Hero() {
  return (
    <div id="top" className="relative overflow-hidden pt-36 pb-20 sm:pt-44 sm:pb-28">
      {/* Backdrop */}
      <div className="pointer-events-none absolute inset-0 grid-bg radial-fade opacity-70" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-accent/20 blur-[130px]" />

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.16em] text-muted backdrop-blur">
            <span className="flex h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_10px_var(--accent)]" />
            Booking 2 projects for Q3
          </span>

          <h1 className="mt-6 text-balance text-5xl font-extrabold leading-[1.03] tracking-tight sm:text-7xl">
            <span className="text-gradient">High-end websites,</span>
            <br />
            <span className="text-foreground">built cold.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted sm:text-lg">
            COLDBUILD designs and ships premium, conversion-obsessed websites for
            founders and brands that refuse to look average. No templates. No
            drag-and-drop. Just sharp, fast, custom builds.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#contact"
              className="group inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-[#04121c] transition-transform hover:scale-[1.03] active:scale-95 sm:w-auto accent-glow"
            >
              Start a project
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="#work"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-surface px-6 py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-surface-2 sm:w-auto"
            >
              See our work
            </a>
          </div>

          <div className="mt-6 flex items-center justify-center gap-2 text-xs text-muted">
            <span className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-accent text-accent" />
              ))}
            </span>
            Rated 5.0 by 40+ founders
          </div>
        </motion.div>

        {/* Logo marquee */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="relative mt-16 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]"
        >
          <p className="mb-5 text-center font-mono text-xs uppercase tracking-[0.2em] text-muted/70">
            Teams we&apos;ve built for
          </p>
          <div className="flex w-max animate-marquee gap-14">
            {[...clients, ...clients].map((c, i) => (
              <span
                key={i}
                className="font-mono text-lg font-semibold tracking-wider text-muted/50"
              >
                {c}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
