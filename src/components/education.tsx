import { education, skillGroups } from "@/lib/content";

export function Education() {
  return (
    <section id="education" className="border-b border-line">
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-20">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
          Studies
        </p>
        <h2 className="mt-2 text-3xl font-medium tracking-tight">
          Education & technical skills
        </h2>

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,18rem)_1fr]">
          <div className="border border-line bg-card p-5">
            <h3 className="text-xl font-medium tracking-tight">
              {education.school}
            </h3>
            <p className="mt-3 leading-7">{education.degree}</p>
            <p className="mt-2 text-sm text-muted">{education.expected}</p>
            <p className="mt-1 text-sm text-muted">{education.location}</p>
            <div className="mt-5 border-t border-line pt-4">
              <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                Relevant Coursework
              </h4>
              <ul className="mt-3 space-y-1.5 text-sm leading-6">
                {education.coursework.map((course) => (
                  <li key={course}>{course}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {skillGroups.map((group) => (
              <div key={group.label}>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                  {group.label}
                </h3>
                <ul className="mt-3 space-y-1.5 text-sm leading-6">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
