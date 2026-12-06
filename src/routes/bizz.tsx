import {
  ArrowUpRight,
  BadgeCheck,
  Camera,
  MessageCircle,
  Search,
  ShieldAlert,
  Smartphone,
  Store,
} from "lucide-react";
import Image from "next/image";
import { createFileRoute } from "@/lib/next-compat/route-definition";
import { CTASection, Eyebrow, PageShell, SectionHeading } from "@/components/marketing/shell";
import { getPageHead } from "@/lib/seo";

/**
 * Bizz product page.
 *
 * Two things about this page are deliberate and should not be "tidied" later:
 *
 * 1. The outbound links to bizz.name.ng are plain, unredirected hrefs. Bizz
 *    launched in December 2026 and needs the link equity, which a 302 through a
 *    tracking route would swallow. There is no `nofollow` and no `sponsored`
 *    here because CEA is not being paid for the link — Bizz is a product built
 *    by the same team, and the page states that relationship openly rather than
 *    hiding it. If that ever stops being true, the disclosure goes first and the
 *    link attributes second.
 *
 * 2. Every image in /images/bizz/ is AI-generated and every caption says so.
 *    Presenting a generated photograph as a picture of a real vendor or a real
 *    buyer would be a misrepresentation, and `docs/image-provenance-record.md`
 *    is explicit that the caption is where the honesty lives.
 */

const BIZZ_URL = "https://bizz.name.ng";

export const Route = createFileRoute("/bizz")({
  head: () =>
    getPageHead({
      title: "Bizz — a permanent online shop for WhatsApp sellers in Nigeria",
      description:
        "Bizz gives every WhatsApp vendor a searchable store with its own address, so a product listed once keeps being found. Buyers tap one button and land in the seller's chat. Free during launch, no commission, no checkout.",
      path: "/bizz",
      type: "article",
      image: "/images/bizz/og-bizz.jpg",
      structuredData: [
        {
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "Bizz",
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web, Android",
          url: BIZZ_URL,
          description:
            "A marketplace that gives WhatsApp vendors a permanent, searchable storefront. Listings are indexable, and every enquiry opens a WhatsApp chat with the item and price already written. Bizz never handles payments.",
          offers: { "@type": "Offer", price: "0", priceCurrency: "NGN" },
          publisher: { "@type": "Organization", name: "Cyber Elias Academy" },
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "Is Bizz free?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes during launch. There is no listing fee, no subscription and no commission, because Bizz takes no part in the payment. If that changes, the terms page will say so and no charge will apply to a listing published while the service was free.",
              },
            },
            {
              "@type": "Question",
              name: "Does Bizz handle payment or delivery?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "No. There is no cart, no checkout and no escrow. Buyer and seller agree transfer, cash on delivery or pickup in their own WhatsApp chat. Bizz cannot refund a payment or arbitrate a dispute.",
              },
            },
            {
              "@type": "Question",
              name: "What does a vendor need to start selling on Bizz?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "A WhatsApp number and an email address. There is no app to install, no card details and no developer; a store is opened with a business name, a city and the number, and each item is listed with a photo, a name and a price.",
              },
            },
          ],
        },
      ],
    }),
  component: BizzPage,
});

const problems = [
  {
    icon: Camera,
    title: "Everything expires at midnight",
    body: "A Status lives 24 hours. So the same twenty items get re-photographed, re-uploaded and re-posted every morning — data spent, effort repeated, and yesterday's interested buyer has nothing left to tap.",
  },
  {
    icon: MessageCircle,
    title: "Only saved contacts can see it",
    body: "The people most likely to buy next are exactly the ones who have never saved your contact. A Status cannot be searched, indexed or shared as a link, so it can never reach them.",
  },
  {
    icon: Search,
    title: "Every reply starts the same way",
    body: "With no price and no stock state attached to the post, every enquiry starts at zero. A seller answering that question twenty times a day stops answering at all.",
  },
] as const;

