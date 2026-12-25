import { roles } from "@/lib/content";

export function Experience() {
  return (
    <section id="experience" className="border-b border-line">
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-20">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
          Background
        </p>
        <h2 className="mt-2 text-3xl font-medium tracking-tight">
          Experience & leadership
        </h2>

        <ol className="mt-10 divide-y divide-line border-y border-line">
          {roles.map((role) => (
            <li key={`${role.org}-${role.title}`} className="grid gap-4 py-7 md:grid-cols-[14rem_1fr]">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                  {role.dates}
                </p>
                <p className="mt-2 text-sm text-muted">{role.location}</p>
              </div>
              <div>
                <h3 className="text-xl font-medium tracking-tight">
                  {role.title}
                  <span className="text-muted"> · {role.org}</span>
                </h3>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-muted">
                  {role.bullets.map((bullet) => (
                    <li key={bullet} className="break-words pl-4 [text-indent:-0.7rem]">
                      <span className="mr-2">–</span>
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
