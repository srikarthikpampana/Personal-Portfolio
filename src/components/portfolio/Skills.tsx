import { Section } from "./Section";
import { RevealGroup, RevealItem } from "./Reveal";
import { SKILL_GROUPS } from "./data";

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="Tooling across cloud, pipelines, and security"
      description="Tools I've used in professional work, internships, and projects. Current study priorities are listed separately below."
    >
      <RevealGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SKILL_GROUPS.map((group) => (
          <RevealItem key={group.title}>
            <div className="glass-card h-full rounded-xl p-6">
              <div className="flex items-center gap-3">
                <group.icon className="h-5 w-5 text-primary" aria-hidden="true" />
                <h3 className="text-lg font-semibold">{group.title}</h3>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{group.context}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className="rounded-md bg-secondary px-2.5 py-1 text-sm">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
