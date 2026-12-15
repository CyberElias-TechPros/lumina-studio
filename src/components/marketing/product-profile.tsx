import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Link } from "@/lib/next-compat/router";
import { Eyebrow, PageShell } from "@/components/marketing/shell";
import { Button } from "@/components/ui/button";

export type ProductProfileData = {
  name: string;
  category: string;
  headline: string;
  intro: string;
  audience: string;
  steps: { title: string; body: string }[];
  boundary: string;
  links: { label: string; href: string }[];
};

export function ProductProfile({ product }: { product: ProductProfileData }) {
  const [primary, ...resources] = product.links;
  return (
    <PageShell>
      <article>
        <header className="border-border bg-muted/35 border-b">
          <div className="container-page grid gap-10 py-16 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:items-end lg:py-24">
            <div>
              <Link
                className="text-muted-foreground hover:text-foreground text-sm underline underline-offset-4"
                to="/products"
              >
                All product profiles
              </Link>
              <div className="mt-8">
                <Eyebrow>{product.category}</Eyebrow>
              </div>
              <h1 className="font-display mt-4 text-5xl font-semibold tracking-tight text-balance sm:text-7xl">
                {product.name}
              </h1>
              <p className="font-display mt-5 max-w-2xl text-2xl text-balance sm:text-4xl">
                {product.headline}
              </p>
              <p className="text-muted-foreground mt-5 max-w-xl text-lg leading-relaxed">
                {product.intro}
              </p>
              {primary && (
                <Button asChild className="mt-8">
                  <a href={primary.href}>
                    {primary.label}
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                </Button>
              )}
            </div>
            <aside className="border-border bg-background rounded-2xl border p-6 sm:p-8">
              <ArrowDownRight className="text-primary mb-4 size-6" aria-hidden="true" />
              <h2 className="font-display text-2xl font-semibold">Who it’s for</h2>
              <p className="text-muted-foreground mt-3 leading-relaxed">{product.audience}</p>
            </aside>
          </div>
        </header>
        <div className="container-page py-12 sm:py-16">
          {product.steps.length > 0 && (
            <section aria-labelledby="workflow">
              <h2 id="workflow" className="font-display text-3xl font-semibold tracking-tight">
                How it works
              </h2>
              <ol className="mt-6 grid gap-4 md:grid-cols-3">
                {product.steps.map((step, index) => (
                  <li key={step.title} className="border-border rounded-2xl border p-6">
                    <span className="text-primary font-mono text-sm" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-display mt-4 text-xl font-semibold">{step.title}</h3>
                    <p className="text-muted-foreground mt-2 leading-relaxed">{step.body}</p>
                  </li>
                ))}
              </ol>
            </section>
          )}
          <section className="bg-muted/35 mt-8 max-w-3xl rounded-2xl p-6 sm:p-8">
            <h2 className="font-display text-2xl font-semibold">Good to know</h2>
            <p className="text-muted-foreground mt-3 leading-relaxed">{product.boundary}</p>
            {resources.length > 0 && (
              <ul className="mt-5 space-y-3">
                {resources.map((link) => (
                  <li key={link.href}>
                    <a
                      className="text-primary inline-flex items-center gap-2 underline underline-offset-4"
                      href={link.href}
                    >
                      {link.label}
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </article>
    </PageShell>
  );
}