const steps = [
  {
    n: "01",
    icon: Store,
    title: "Open a store with the number you already answer",
    body: "Business name, city, WhatsApp number. No app to install, no card details, no domain and no developer. Bizz publishes the store at its own address in under a minute.",
  },
  {
    n: "02",
    icon: Smartphone,
    title: "List each item once",
    body: "A photo, a name, a price, and an honest condition note. The listing stays live until the seller changes it, and it gets a web address that does not expire — which is the entire difference from a Status.",
  },
  {
    n: "03",
    icon: MessageCircle,
    title: "Share one link, answer on WhatsApp",
    body: "One link in a bio or a Status replaces twenty images. Buyers tap, and they land in the seller's chat with the item and the price already typed — so the first message is a real enquiry, not a question.",
  },
] as const;

const limits = [
  {
    title: "It never touches the money",
    body: "No cart, no checkout, no payment integration, no escrow. Transfer, cash on delivery or pickup are agreed in the chat, exactly as they are today. Bizz therefore also cannot refund a payment — and says so plainly on its own buying-safety page.",
  },
  {
    title: "It never reads the conversation",
    body: "The order button does not link straight to WhatsApp. It links to a one-time signed address on the site that records the click and then redirects with the message pre-written; tampering with the signature 404s instead of opening somebody else's chat.",
  },
  {
    title: "It never takes a percentage",
    body: "There is no commission because there is no checkout. Optional plans and optional product boosts are flat monthly or one-off fees, never a cut of anything sold.",
  },
  {
    title: "It never owns the customers",
    body: "Buyers message the seller's number directly. There is no in-app inbox that would let anyone — including the platform — insert itself between a vendor and a repeat customer.",
  },
] as const;

const faqs = [
  {
    q: "Do I need a website, a domain or a developer?",
    a: "No. Sign in with an emailed link, open a store with a business name, city and WhatsApp number, and the shop is published at its own address. There is nothing to install and nothing to host.",
  },
  {
    q: "How do buyers pay me?",
    a: "However they pay you now. The button opens a WhatsApp chat with your number and the message pre-written; payment and delivery are agreed between the two of you. Bizz has no checkout and holds no money.",
  },
  {
    q: "What happens when something sells out?",
    a: "Mark it sold out and it stays on the shelf with an “Ask about restock” button instead of disappearing. Buyers keep asking, and a hidden item cannot be found on Google either. Restock or archive it from the same screen.",
  },
  {
    q: "Somebody listed something against the rules. What happens?",
    a: "Report it from the listing — no account needed. A report commits Bizz to a first human look within 24 hours. A listing that breaks the merchant rules is hidden while the seller is told why, and hiding is reversible by design.",
  },
  {
    q: "Is there an app?",
    a: "Yes. Bizz has a native Android app (Kotlin, Jetpack Compose) that talks to the same API as the website. Shoppers browse, search and reach vendors on WhatsApp; vendors sign in, publish products and see their view and hand-off counts. The website remains the source of truth for everything public.",
  },
] as const;

const factRows = [
  ["What it is", "A permanent, searchable storefront for WhatsApp sellers"],
  ["Who it is for", "Vendors selling through Status and DMs; buyers who do not want an app"],
  ["What it costs", "Free during launch — no listing fee, no subscription, no commission"],
  ["Where payment happens", "In the buyer's own WhatsApp chat with the seller. Never on Bizz"],
  ["What it runs on", "React Router 8 on a Cloudflare Worker; D1 for data, R2 for photos"],
  ["Also available as", "A native Android app (package ng.name.bizz) on the same API"],
  [
    "Live today",
    "15 stores and 39 listings, mostly Port Harcourt and Enugu, at the time of writing",
  ],
] as const;

function Figure({
  src,
  alt,
  caption,
  className,
}: {
  src: string;
  alt: string;
  caption: string;
  className?: string;
}) {
  return (
    <figure className={className}>
      <div className="border-border overflow-hidden rounded-2xl border">
        <Image
          src={src}
          alt={alt}
          width={1280}
          height={800}
          sizes="(max-width: 768px) 100vw, 720px"
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>
      <figcaption className="text-muted-foreground mt-3 text-sm leading-relaxed">
        <span className="text-foreground/70 font-medium">Illustration, not a photograph.</span>{" "}
        {caption}
      </figcaption>
    </figure>
  );
}

