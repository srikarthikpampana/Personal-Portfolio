import { Section } from "./Section";
import { EXPERIENCE } from "./data";

export function Journey() {
  return (
    <Section
      id="experience"
      eyebrow="Professional experience"
      title="My roles, responsibilities & contributions"
      description="Professional experience across DevOps, applied deep learning, and digital forensics."
    >
      <ol className="divide-y divide-border border-y border-border">
        {EXPERIENCE.map((item) => (
          <li key={item.company} className="py-10">
            <div className="grid gap-5 md:grid-cols-[0.8fr_2fr] md:gap-10">
              <div>
                <h3 className="text-2xl font-semibold">{item.role}</h3>
                <p className="mt-2 font-medium text-primary">{item.company}</p>
                <p className="mt-1 text-sm text-muted-foreground">{item.dates}</p>
                {item.current && (
                  <span className="mt-4 inline-block rounded-full bg-primary/15 px-3 py-1 text-sm font-medium text-primary">
                    Current role
                  </span>
                )}
              </div>
              <div>
                <p className="text-lg leading-relaxed">{item.summary}</p>
                {item.areas && (
                  <dl className="mt-8 grid gap-x-10 gap-y-7 sm:grid-cols-2">
                    {item.areas.map((area) => (
                      <div key={area.title}>
                        <dt className="font-semibold">{area.title}</dt>
                        <dd className="mt-1.5 leading-relaxed text-muted-foreground">
                          {area.text}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}
                {item.contributions.length > 0 && (
                  <ul className="mt-4 list-disc space-y-2.5 pl-5 leading-relaxed marker:text-primary text-muted-foreground">
                    {item.contributions.map((text) => (
                      <li key={text}>{text}</li>
                    ))}
                  </ul>
                )}
                <div className="mt-7 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-border px-2.5 py-1 text-xs text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                {item.current && (
                  <p className="mt-5 border-t border-border pt-4 text-sm leading-relaxed text-muted-foreground">
                    Company-owned work is summarized at a high level. Internal code and project
                    architecture remain private.
                  </p>
                )}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
