import {
  ArrowUpRight,
  BadgeCheck,
  Bell,
  CalendarCheck,
  Camera,
  Clock,
  Gift,
  Globe,
  Heart,
  Layers,
  ListChecks,
  Lock,
  MessageCircle,
  QrCode,
  Rocket,
  ScanLine,
  Search,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Store,
  TrendingUp,
  Users,
  Wallet,
  WifiOff,
  Zap,
} from "lucide-react";
import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import { createFileRoute } from "@/lib/next-compat/route-definition";
import { CTASection, Eyebrow, PageShell, SectionHeading } from "@/components/marketing/shell";
import { getPageHead } from "@/lib/seo";

/**
 * Bizz product page.
 *
 * Three things about this page are deliberate and should not be "tidied" later:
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
 *
 * 3. The feature descriptions below are the product team's claims about shipped
 *    software, restated in plain language. Two of them are deliberately weaker
 *    than the marketing deck: structured data and IndexNow give search engines
 *    what they need to index a listing, so the page says that rather than
 *    promising a ranking; and the Android app is described as the app, with the
 *    web storefront carrying iPhone users, because there is no iOS build. Where
 *    the deck and the code disagree, the code is what gets described.
 */

const BIZZ_URL = "https://bizz.name.ng";

type Feature = {
  icon: LucideIcon;
  title: string;
  body: string;
};

export const Route = createFileRoute("/bizz")({
  head: () =>
    getPageHead({
      title: "Bizz — permanent online shops for WhatsApp sellers in Nigeria",
      description:
        "A permanent, searchable shop for WhatsApp sellers: its own address, 0% commission, and orders that arrive already itemised in the chat. No install.",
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
            "A marketplace that gives WhatsApp vendors a permanent, searchable storefront with its own address. Listings are indexable, checkout stays in the seller's WhatsApp chat, and the platform takes no commission on a sale.",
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
                text: "Bizz offers a free Starter plan and takes no commission on a sale. Optional paid plans and listing boosts are separate from the price agreed with a buyer.",
              },
            },
            {
              "@type": "Question",
              name: "Does Bizz handle payment or delivery?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "No. There is no cart, no checkout and no escrow. Buyer and seller agree transfer, cash on delivery or pickup in their own WhatsApp chat. Bizz cannot refund a payment or arbitrate a dispute, and says so plainly on its own buying-safety page.",
              },
            },
            {
              "@type": "Question",
              name: "What does a vendor need to start selling on Bizz?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "A WhatsApp number and a way to sign in. A store is opened in under a minute with a business name, city and the number the seller already answers; the city is detected automatically. Nothing is installed, nothing is hosted, and no card details are taken.",
              },
            },
            {
              "@type": "Question",
              name: "Can a buyer order several items at once?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. Buyers add several listings to an inquiry basket and send them as one itemised WhatsApp message with a subtotal, so a five-item enquiry arrives as one message rather than five conversations.",
              },
            },
            {
              "@type": "Question",
              name: "Is there an app?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "There is a native Android app on Google Play and the Samsung Galaxy Store, with home-screen widgets, biometric lock and offline drafts. iPhone users use the web storefront, which needs no install and works in any mobile browser.",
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
    body: "Business name, city, WhatsApp number. The city is detected automatically, and the store is published at its own address in under a minute. No app to install, no card details, no domain and no developer.",
  },
  {
    n: "02",
    icon: Smartphone,
    title: "List once, in the shape of what you sell",
    body: "Physical goods, vehicles, property, services and job vacancies each get their own fields — mileage, bedrooms, employment type. Every photo is converted and compressed into three WebP sizes, so the page opens on a slow connection.",
  },
  {
    n: "03",
    icon: MessageCircle,
    title: "Share one link, answer on WhatsApp",
    body: "One link in a bio or a Status replaces twenty images. Buyers tap, and the enquiry lands in your chat already itemised — with the items, quantities and a subtotal written out, so the first message is a real order.",
  },
] as const;

