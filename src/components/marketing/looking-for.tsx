import { Link } from "@/lib/next-compat/router";
import { BookOpen, CircleHelp, GraduationCap, Monitor } from "lucide-react";

const DOORS = [
  {
    label: "I am new to computers",
    detail: "Start with a free lesson. No experience needed.",
    to: "/blog/sitting-down-at-a-computer",
    icon: BookOpen,
  },
  {
    label: "I want to learn a skill",
    detail: "See each course fee and what you will learn.",
    to: "/classes",
    icon: GraduationCap,
  },
  {
    label: "I want to try an activity",
    detail: "Practise simple computer skills for free.",
    to: "/practice/computer-basics",
    icon: Monitor,
  },
  {
    label: "I need help choosing",
    detail: "Call or message someone at the Academy.",
    to: "/contact",
    icon: CircleHelp,
  },
] as const;

export function LookingFor() {
  return (
    <section aria-labelledby="looking-for-heading" className="container-page py-12 md:py-16">
      <h2
        id="looking-for-heading"
        className="font-display max-w-xl text-2xl leading-tight font-semibold tracking-tight text-balance sm:text-3xl"
      >
        Choose a starting point
      </h2>

      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {DOORS.map((door) => {
          const Icon = door.icon;
          return (
            <li key={door.to}>
              <Link
                to={door.to}
                className="border-border bg-card hover:bg-muted focus-visible:ring-ring flex min-h-36 h-full flex-col justify-between gap-5 rounded-lg border p-5 transition-colors focus-visible:ring-2 focus-visible:outline-none"
              >
                <Icon className="text-primary size-5" aria-hidden="true" />
                <span>
                  <span className="block text-base leading-snug font-semibold">{door.label}</span>
                  <span className="text-muted-foreground mt-2 block text-sm leading-relaxed">
                    {door.detail}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
