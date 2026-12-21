import { ProductProfile, type ProductProfileData } from "@/components/marketing/product-profile";
import { createFileRoute } from "@/lib/next-compat/route-definition";
import { getPageHead } from "@/lib/seo";

export const Route = createFileRoute("/products/mark-the-date")({
  head: () =>
    getPageHead({
      title: "Mark The Date — Personal reminders and observances",
      description: "Mark The Date brings together personal occasions and public observances.",
      path: "/products/mark-the-date",
      noIndex: true,
    }),
  component: ProductPage,
});

const product: ProductProfileData = {
  artwork: "/images/products/profile-mark-the-date.svg",
  details: [
    {
      title: "A personal occasion calls for an action",
      body: "Dates worth remembering do not all need the same lead time. A same-day reminder can be enough for a message. An anniversary that involves booking travel needs an earlier prompt. Decide what you want to do first, then choose when you need to be reminded.",
    },
    {
      title: "An observance calls for a source",
      body: "The public overview distinguishes observance dates from your own occasions and says each observance includes a source and review date. That makes it possible to check where a date came from and whether it fits the country or community you are writing about.",
    },
    {
      title: "What to verify before depending on it",
      body: "For a critical deadline, verify how reminders are delivered and whether your setup receives them. For a public event, verify the date with the cited authority and confirm closures separately. A date appearing in an observance calendar does not make it a statutory holiday.",
    },
  ],
  example: {
    title: "Give an occasion enough lead time",
    body: "A reminder on the day works for sending a message, but it may be too late to arrange a visit. Choose an earlier reminder when you need time to plan. For a public observance, open the cited source if you’re using the date for an event or publication.",
  },
  questions: [
    {
      title: "Does every observance mean offices are closed?",
      body: "No. Check the relevant local holiday calendar or the organisation’s opening hours.",
    },
    {
      title: "What has been verified about notifications?",
      body: "The public overview describes reminders you can choose. It does not confirm the delivery channel.",
    },
  ],
  name: "Mark The Date",
  category: "Personal reminders and observances",
  headline: "Keep your important dates beside the world’s.",
  intro:
    "Mark The Date brings together personal occasions and public observances. Remember a birthday, anniversary or memorial on your own terms, or check the source behind a public observance.",
  audience:
    "People who need more notice than a day-of reminder, and readers who want to see where an observance date comes from.",
  steps: [
    {
      title: "Choose a personal date",
      body: "Keep a birthday, anniversary or memorial as a personal occasion rather than relying on a social feed to remind you.",
    },
    {
      title: "Decide how far ahead",
      body: "Choose a reminder that leaves time to act. Three days before a birthday, for example, leaves room to make a call or plan a visit.",
    },
    {
      title: "Check the observance source",
      body: "The public site describes observances across twenty countries, with a source and last-reviewed date for each.",
    },
  ],
  boundary:
    "An observance is not necessarily a public holiday or a day off work. The public overview does not establish how notifications are delivered; check the product before relying on it for a critical reminder.",
  links: [
    {
      label: "Visit Mark The Date",
      href: "https://mtd.name.ng/",
    },
  ],
};

function ProductPage() {
  return <ProductProfile product={product} />;
}
