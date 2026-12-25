"use client";

import { useId, useState } from "react";
import type { Project } from "@/lib/content";

const categoryLabel: Record<Project["categories"][number], string> = {
  systems: "Systems & CLI",
  fullstack: "Full-Stack",
  data: "Data & ML",
};

export function ProjectCard({ project }: { project: Project }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <article className="min-w-0 border border-line bg-card p-5 sm:p-7">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="text-2xl font-medium tracking-tight">{project.name}</h3>
          {project.tagline ? (
            <p className="mt-1 text-sm text-muted">{project.tagline}</p>
          ) : null}
          <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            {project.dates}
            <span className="mx-2 text-line">·</span>
            {project.categories.map((category) => categoryLabel[category]).join(" · ")}
            {project.privateRepo ? " · Private repository" : ""}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {project.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="border border-line px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors hover:border-foreground"
              rel="noreferrer"
              target="_blank"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>

      <p className="mt-4 max-w-3xl break-words leading-7 text-muted">{project.summary}</p>

      <ul className="mt-4 flex flex-wrap gap-2">
        {project.stack.map((item) => (
          <li
            key={item}
            className="border border-line px-2 py-1 font-mono text-[11px] text-muted"
          >
            {item}
          </li>
        ))}
      </ul>

      <ul className="mt-5 space-y-2 text-sm leading-6">
        {project.highlights.map((highlight) => (
          <li key={highlight} className="break-words pl-4 [text-indent:-0.7rem]">
            <span className="mr-2 text-muted">–</span>
            {highlight}
          </li>
        ))}
      </ul>

      <button
        type="button"
        className="mt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-accent hover:underline"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? "Hide technical notes" : "Show technical notes"}
      </button>

      {open ? (
        <div id={panelId} className="mt-4 border-t border-line pt-4">
          <ul className="space-y-2 text-sm leading-6 text-muted">
            {project.notes.map((note) => (
              <li key={note} className="break-words pl-4 [text-indent:-0.7rem]">
                <span className="mr-2">–</span>
                {note}
              </li>
            ))}
          </ul>

          {project.benchmarks ? (
            <div className="mt-5">
              <p className="break-words text-sm leading-6">{project.benchmarks.caption}</p>
              <p className="mt-2 break-words text-sm leading-6 text-muted">
                {project.benchmarks.caveat}
              </p>
              <dl className="mt-4 sm:hidden">
                {project.benchmarks.rows.map((row) => (
                  <div
                    key={row.measurement}
                    className="flex items-baseline justify-between gap-3 border-b border-line py-2 text-sm"
                  >
                    <dt className="min-w-0 break-words">{row.measurement}</dt>
                    <dd className="shrink-0 font-mono tabular-nums">{row.result}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-4 hidden sm:block">
                <table className="w-full border-collapse text-left text-sm">
                  <caption className="sr-only">
                    flint-kv benchmark measurements
                  </caption>
                  <thead>
                    <tr className="border-b border-line font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                      <th className="py-2 pr-4 font-medium">Measurement</th>
                      <th className="py-2 text-right font-medium">Result</th>
                    </tr>
                  </thead>
                  <tbody>
                    {project.benchmarks.rows.map((row) => (
                      <tr key={row.measurement} className="border-b border-line">
                        <td className="py-2 pr-4">{row.measurement}</td>
                        <td className="py-2 text-right font-mono whitespace-nowrap tabular-nums">
                          {row.result}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : null}
        </div>
      ) : null}
    </article>
  );
}
