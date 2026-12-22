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
      description="My own work in vulnerability remediation, intrusion detection, and cloud deployment."
    >
      <div className="grid gap-5 md:grid-cols-2">
        {CASE_STUDIES.map((work, index) => (
          <article
            key={work.slug}
            className={`glass-card flex h-full flex-col overflow-hidden rounded-2xl ${index === 0 ? "md:col-span-2" : ""}`}
          >
            <div className="border-b border-border bg-primary/[0.07] px-6 py-8 sm:px-8">
              <Architecture steps={work.architecture} compact />
            </div>
            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <h3 className="text-2xl font-semibold">
                <Link to="/work/$slug" params={{ slug: work.slug }} className="hover:text-primary">
                  {work.title}
                </Link>
              </h3>
              <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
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