const vendorFeatures: readonly Feature[] = [
  {
    icon: Zap,
    title: "A shop in under a minute",
    body: "Store creation is a single form: name, city, WhatsApp number. Location setup is automatic and the storefront is live immediately, with no build step and nothing to host.",
  },
  {
    icon: MessageCircle,
    title: "Orders land in your inbox",
    body: "Buyers tap through to WhatsApp. Bizz never holds the money and never inserts a middleman, so a sale stays a conversation between two people — with 0% commission taken.",
  },
  {
    icon: ListChecks,
    title: "An inquiry basket, not five chats",
    body: "Shoppers bundle several items into one itemised WhatsApp message with automatic subtotals. The vendor reads one message instead of reconstructing an order from a thread.",
  },
  {
    icon: Layers,
    title: "Photos optimised once, served small",
    body: "Every upload is converted and compressed into WebP at three sizes — thumb, medium and large — so a catalogue page loads in under a second on a mid-range phone on mobile data.",
  },
  {
    icon: Store,
    title: "Five kinds of catalogue",
    body: "Physical goods, vehicles, real estate, services and job vacancies, each with category-specific specifications: mileage and year for cars, bedrooms and land size for property, employment type for jobs.",
  },
  {
    icon: Clock,
    title: "Opening hours and trade terms",
    body: "Seller-verified opening hours, delivery fees and trade policies sit on the store itself, which removes most of the repetitive questions a seller answers every day.",
  },
  {
    icon: TrendingUp,
    title: "Numbers instead of guesses",
    body: "A merchant dashboard shows live product views, WhatsApp enquiry clicks, active inventory and a 14-day lead trend, so a seller can tell which listing is being looked at and which one is dead weight.",
  },
  {
    icon: WifiOff,
    title: "Drafts that survive the network",
    body: "An unfinished listing is saved to the device as a local draft. A dropped connection, a dead battery or a call in the middle of adding a product no longer costs the work.",
  },
];

const buyerFeatures: readonly Feature[] = [
  {
    icon: Search,
    title: "Search that knows where you are",
    body: "Full-text search across a city or a country, filtered by category, price range and stock availability — so a buyer can look for what is actually available nearby rather than what shipped abroad.",
  },
  {
    icon: Globe,
    title: "Ten currencies, one catalogue",
    body: "Prices display in naira, dollars, euros, pounds, cedis, shillings, rand, Canadian dollars, dirhams or CFA francs, converted at live exchange rates, so a diaspora buyer is not doing arithmetic in their head.",
  },
  {
    icon: Heart,
    title: "Favourites that work offline",
    body: "Saving an item is one tap and the list is kept on the device, so a shortlist survives a dead connection — which is the normal state of a connection in the middle of a market.",
  },
  {
    icon: QrCode,
    title: "A store code you can scan",
    body: "Every store has a QR code that can be printed on packaging, a receipt or an Instagram story. The link is stable, so the code never has to be reprinted when the catalogue changes.",
  },
  {
    icon: ShieldCheck,
    title: "Verified badges and safety guidance",
    body: "Verified store badges are shown where they exist, alongside a plain-language buying-safety guide. Because Bizz takes no part in the payment, the guide is the honest substitute for an escrow promise.",
  },
];

const aiFeatures: readonly Feature[] = [
  {
    icon: Sparkles,
    title: "A listing written from a photo",
    body: "The copy assistant turns a photograph or a few rough notes into a product title, a description and suggested search tags — a starting draft the seller edits, not a replacement for their judgement.",
  },
  {
    icon: ScanLine,
    title: "Enough product label, carefully read",
    body: "The camera can read a physical label — specifications, an ingredient list, a model number — and pull those details into the listing, which is faster than retyping a box.",
  },
  {
    icon: Globe,
    title: "Built to be indexed, not guessed at",
    body: "Each store page carries Schema.org structured data, an Open Graph card for sharing and a generated sitemap, which is what search engines and social previews need in order to display a listing properly.",
  },
  {
    icon: Zap,
    title: "IndexNow on publish",
    body: "Publishing or editing a listing pings Bing, Yandex and Naver through IndexNow, so a new item is submitted for indexing the moment it goes live instead of waiting to be crawled.",
  },
];

