import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@/lib/next-compat/router";
import { Eyebrow, PageShell } from "@/components/marketing/shell";
import { Button } from "@/components/ui/button";

export type ProductProfileData = {
  name: string;
  artwork: string;
  details?: { title: string; body: string }[];
  example?: { title: string; body: string };
  questions?: { title: string; body: string }[];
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
          <div className="container-page grid gap-10 py-16 lg:grid-cols-2 lg:items-center lg:py-24">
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
            <figure className="min-w-0">
              <Image
                src={product.artwork}
                alt=""
                width={1000}
                height={560}
                priority
                unoptimized
                className="w-full rounded-2xl"
              />
              <figcaption className="text-muted-foreground mt-2 text-xs">
                Editorial illustration, not a product screenshot.
              </figcaption>
            </figure>
          </div>
        </header>
        <div className="container-page py-12 sm:py-16">
          <section className="mb-10 max-w-3xl">
            <h2 className="font-display text-2xl font-semibold">Who it’s for</h2>
            <p className="text-muted-foreground mt-3 leading-relaxed">{product.audience}</p>
          </section>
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
          {product.example && (
            <section className="border-primary mt-10 max-w-3xl border-l-2 pl-6">
              <Eyebrow>In practice</Eyebrow>
              <h2 className="font-display mt-3 text-2xl font-semibold">{product.example.title}</h2>
              <p className="text-muted-foreground mt-3 leading-relaxed">{product.example.body}</p>
            </section>
          )}
          {product.details && (
            <section className="mt-12 max-w-3xl" aria-labelledby="product-details">
              <h2
                id="product-details"
                className="font-display text-3xl font-semibold tracking-tight"
              >
                A closer look
              </h2>
              <div className="mt-5 divide-y divide-border border-y border-border">
                {product.details.map(({ title, body }) => (
                  <div
                    key={title}
                    className="grid gap-2 py-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] sm:gap-6"
                  >
                    <h3 className="font-display text-xl font-semibold">{title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{body}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
          {product.questions && (
            <section className="mt-10 max-w-3xl">
              <h2 className="font-display text-2xl font-semibold">Common questions</h2>
              <dl className="mt-4 space-y-4">
                {product.questions.map(({ title, body }) => (
                  <div key={title} className="border-border border-b pb-4">
                    <dt className="font-semibold">{title}</dt>
                    <dd className="text-muted-foreground mt-2 leading-relaxed">{body}</dd>
                  </div>
                ))}
              </dl>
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
