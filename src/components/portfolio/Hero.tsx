import {
  ArrowDown,
  ArrowRight,
  Cloud,
  Download,
  Github,
  Linkedin,
  MapPin,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PROFILE } from "./data";

const FOCUS = [
  {
    icon: Cloud,
    title: "Build the foundation",
    body: "AWS CDK · ECS · scoped IAM roles",
  },
  {
    icon: Workflow,
    title: "Ship through automation",
    body: "GitHub Actions · OIDC · MLOps",
  },
  {
    icon: ShieldCheck,
    title: "Close the security loop",
    body: "Scan · patch · verify · pull request",
  },
];

export function Hero() {
  return (
    <section id="hero" className="hero-aura relative overflow-hidden pt-32 pb-12 sm:pt-44 sm:pb-16">
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <div className="rise-in">
            <p className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1.5 text-sm font-medium">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
              Open to DevSecOps & Cloud Security roles
            </p>
            <h1 className="mt-6 max-w-xl text-5xl font-semibold leading-[1.02] sm:text-7xl">
              {PROFILE.name}
            </h1>
            <p className="mt-6 max-w-xl font-display text-xl font-medium text-primary sm:text-2xl">
              {PROFILE.title}
            </p>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
              {PROFILE.subtitle}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild size="lg" className="min-h-11">
                <a href="#projects">
                  View Projects <ArrowRight className="ml-1 h-4 w-4" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="min-h-11">
                <a href={PROFILE.resume} download="Sri-Karthik-Pampana-Resume.pdf">
                  <Download className="mr-1 h-4 w-4" />
                  Download Resume
                </a>
              </Button>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-2 hover:text-foreground"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-2 hover:text-foreground"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                {PROFILE.location}
              </span>
            </div>
          </div>
          <div
            className="rise-in rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-soft)] sm:p-8"
            style={{ animationDelay: "0.12s" }}
          >
            <p className="text-sm text-muted-foreground">Engineering focus</p>
            <p className="mt-1 font-display text-3xl font-semibold tracking-tight">
              Build. Ship. Secure.
            </p>
            <ul className="mt-6 divide-y divide-border">
              {FOCUS.map((item) => (
                <li key={item.title} className="flex items-start gap-4 py-5">
                  <item.icon className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <p className="font-semibold">{item.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {item.body}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="border-t border-border pt-5 text-sm leading-relaxed text-muted-foreground">
              Infrastructure and delivery experience, with security woven into the workflow.
            </p>
          </div>
        </div>
        <div className="mt-12 grid grid-cols-3 gap-4 border-t border-border pt-8 sm:mt-20">
          {[
            { value: "AWS", label: "Cloud infrastructure" },
            { value: "CI/CD", label: "Delivery automation" },
            { value: "Security", label: "Remediation focus" },
          ].map((item) => (
            <div key={item.label}>
              <p className="font-display text-xl font-semibold sm:text-3xl">{item.value}</p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                {item.label}
              </p>
            </div>
          ))}
        </div>
        <a
          href="#projects"
          className="mt-8 inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground hover:text-primary"
        >
          Explore personal projects <ArrowDown className="h-3.5 w-3.5" />
        </a>
      </div>
    </section>
  );
}