const pointsFeatures: readonly Feature[] = [
  {
    icon: CalendarCheck,
    title: "Daily check-in",
    body: "Opening the app earns 10 points a day. It is a small reward for the habit of tending the catalogue, which is the habit that actually keeps a store selling.",
  },
  {
    icon: Gift,
    title: "Watch an ad, fund a promotion",
    body: "A short video ad earns 15 points. Points stack toward a boost, so promotion is paid for with attention rather than with the working capital a small seller does not have.",
  },
  {
    icon: Rocket,
    title: "Boosts and city pins",
    body: "Points — or a one-off Paystack payment — float a listing to the top of the home and search feeds, or pin it to a city. Paid placement is labelled, and it is a fee for visibility, never a cut of a sale.",
  },
  {
    icon: Users,
    title: "Referrals",
    body: "A personal referral code earns 50 points when a friend opens a store. The reward is for a store that gets opened, not for a download that gets forgotten.",
  },
];

const securityFeatures: readonly Feature[] = [
  {
    icon: Lock,
    title: "Biometric lock on the vendor tools",
    body: "Adding inventory, editing store details and starting a boost can sit behind fingerprint or face unlock. A phone handed to a customer to look at photographs is not a phone handed the shop.",
  },
  {
    icon: Wallet,
    title: "Four ways in, none of them a weak password",
    body: "Email magic links, Firebase email links, email and password, or Google sign-in. Someone who signs in once a week does not have to invent and remember a password to keep a shop.",
  },
  {
    icon: Bell,
    title: "Push when a buyer enquires",
    body: "Firebase Cloud Messaging delivers an alert the moment someone enquires, with background polling every 15 minutes as the safety net for devices that throttle push.",
  },
  {
    icon: ShieldCheck,
    title: "Privacy by default, NDPA-aligned",
    body: "No invasive tracking cookies, no selling of user data, and sessions expire after 30 days with the token stored in the device keystore. What a vendor sees is their own numbers — not other vendors' buyers.",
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
    body: "There is no commission because there is no checkout. A boost is a flat, optional, one-off payment or a points redemption, and it buys placement — not a share of anything sold.",
  },
  {
    title: "It never owns the customers",
    body: "Buyers message the seller's number directly. There is no in-app inbox that would let anyone — including the platform — insert itself between a vendor and a repeat customer.",
  },
] as const;

const faqs = [
  {
    q: "Do I need a website, a domain or a developer?",
    a: "No. Sign in with an emailed link, open a store with a business name, city and WhatsApp number, and the shop is published at its own address in under a minute. The city is detected automatically. There is nothing to install and nothing to host.",
  },
  {
    q: "How do buyers pay me?",
    a: "However they pay you now. The button opens a WhatsApp chat with your number and the message pre-written; payment and delivery are agreed between the two of you. Bizz has no checkout and holds no money, which is also why it cannot refund one.",
  },
  {
    q: "Does Bizz take a commission?",
    a: "No. Listing is free during launch and there is no percentage on a sale. Optional promotion — floating a listing to the top of a feed — is paid for with points earned in the app or a one-off Paystack payment, and it is labelled as a boost.",
  },
  {
    q: "Can one message contain several items?",
    a: "Yes. Buyers add products to an inquiry basket and send the whole list as one itemised WhatsApp message with a subtotal, so a five-item order arrives as one message with the maths already done.",
  },
  {
    q: "What can I list?",
    a: "Physical goods, vehicles, real estate, services and job vacancies. Each catalogue type carries its own fields — mileage and year for a car, bedrooms and size for property, employment type for a vacancy — so a buyer can filter on what actually matters.",
  },
  {
    q: "Is there an iPhone app?",
    a: "The storefront works in any mobile browser, iPhone or Android, and needs no install. The native app — with home-screen widgets, biometric lock and offline drafts — is Android, available on Google Play and the Samsung Galaxy Store.",
  },
  {
    q: "What do the AI tools actually do?",
    a: "They draft. The copy assistant turns photographs or rough notes into a suggested title, description and tags; the camera reads a product label for specifications. The seller reviews and edits before anything is published, and nothing is auto-published on their behalf.",
  },
  {
    q: "Will my store show up on Google?",
    a: "Store and listing pages are server-rendered with Schema.org structured data, Open Graph cards and a generated sitemap, and publishing pings IndexNow so Bing, Yandex and Naver are told immediately. That is what it takes to be indexed and displayed properly; nobody can promise a position, and Bizz does not.",
  },
  {
    q: "What happens when something sells out?",
    a: "Mark it sold out and it stays on the shelf with an “Ask about restock” button instead of disappearing. Buyers keep asking, and a hidden item cannot be found on Google either. Restock or archive it from the same screen.",
  },
  {
    q: "Somebody listed something against the rules. What happens?",
    a: "Report it from the listing — no account needed. A report commits Bizz to a first human look within 24 hours. A listing that breaks the merchant rules is hidden while the seller is told why, and hiding is reversible by design.",
  },
] as const;