function BizzPage() {
  return (
    <PageShell>
      {/* Hero */}
      <section className="border-border relative overflow-hidden border-b">
        <div className="container-page py-14 md:py-20">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <Eyebrow>CEA product · Bizz</Eyebrow>
              <h1 className="font-display mt-5 text-4xl leading-[1.02] font-semibold tracking-[-0.035em] text-balance sm:text-5xl lg:text-[3.4rem]">
                The product listed once and{" "}
                <span className="font-serif font-normal italic">found for months</span>.
              </h1>
              <p className="text-foreground/80 mt-5 max-w-xl text-lg leading-relaxed">
                Bizz gives every WhatsApp vendor a permanent, searchable shop with its own address.
                Checkout stays where it has always been — the chat you already answer.
              </p>

              <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row">
                <a
                  href={BIZZ_URL}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex min-h-[48px] items-center gap-2 rounded-full px-7 text-sm font-bold transition-colors"
                >
                  Visit bizz.name.ng
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
                <a
                  href={`${BIZZ_URL}/how-it-works`}
                  className="border-border hover:bg-muted inline-flex min-h-[48px] items-center gap-2 rounded-full border px-7 text-sm font-semibold transition-colors"
                >
                  How it works
                </a>
              </div>

              <p className="text-muted-foreground mt-5 text-xs leading-relaxed">
                Bizz is built and operated by Cyber Elias Academy Ltd (RC 8413776). The links on
                this page go straight to the live product — they are not affiliate links and nothing
                is paid for a click.
              </p>
            </div>

            <div className="border-border bg-card relative overflow-hidden rounded-3xl border p-6 sm:p-8">
              <Image
                src="/images/bizz/bizz-logo.png"
                alt="The Bizz logo: an orange shopping bag with a stylised B, beside the wordmark Bizz"
                width={640}
                height={284}
                className="mx-auto w-full max-w-[320px]"
              />
              <dl className="mt-8 grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
                {factRows.slice(0, 4).map(([k, v]) => (
                  <div key={k} className="border-border border-t pt-3">
                    <dt className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
                      {k}
                    </dt>
                    <dd className="text-foreground mt-1 leading-snug">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Problem */}
      <section className="container-page py-14 md:py-20">
        <SectionHeading
          eyebrow="Why it exists"
          title="A Status is a shop that deletes itself every midnight"
          description="Nigerian selling through WhatsApp is not struggling for demand. It is struggling for memory. The catalogue expires, and with it every hour spent photographing and uploading."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {problems.map((p) => (
            <div key={p.title} className="border-border bg-card rounded-2xl border p-6">
              <span className="bg-primary/10 text-primary grid size-10 place-items-center rounded-xl">
                <p.icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="font-display mt-4 text-lg leading-snug font-semibold">{p.title}</h3>
              <p className="text-muted-foreground mt-2 text-sm leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>

        <div className="border-border my-12 overflow-x-auto rounded-2xl border">
          <table className="w-full border-collapse text-left text-sm">
            <caption className="text-muted-foreground bg-muted/30 border-border border-b px-5 py-3 text-left text-xs font-medium">
              WhatsApp Status compared with a Bizz store, as Bizz describes the difference
            </caption>
            <thead className="bg-muted/50 border-border border-b">
              <tr>
                <th scope="col" className="text-foreground px-5 py-3 font-semibold">
                  &nbsp;
                </th>
                <th scope="col" className="text-foreground px-5 py-3 font-semibold">
                  WhatsApp Status
                </th>
                <th scope="col" className="text-foreground px-5 py-3 font-semibold">
                  A Bizz store
                </th>
              </tr>
            </thead>
            <tbody className="divide-border divide-y">
              {[
                ["Lifespan of a post", "24 hours", "Permanent"],
                ["Who can see it", "Saved contacts only", "Anyone on the internet"],
                ["Daily effort", "Repost everything", "Nothing, or one new item"],
                ["Found on Google", "No", "Yes"],
                ["Searchable by buyers", "No", "Yes"],
                ["One link for a bio", "No", "Yes"],
              ].map((row) => (
                <tr key={row[0]} className="bg-card">
                  <td className="text-foreground px-5 py-3 font-medium">{row[0]}</td>
                  <td className="text-muted-foreground px-5 py-3">{row[1]}</td>
                  <td className="text-foreground px-5 py-3">{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Figure
          src="/images/bizz/catalogue-flatlay.jpg"
          alt="A flat-lay of six catalogue items on a grey surface: folded Ankara fabric, a glass perfume bottle, white sneakers, a woven tote bag, hoop earrings and a jar of shea butter"
          caption="The discipline Bizz is really selling is the flat lay: one item, one frame, a price you will actually charge. Generated imagery, used to depict a catalogue rather than any real vendor's stock."
        />
      </section>

      {/* How it works */}
      <section className="bg-muted/30 border-border border-y">
        <div className="container-page py-14 md:py-20">
          <SectionHeading
            eyebrow="For vendors"
            title="Three steps and no capital"
            description="There is no inventory to buy and nothing to host. The only cost is the hour it takes to photograph what is already on the shelf."
          />
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {steps.map((s) => (
              <li key={s.n} className="border-border bg-card relative rounded-2xl border p-6">
                <span className="font-mono text-muted-foreground text-xs font-semibold tracking-widest">
                  {s.n}
                </span>
                <span className="bg-primary/10 text-primary mt-3 grid size-10 place-items-center rounded-xl">
                  <s.icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="font-display mt-4 text-lg leading-snug font-semibold">{s.title}</h3>
                <p className="text-muted-foreground mt-2 text-sm leading-relaxed">{s.body}</p>
              </li>
            ))}
          </ol>

          <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:items-center">
            <Figure
              src="/images/bizz/vendor-phone.jpg"
              alt="A vendor standing behind a market stall photographing an item with a phone"
              caption="What the first step actually looks like: the phone photographs the stock that is already on the table. Generated imagery — not a photograph of a named merchant."
            />
            <div>
              <Eyebrow>For buyers</Eyebrow>
              <h3 className="font-display mt-4 text-2xl font-semibold tracking-tight">
                No account, no app, no cart
              </h3>
              <ul className="text-foreground/80 mt-5 space-y-4 text-sm leading-relaxed">
                <li className="border-border border-l-2 pl-4">
                  <strong className="text-foreground">Search or browse the market.</strong> Filter
                  by category, city or price. Every listing is published by a vendor with a real
                  WhatsApp number.
                </li>
                <li className="border-border border-l-2 pl-4">
                  <strong className="text-foreground">Tap “Order on WhatsApp”.</strong> The message
                  is already written with the item and the price, so the awkward “is this still
                  available?” never happens.
                </li>
                <li className="border-border border-l-2 pl-4">
                  <strong className="text-foreground">Agree payment and delivery in chat.</strong>{" "}
                  Transfer, cash on delivery, pickup — however you and the vendor already do it.
                </li>
              </ul>
              <p className="text-muted-foreground mt-6 text-xs leading-relaxed">
                Read Bizz&rsquo;s own{" "}
                <a href={`${BIZZ_URL}/buyer-safety`} className="text-foreground underline">
                  buying-safely guide
                </a>{" "}
                before sending money to anyone you have not dealt with. Because Bizz takes no part
                in the payment, it also cannot get your money back.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Limits */}
      <section className="container-page py-14 md:py-20">
        <SectionHeading
          eyebrow="What it deliberately does not do"
          title="A marketplace that asks for a WhatsApp number is asking for a lot"
          description="So the limits matter as much as the features. Each of these is a description of the code, not an intention."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {limits.map((l) => (
            <div key={l.title} className="border-border bg-card rounded-2xl border p-6">
              <ShieldAlert className="text-muted-foreground size-5" aria-hidden="true" />
              <h3 className="font-display mt-3 text-lg leading-snug font-semibold">{l.title}</h3>
              <p className="text-muted-foreground mt-2 text-sm leading-relaxed">{l.body}</p>
            </div>
          ))}
        </div>

        <div className="border-border bg-muted/30 mt-10 rounded-2xl border p-6 sm:p-8">
          <div className="flex flex-wrap items-start gap-4">
            <ShieldAlert className="text-foreground mt-0.5 size-6 shrink-0" aria-hidden="true" />
            <div className="min-w-[240px] flex-1">
              <h3 className="font-display text-lg font-semibold">The honest limitation</h3>
              <p className="text-foreground/80 mt-2 text-sm leading-relaxed">
                Because Bizz never holds money, it cannot verify that a seller shipped anything and
                has no leverage beyond removing them from the market. What it can do is hide a
                listing, suspend a store and keep the record of why — and it commits to a first
                human look at any report within 24 hours. Bizz calls itself a shop window and a
                phone book, not a bank, a courier or a court, and that framing is more useful to a
                buyer than a badge that says &ldquo;verified&rdquo;.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Technical / build credibility */}
      <section className="bg-muted/30 border-border border-y">
        <div className="container-page py-14 md:py-20">
          <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center">
            <div>
              <Eyebrow>How it was built</Eyebrow>
              <h2 className="font-display mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
                The engineering is part of the pitch
              </h2>
              <p className="text-foreground/80 mt-4 text-sm leading-relaxed">
                Bizz is not a template with a WhatsApp button stuck on it. The public pages are
                server-rendered so a product page is indexable the minute it is published, the
                catalogue sits in SQLite behind a full-text search index, and the Android app is a
                second client of the same API rather than a wrapper around the website. It is the
                same stack discipline CEA teaches — which is why it is worth looking at as a product
                and not only as a shop.
              </p>
              <dl className="mt-6 grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
                {factRows.slice(4).map(([k, v]) => (
                  <div key={k} className="border-border border-t pt-3">
                    <dt className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
                      {k}
                    </dt>
                    <dd className="text-foreground mt-1 leading-snug">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <Figure
              src="/images/bizz/buyer-browsing.jpg"
              alt="A man looking at a phone under a shop awning on a Nigerian street at golden hour"
              caption="Bizz is designed for a mid-range Android phone on a metered connection: server-rendered pages, no tracking pixels, and no third-party script between the reader and the price."
            />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="container-page py-14 md:py-20">
        <SectionHeading eyebrow="Questions" title="The questions sellers ask first" />
        <div className="border-border mt-8 divide-y rounded-2xl border">
          {faqs.map((f) => (
            <details key={f.q} className="group px-5 py-4 sm:px-6">
              <summary className="text-foreground flex cursor-pointer list-none items-start justify-between gap-4 text-sm font-semibold">
                {f.q}
                <span
                  className="text-muted-foreground mt-0.5 shrink-0 text-lg leading-none transition-transform group-open:rotate-45"
                  aria-hidden="true"
                >
                  +
                </span>
              </summary>
              <p className="text-muted-foreground mt-3 text-sm leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>

        <div className="border-border bg-card mt-10 rounded-2xl border p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-3">
            <BadgeCheck className="text-primary size-5" aria-hidden="true" />
            <h3 className="font-display text-lg font-semibold">Start with one item</h3>
          </div>
          <p className="text-muted-foreground mt-2 max-w-2xl text-sm leading-relaxed">
            The whole premise is that one listing is worth more than twenty Status images, because a
            listing still exists tomorrow. If you sell anything at all on WhatsApp, the cheapest
            test is to list the single item you are asked about most.
          </p>
          <a
            href={BIZZ_URL}
            className="bg-primary text-primary-foreground hover:bg-primary/90 mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-full px-6 text-sm font-bold transition-colors"
          >
            Open bizz.name.ng
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      <CTASection
        title="We build the tools we teach"
        description="Bizz is a Cyber Elias Academy product — designed, engineered and operated by the same team that runs the academy in Port Harcourt. If you want software like this for your own business, that is what the Digital Solutions studio does."
        primary={{ label: "Talk to the studio", to: "/services" }}
        secondary={{ label: "Request a solution", to: "/request-project" }}
      />
    </PageShell>
  );
}
