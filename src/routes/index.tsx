import { createFileRoute } from "@tanstack/react-router";
import { Hero, StoreStory, Categories, CashewFeature, Philosophy, WhyUs, Purpose, Business, ImportExport, BrandExperience, ClosingCTA } from "@/components/site/Sections";
import { ContactSection } from "@/components/site/ContactSection";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => seo("/", "Nut-N-Nuts | Premium Dry Fruits, Nuts & Cashews in Kollam", "Premium wellness & superfood brand in Thazhava, Kollam. Cashews, almonds, pistachios, dates, seeds and healthy snacks — retail and bulk enquiries welcome."),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <Categories />
      <StoreStory />
      <CashewFeature />
      <Philosophy />
      <WhyUs />
      <Purpose />
      <Business />
      <ImportExport />
      <BrandExperience />
      <ClosingCTA />
      <ContactSection />
    </>
  );
}
