import { site } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer id="contact" className="bg-background">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-5 py-14 sm:flex-row sm:items-end sm:justify-between sm:px-8">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
            Contact
          </p>
          <h2 className="mt-2 text-3xl font-medium tracking-tight">
            Get in touch
          </h2>
          <p className="mt-3 max-w-md text-sm leading-6 text-muted">
            Email is the most direct way to reach me about internships and
            project questions.
          </p>
        </div>
        <ul className="flex flex-col gap-2 text-sm">
          <li className="text-muted">
            {site.location}
            <span className="mx-2 text-line">/</span>
            {site.schoolLocation}
          </li>
          <li>
            <a className="hover:underline" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </li>
          <li>
            <a
              className="hover:underline"
              href={site.github}
              rel="noreferrer"
              target="_blank"
            >
              github.com/Advait-creates
            </a>
          </li>
          <li>
            <a
              className="hover:underline"
              href={site.linkedin}
              rel="noreferrer"
              target="_blank"
            >
              LinkedIn
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
