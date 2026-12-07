import { ArrowRight, BadgeCheck } from "lucide-react";
import { Link } from "@/lib/next-compat/router";
import { cn } from "@/lib/utils";
import { VERIFIABLE_PROOF, graduateOutcomes } from "@/data/proof";

/**
 * The proof stage: what a sceptical reader gets *before* they are asked to
 * apply. Every card links to the page that backs its claim, because a claim
 * nobody can check is just an adjective with better typography.
 *
 * The graduate-outcome row is deliberately absent while
 * `graduateOutcomes` is empty — see the note in `@/data/proof` for why there
 * are no invented faces here.
 */
export function ProofBand({ className }: { className?: string }) {
  return (
    <div className={cn("", className)}>
      {graduateOutcomes.length > 0 && (
        <div className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {graduateOutcomes.map((person) => (
            <figure
              key={person.name}
              className="border-border bg-card flex flex-col rounded-xl border p-5"
            >
              <blockquote className="text-foreground flex-1 text-sm leading-relaxed">
                “{person.quote}”
              </blockquote>
              <figcaption className="border-border mt-4 border-t pt-3">
                <span className="block text-sm font-semibold">{person.name}</span>
                <span className="text-muted-foreground block text-xs">
                  {person.role} · {person.date} · {person.course}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      )}

      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {VERIFIABLE_PROOF.map((item) => (
          <li
            key={item.kicker}
            className="border-border bg-card group flex flex-col justify-between rounded-xl border p-5"
          >
            <div>
              <p className="text-muted-foreground flex items-center gap-1.5 font-mono text-xs font-semibold tracking-wider uppercase">
                <BadgeCheck className="text-primary size-3.5" aria-hidden="true" />
                {item.kicker}
              </p>
              {item.figure && (
                <p className="font-display mt-3 flex items-baseline gap-2">
                  <span className="text-2xl font-semibold tracking-tight tabular-nums">
                    {item.figure.value}
                  </span>
                  <span className="text-muted-foreground text-sm">{item.figure.label}</span>
                </p>
              )}
              <p className="text-muted-foreground mt-2 text-sm leading-relaxed">{item.claim}</p>
            </div>
            <Link
              to={item.verify.to}
              className="text-foreground decoration-border hover:decoration-foreground mt-4 inline-flex items-center gap-1 self-start text-sm font-semibold underline underline-offset-4 transition-colors"
            >
              {item.verify.label}
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
