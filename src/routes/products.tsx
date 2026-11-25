import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Categories, CashewFeature, ClosingCTA } from "@/components/site/Sections";
import { images } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/products")({
  head: () => seo("/products", "Our Products | Nuts, Dry Fruits & Seeds — Nut-N-Nuts Kollam", "Explore cashews, almonds, pistachios, dates, raisins, seeds, superfoods and healthy snacks at Nut-N-Nuts, Kollam. Enquire for availability."),
  component: () => (
    <>
      <PageHero eyebrow="Our products" title={<>Discover nature's goodness.</>} text="A curated collection of wholesome favourites. Contact us directly for current availability and pricing." image={images.seeds} alt="Assorted seeds in ceramic bowls" />
      <Categories withHeading={false} />
      <CashewFeature />
      <ClosingCTA />
    </>
  ),
});
