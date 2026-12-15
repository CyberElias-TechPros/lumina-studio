import { ProductProfile, type ProductProfileData } from "@/components/marketing/product-profile";
import { createFileRoute } from "@/lib/next-compat/route-definition";
import { getPageHead } from "@/lib/seo";

export const Route = createFileRoute("/products/terapia")({
  head: () =>
    getPageHead({
      title: "Terapia — Coming soon",
      description: "Terapia has been announced as a cognitive behaviour testing project.",
      path: "/products/terapia",
      noIndex: true,
    }),
  component: ProductPage,
});

const product: ProductProfileData = {
  artwork: "/images/products/profile-terapia.svg",
  name: "Terapia",
  category: "Coming soon",
  headline: "A planned cognitive behaviour testing project.",
  intro:
    "Terapia has been announced as a cognitive behaviour testing project. Its public product details are not yet available to verify.",
  audience:
    "Readers looking for launch information. The intended audience, methods and eligibility have not been confirmed.",
  steps: [],
  boundary:
    "There is no verified assessment, sign-up or release date to share. This announcement is not a diagnosis, treatment recommendation or evidence of clinical validation.",
  links: [],
};

function ProductPage() {
  return <ProductProfile product={product} />;
}
