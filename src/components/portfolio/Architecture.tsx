import { ArrowDown, ArrowRight } from "lucide-react";
import type { ArchitectureStep } from "./data";

export function Architecture({
  steps,
  compact = false,
}: {
  steps: ArchitectureStep[];
  compact?: boolean;
}) {
  if (compact) {
    return (
      <div>
        <div className="flow-line" aria-hidden="true" />
        <ol aria-label="Architecture flow" className="mt-5 flex justify-between gap-3">
          {steps.map((step) => (
            <li
              key={step.label}
              className="text-xs font-semibold leading-snug last:text-right sm:text-sm"
            >
              {step.label}
            </li>
          ))}
        </ol>
      </div>
    );
  }
  return (
    <ol aria-label="Architecture flow" className="grid gap-3 sm:flex sm:flex-wrap sm:items-stretch">
      {steps.map((step, index) => (
        <li key={step.label} className="flex min-w-0 items-center gap-2 sm:flex-1">
          <div className="w-full min-w-0 rounded-xl border border-border bg-card p-5">
            <p className="font-semibold">{step.label}</p>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.detail}</p>
          </div>
          {index < steps.length - 1 && (
            <ArrowRight
              className="hidden h-3.5 w-3.5 shrink-0 text-primary sm:block"
              aria-hidden="true"
            />
          )}
          {index < steps.length - 1 && (
            <ArrowDown className="h-4 w-4 shrink-0 text-primary sm:hidden" aria-hidden="true" />
          )}
        </li>
      ))}
    </ol>
  );
}
