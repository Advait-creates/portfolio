import { about } from "@/lib/content";

export function About() {
  return (
    <section id="about" className="border-b border-line">
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-20">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
          Introduction
        </p>
        <h2 className="mt-2 text-3xl font-medium tracking-tight">About</h2>

        <div className="mt-8 max-w-3xl space-y-5 text-base leading-7 sm:text-lg sm:leading-8">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <ul className="mt-8 flex flex-wrap gap-3">
          {about.links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="inline-flex border border-line bg-card px-3 py-2 font-mono text-xs uppercase tracking-[0.14em] transition-colors hover:border-foreground"
                rel="noreferrer"
                target="_blank"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
