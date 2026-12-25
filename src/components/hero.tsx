import { site } from "@/lib/content";

export function Hero() {
  return (
    <section id="top" className="border-b border-line">
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-24">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
          {site.location}
          <span className="mx-2 text-line">/</span>
          {site.schoolLocation}
        </p>
        <h1 className="mt-4 max-w-3xl text-4xl font-medium tracking-tight sm:text-6xl">
          {site.name}
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-muted sm:text-xl">
          {site.educationLine}
          <span className="mx-2 text-line">/</span>
          {site.expected}
        </p>
        <p className="mt-6 max-w-2xl text-base leading-7 sm:text-lg sm:leading-8">
          {site.intro}
        </p>
        <ul className="mt-8 flex flex-wrap gap-3">
          <li>
            <a
              href={site.github}
              className="inline-flex border border-line bg-card px-3 py-2 font-mono text-xs uppercase tracking-[0.14em] transition-colors hover:border-foreground"
              rel="noreferrer"
              target="_blank"
            >
              GitHub
            </a>
          </li>
          <li>
            <a
              href={site.linkedin}
              className="inline-flex border border-line bg-card px-3 py-2 font-mono text-xs uppercase tracking-[0.14em] transition-colors hover:border-foreground"
              rel="noreferrer"
              target="_blank"
            >
              LinkedIn
            </a>
          </li>
          <li>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex border border-line bg-card px-3 py-2 font-mono text-xs uppercase tracking-[0.14em] transition-colors hover:border-foreground"
            >
              Email
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
