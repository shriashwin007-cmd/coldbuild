const groups = [
  {
    title: "Company",
    links: ["Work", "Services", "Process", "Pricing"],
  },
  {
    title: "Social",
    links: ["Twitter / X", "LinkedIn", "Dribbble", "Instagram"],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="grid h-7 w-7 place-items-center rounded-md bg-accent text-[13px] font-black text-[#04121c]">
              C
            </span>
            <span className="font-mono text-sm font-semibold tracking-[0.2em]">
              COLDBUILD
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm text-muted">
            A freelancing agency building high-end, conversion-focused websites
            for founders who refuse to look average.
          </p>
        </div>

        {groups.map((g) => (
          <div key={g.title}>
            <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
              {g.title}
            </h4>
            <ul className="mt-4 space-y-2.5">
              {g.links.map((l) => (
                <li key={l}>
                  <a
                    href="#"
                    className="text-sm text-foreground/80 transition-colors hover:text-accent"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-2 px-5 py-6 text-xs text-muted sm:flex-row sm:px-8">
          <span>© {new Date().getFullYear()} COLDBUILD. All rights reserved.</span>
          <span className="font-mono">Built cold in Next.js.</span>
        </div>
      </div>
    </footer>
  );
}
