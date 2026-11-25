import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Business, ImportExport } from "@/components/site/Sections";
import { ContactSection } from "@/components/site/ContactSection";
import { images } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/business")({
  head: () => seo("/business", "Bulk Supply, Wholesale & Import/Export | Nut-N-Nuts Kollam", "Wholesale cashews and dry fruits bulk supply enquiries in Kollam, Kerala. Nut-N-Nuts welcomes distribution, sourcing, import and export enquiries."),
  component: () => (
    <>
      <PageHero eyebrow="Business opportunities" title={<>Let's grow together.</>} text="Open to retailers, wholesalers, distributors, food businesses and trade partners." image={images.snacks} alt="Mixed nuts and healthy snacks" />
      <Business />
      <ImportExport />
      <ContactSection defaultType="Business Partnership" />
    </>
  ),
});