const factRows = [
  ["What it is", "A permanent, searchable storefront for WhatsApp sellers"],
  ["Who it is for", "Vendors selling through Status and DMs; buyers who do not want an app"],
  ["What it costs", "Free to list during launch. Boosts are optional, paid by points or Paystack"],
  ["Where payment happens", "In the buyer's own WhatsApp chat with the seller. Never on Bizz"],
  ["What it runs on", "React Router 8 on a Cloudflare Worker; D1 for data, R2 for photos"],
  [
    "Also available as",
    "A native Android app (package ng.name.bizz) on Google Play and Galaxy Store",
  ],
  ["Search visibility", "Schema.org JSON-LD, Open Graph cards, sitemap.xml, IndexNow pings"],
  ["Accounts and privacy", "Four sign-in routes, biometric lock, NDPA-aligned data handling"],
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
      <div className="border-border overflow-hidden rounded-xl border">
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

function FeatureCard({ icon: Icon, title, body }: Feature) {
  return (
    <div className="border-border bg-card h-full rounded-xl border p-6">
      <span className="bg-primary/10 text-primary grid size-10 place-items-center rounded-xl">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <h3 className="font-display mt-4 text-lg leading-snug font-semibold">{title}</h3>
      <p className="text-muted-foreground mt-2 text-sm leading-relaxed">{body}</p>
    </div>
  );
}

/** Two columns on tablets, three only where the cards have room to breathe. */
function FeatureGrid({ items }: { items: readonly Feature[] }) {
  return (
    <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {items.map((item) => (
        <FeatureCard key={item.title} {...item} />
      ))}
    </div>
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
              <a
                href="/products"
                className="text-muted-foreground mb-5 inline-block text-sm underline underline-offset-4"
              >
                All product profiles
              </a>
              <Eyebrow>CEA product · Bizz</Eyebrow>
              {/* `text-4xl` on the smallest screens is deliberate: at 320px the
                  longest word still fits, and the clamp-free size keeps the
                  first line from wrapping into three. */}
              <h1 className="font-display mt-5 text-[2rem] leading-[1.05] font-semibold tracking-[-0.035em] text-balance sm:text-5xl lg:text-[3.4rem]">
                List once, keep selling —{" "}
                <span className="font-serif font-normal italic">not every midnight</span>.
              </h1>
              <p className="text-foreground/80 mt-5 max-w-xl text-base leading-relaxed sm:text-lg">
                Bizz gives every WhatsApp vendor a permanent, searchable shop with its own address:
                catalogue, opening hours, delivery terms and stock. Buyers tap one button and land
                in your chat. How you get paid does not change.
              </p>

              <ul className="mt-6 flex flex-wrap gap-2 text-xs font-semibold">
                {[
                  "Free during launch",
                  "0% commission",
                  "No checkout, no escrow",
                  "Works without the app",
                ].map((chip) => (
                  <li
                    key={chip}
                    className="border-border bg-muted/50 text-foreground/80 rounded-full border px-3 py-1.5"
                  >
                    {chip}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-start">
                <a
                  href={BIZZ_URL}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-7 text-sm font-bold transition-colors"
                >
                  Visit bizz.name.ng
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
                <a
                  href={`${BIZZ_URL}/how-it-works`}
                  className="border-border hover:bg-muted inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border px-7 text-sm font-semibold transition-colors"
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

            <div className="border-border bg-card relative overflow-hidden rounded-xl border p-6 sm:p-8">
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
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {problems.map((p) => (
            <div key={p.title} className="border-border bg-card rounded-xl border p-6">
              <span className="bg-primary/10 text-primary grid size-10 place-items-center rounded-xl">
                <p.icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="font-display mt-4 text-lg leading-snug font-semibold">{p.title}</h3>
              <p className="text-muted-foreground mt-2 text-sm leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>

        <div className="border-border my-12 overflow-x-auto rounded-xl border">
          {/* `min-w` inside an overflow container: on a narrow phone the table
              scrolls sideways instead of crushing four columns into 90px each. */}
          <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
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
                ["Found on Google", "No", "Yes, with structured data"],
                ["Searchable by buyers", "No", "Yes, full text"],
                ["One link for a bio", "No", "Yes"],
                ["Several items in one enquiry", "Copy and paste", "Inquiry basket with subtotal"],
                ["Opening hours and delivery terms", "Somewhere in the chat", "On the store"],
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
              <li key={s.n} className="border-border bg-card relative rounded-xl border p-6">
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
                  by category, city, price or stock. Every listing is published by a vendor with a
                  real WhatsApp number.
                </li>
                <li className="border-border border-l-2 pl-4">
                  <strong className="text-foreground">Bundle the whole order.</strong> Add several
                  items to the inquiry basket and send one itemised message with a subtotal, instead
                  of five separate chats.
                </li>
                <li className="border-border border-l-2 pl-4">
                  <strong className="text-foreground">Agree payment and delivery in chat.</strong>{" "}
                  Transfer, cash on delivery, pickup — however you and the vendor already do it, in
                  the currency you prefer to see it in.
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

      {/* Vendor features */}
      <section className="container-page py-14 md:py-20">
        <SectionHeading
          eyebrow="What a vendor gets"
          title="A shop that does the remembering"
          description="The catalogue, the photographs, the opening hours and the numbers. Everything a Status cannot hold, kept somewhere that does not expire."
        />
        <FeatureGrid items={vendorFeatures} />
      </section>

      {/* Buyer features */}
      <section className="bg-muted/30 border-border border-y">
        <div className="container-page py-14 md:py-20">
          <SectionHeading
            eyebrow="What a shopper gets"
            title="Look locally, pay in the currency you think in"
            description="A buyer in Lagos looking for a bag, and a buyer in London buying for family in Enugu, should not need two different sites or a currency conversion app."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {buyerFeatures.map((item) => (
              <FeatureCard key={item.title} {...item} />
            ))}
          </div>
          <p className="text-muted-foreground mt-6 max-w-3xl text-sm leading-relaxed">
            Prices display in naira, US dollars, euros, pounds sterling, Ghanaian cedis, Kenyan
            shillings, South African rand, Canadian dollars, UAE dirhams and CFA francs, converted
            at live rates. The seller is still paid in the currency they quoted — the conversion is
            a reading aid, not a second price.
          </p>
        </div>
      </section>

      {/* AI + search */}
      <section className="container-page py-14 md:py-20">
        <SectionHeading
          eyebrow="AI and search"
          title="Tools that draft, and a site that gets indexed"
          description="Two different jobs: help the seller write the listing, then make sure a search engine can find it once it exists. Neither one is a substitute for a decent photograph and an honest price."
        />
        <FeatureGrid items={aiFeatures} />
        <div className="border-border bg-card mt-8 rounded-xl border p-6 sm:p-8">
          <div className="flex flex-wrap items-start gap-3">
            <ShieldAlert
              className="text-muted-foreground mt-0.5 size-5 shrink-0"
              aria-hidden="true"
            />
            <div className="min-w-0 flex-1">
              <h3 className="font-display text-lg font-semibold">What the AI will not do</h3>
              <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                It does not invent specifications it cannot see, it does not publish without a
                seller confirming, and it does not decide the price. A generated description that
                claims a fabric is cotton when the label says polyester is the seller&rsquo;s
                liability, not the model&rsquo;s — which is why the draft is a draft.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Points hub */}
      <section className="bg-muted/30 border-border border-y">
        <div className="container-page py-14 md:py-20">
          <SectionHeading
            eyebrow="Points hub"
            title="Promotion paid for with attention"
            description="A seller with stock but no advertising budget is the normal case, not the exception. Points turn a few minutes a day into placement."
          />
          <FeatureGrid items={pointsFeatures} />
        </div>
      </section>

      {/* Security */}
      <section className="container-page py-14 md:py-20">
        <SectionHeading
          eyebrow="Accounts and privacy"
          title="A marketplace that asks for a WhatsApp number is asking for a lot"
          description="So the lock on the door matters as much as the shop behind it. Each of these describes the code, not an intention."
        />
        <FeatureGrid items={securityFeatures} />
      </section>

      {/* Everywhere */}
      <section className="bg-muted/30 border-border border-y">
        <div className="container-page py-14 md:py-20">
          <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center">
            <div>
              <Eyebrow>Available everywhere it matters</Eyebrow>
              <h2 className="font-display mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
                The engineering is part of the pitch
              </h2>
              <p className="text-foreground/80 mt-4 text-sm leading-relaxed">
                Bizz is not a template with a WhatsApp button stuck on it. The public pages are
                server-rendered so a product page is indexable the minute it is published, the
                catalogue sits in SQLite behind a full-text search index, and the Android app is a
                second client of the same API rather than a wrapper around the website. The same
                stack discipline CEA teaches is what makes the storefront open quickly on a cheap
                phone.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="border-border bg-card rounded-xl border p-5">
                  <Smartphone className="text-primary size-5" aria-hidden="true" />
                  <h3 className="font-display mt-3 text-base font-semibold">Android app</h3>
                  <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed">
                    Google Play and the Samsung Galaxy Store. Home-screen widget, biometric lock and
                    offline drafts, built in Kotlin on the same API.
                  </p>
                </div>
                <div className="border-border bg-card rounded-xl border p-5">
                  <Globe className="text-primary size-5" aria-hidden="true" />
                  <h3 className="font-display mt-3 text-base font-semibold">Web storefront</h3>
                  <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed">
                    Edge-rendered on Cloudflare Workers, so it opens on a phone, a tablet or a
                    desktop with nothing installed — including iPhones.
                  </p>
                </div>
              </div>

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

      {/* Limits */}
      <section className="container-page py-14 md:py-20">
        <SectionHeading
          eyebrow="What it deliberately does not do"
          title="The limits are a feature, and they are written down"
          description="A storefront that holds no money cannot lose your money, and it also cannot get it back for you. Both halves of that sentence belong on the page."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {limits.map((l) => (
            <div key={l.title} className="border-border bg-card rounded-xl border p-6">
              <ShieldAlert className="text-muted-foreground size-5" aria-hidden="true" />
              <h3 className="font-display mt-3 text-lg leading-snug font-semibold">{l.title}</h3>
              <p className="text-muted-foreground mt-2 text-sm leading-relaxed">{l.body}</p>
            </div>
          ))}
        </div>

        <div className="border-border bg-muted/30 mt-10 rounded-xl border p-6 sm:p-8">
          <div className="flex flex-wrap items-start gap-4">
            <ShieldAlert className="text-foreground mt-0.5 size-6 shrink-0" aria-hidden="true" />
            <div className="min-w-0 flex-1">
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

      {/* FAQ */}
      <section className="bg-muted/30 border-border border-y">
        <div className="container-page py-14 md:py-20">
          <SectionHeading eyebrow="Questions" title="The questions sellers ask first" />
          <div className="border-border bg-card mt-8 divide-y rounded-xl border">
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
                <p className="text-muted-foreground mt-3 max-w-3xl text-sm leading-relaxed">
                  {f.a}
                </p>
              </details>
            ))}
          </div>

          <div className="border-border bg-card mt-10 rounded-xl border p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-3">
              <BadgeCheck className="text-primary size-5" aria-hidden="true" />
              <h3 className="font-display text-lg font-semibold">Start with one item</h3>
            </div>
            <p className="text-muted-foreground mt-2 max-w-2xl text-sm leading-relaxed">
              The whole premise is that one listing is worth more than twenty Status images, because
              a listing still exists tomorrow. There is nothing to buy, no stock to acquire and no
              card to enter — so the cheapest test is to list the single item you are asked about
              most, this afternoon, and see whether anyone finds it in a week.
            </p>
            <a
              href={BIZZ_URL}
              className="bg-primary text-primary-foreground hover:bg-primary/90 mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-full px-6 text-sm font-bold transition-colors"
            >
              Open bizz.name.ng
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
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
