import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Section } from "./Section";
import { Architecture } from "./Architecture";
import { CASE_STUDIES } from "./data";

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Personal projects"
      title="Projects I've built independently"
      description="My own work in network intrusion detection and cloud deployment."
    >
      <div className="grid gap-5 md:grid-cols-2">
        {CASE_STUDIES.map((work) => (
          <article
            key={work.slug}
            className="glass-card flex h-full flex-col overflow-hidden rounded-2xl"
          >
            <div className="hero-aura relative overflow-hidden border-b border-primary/15 px-6 pt-6 pb-5 sm:px-7">
              <div
                className="grid-pattern pointer-events-none absolute inset-0"
                aria-hidden="true"
              />
              <work.icon
                className="pointer-events-none absolute -top-5 -right-5 h-28 w-28 text-primary/10"
                aria-hidden="true"
              />
              <div className="relative flex items-center justify-between gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-primary/20 bg-primary/10">
                  <work.icon className="h-5 w-5 text-primary" />
                </span>
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  {work.category}
                </p>
              </div>
              <div className="relative mt-5">
                <Architecture steps={work.architecture} compact />
              </div>
            </div>
            <div className="flex flex-1 flex-col p-6 sm:p-7 sm:pt-5">
              <h3 className="text-xl font-semibold">
                <Link to="/work/$slug" params={{ slug: work.slug }} className="hover:text-primary">
                  {work.title}
                </Link>
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {work.description}
              </p>
              <p className="mt-4 text-sm font-medium text-primary">{work.highlight}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {work.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-md border border-border bg-secondary/40 px-2.5 py-1 text-xs text-muted-foreground"
                  >
                    {tool}
                  </span>
                ))}
              </div>
              <div className="mt-auto pt-6">
                <Link
                  to="/work/$slug"
                  params={{ slug: work.slug }}
                  aria-label={`Read case study: ${work.title}`}
                  className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-foreground hover:text-primary"
                >
                  Read case study <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
