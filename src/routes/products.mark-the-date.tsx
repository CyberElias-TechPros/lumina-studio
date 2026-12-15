import { ProductProfile, type ProductProfileData } from "@/components/marketing/product-profile";
import { createFileRoute } from "@/lib/next-compat/route-definition";
import { getPageHead } from "@/lib/seo";

export const Route = createFileRoute("/products/mark-the-date")({
  head: () =>
    getPageHead({
      title: "Mark The Date — Personal reminders and observances",
      description: "Mark The Date brings together personal occasions and public observances.",
      path: "/products/mark-the-date",
    }),
  component: ProductPage,
});

const product: ProductProfileData = {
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
