import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className,
}: {
  id: string;
  eyebrow?: string;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("scroll-mt-16 py-16 sm:py-24", className)}>
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          {eyebrow ? <p className="mb-3 text-sm font-semibold text-primary">{eyebrow}</p> : null}
          <h2 className="text-3xl font-semibold leading-[1.1] sm:text-5xl">{title}</h2>
          {description ? (
            <p className="mt-5 text-base leading-relaxed sm:text-lg text-muted-foreground">
              {description}
            </p>
          ) : null}
        </Reveal>
        <Reveal className="mt-10 sm:mt-12" delay={0.12}>
          {children}
        </Reveal>
      </div>
    </section>
  );
}
