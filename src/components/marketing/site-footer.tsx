import Image from "next/image";
import { ArrowRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Link } from "@/lib/next-compat/router";
import { CookieSettingsButton } from "./cookie-settings-button";

const quickLinks = [
  { label: "Free lessons", to: "/blog" },
  { label: "Courses and fees", to: "/classes" },
  { label: "Free practice", to: "/tools" },
  { label: "Apply for a class", to: "/apply" },
] as const;

const otherLinks = [
  { label: "Sign in", to: "/auth/sign-in" },
  { label: "About the Academy", to: "/about" },
  { label: "How to apply", to: "/admissions" },
  { label: "Pay course fees", to: "/pay" },
  { label: "Payment methods", to: "/payment" },
  { label: "Visit us", to: "/visit" },
  { label: "Common questions", to: "/faq" },
  { label: "Contact us", to: "/contact" },
  { label: "Digital services", to: "/services" },
  { label: "Ask for a website or IT project", to: "/request-project" },
  { label: "Schools and partners", to: "/schools" },
  { label: "Bizz — WhatsApp shops", to: "/bizz" },
  { label: "Products", to: "/products" },
  { label: "Shop", to: "/shop" },
  { label: "Opportunities", to: "/opportunities" },
  { label: "Free Skills-to-Jobs training", to: "/opportunities/idice-skills-to-jobs" },
  { label: "Open courses", to: "/open-curriculum" },
  { label: "Your learning plan", to: "/learning-trail" },
  { label: "AI Engineering lessons", to: "/ai-engineering" },
  { label: "How we make and correct lessons", to: "/editorial" },
  { label: "Lesson corrections", to: "/editorial/corrections" },
  { label: "Service status", to: "/status" },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card text-card-foreground">
      <div className="container-page grid gap-10 py-10 md:grid-cols-2 md:gap-12 md:py-12">
        <section aria-labelledby="footer-help-heading">
          <h2 id="footer-help-heading" className="font-display text-2xl font-semibold">
            Need help?
          </h2>
          <p className="text-muted-foreground mt-2 max-w-md text-base leading-relaxed">
            Call or message us. We can help you choose a lesson, a course, or a time to visit.
          </p>
          <address className="mt-5 space-y-3 text-sm not-italic">
            <a className="flex min-h-11 items-center gap-3 font-semibold" href="tel:+2349058628386">
              <Phone className="text-primary size-4 shrink-0" aria-hidden="true" />
              Call +234 905 862 8386
            </a>
            <a
              className="flex min-h-11 items-center gap-3 font-semibold"
              href="https://wa.me/2349058628386?text=Hello%20Cyber%20Elias%20Academy%2C%20I%20need%20help%20with%20the%20website."
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="text-success size-4 shrink-0" aria-hidden="true" />
              Message us on WhatsApp
            </a>
            <p className="flex items-start gap-3">
              <MapPin className="text-primary mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <span>
                24 Ebony Road, Off Rumuola Road, Port Harcourt, Rivers State
                <br />
                <Link
                  to="/visit"
                  className="mt-1 inline-flex min-h-10 items-center font-semibold underline underline-offset-4"
                >
                  Get directions <ArrowRight className="ml-1 size-3.5" aria-hidden="true" />
                </Link>
              </span>
            </p>
            <a className="flex min-h-11 items-center gap-3" href="mailto:help@cea.ng">
              <Mail className="text-primary size-4 shrink-0" aria-hidden="true" />
              help@cea.ng
            </a>
          </address>
        </section>

        <nav aria-label="Footer">
          <h2 className="font-display text-2xl font-semibold">Go to</h2>
          <ul className="mt-3 grid gap-x-5 sm:grid-cols-2">
            {quickLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="text-muted-foreground hover:text-foreground flex min-h-11 items-center text-sm font-medium underline-offset-4 hover:underline"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <details className="border-border mt-4 border-t pt-3">
            <summary className="flex min-h-11 cursor-pointer items-center font-semibold">
              More helpful pages
            </summary>
            <ul className="mt-2 grid gap-x-5 sm:grid-cols-2">
              {otherLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-muted-foreground hover:text-foreground flex min-h-11 items-center text-sm underline-offset-4 hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </details>
        </nav>
      </div>

      <div className="border-t border-border">
        <div className="container-page flex flex-col gap-3 py-5 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <span suppressHydrationWarning>{new Date().getFullYear()}</span> Cyber Elias Academy
            Ltd · RC 8413776
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Link to="/privacy" className="underline-offset-4 hover:underline">
              Privacy
            </Link>
            <Link to="/terms" className="underline-offset-4 hover:underline">
              Terms
            </Link>
            <Link to="/refunds" className="underline-offset-4 hover:underline">
              Refunds
            </Link>
            <Link to="/accessibility" className="underline-offset-4 hover:underline">
              Accessibility
            </Link>
            <CookieSettingsButton className="cursor-pointer underline-offset-4 hover:underline" />
            <a
              href="https://loveworld.inc/"
              rel="noopener"
              target="_blank"
              className="inline-flex items-center gap-1.5 underline-offset-4 hover:underline"
              aria-label="LoveWorld First — Believers LoveWorld (opens in a new tab)"
            >
              <Image
                src="/images/brand/loveworld-mark.png"
                alt=""
                width={18}
                height={18}
                loading="lazy"
                decoding="async"
                className="size-[18px] rounded-full"
              />
              LoveWorld First
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
