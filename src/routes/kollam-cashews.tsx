import { createFileRoute } from "@tanstack/react-router";
import { PageHero, CashewFeature, Business, ClosingCTA } from "@/components/site/Sections";
import { images } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/kollam-cashews")({
  head: () => seo("/kollam-cashews", "Premium Kollam Cashews | Cashew Enquiries — Nut-N-Nuts", "Premium cashews in Kollam, Kerala. Retail, wholesale and bulk cashew enquiries welcome at Nut-N-Nuts, Thazhava."),
  component: () => (
    <>
      <PageHero eyebrow="Premium Kollam cashews" title={<>Rooted in Kollam's cashew heritage.</>} text="Kerala's signature nut — for families, retailers, food businesses and bulk buyers." image={images.cashews} alt="Whole cashews on green linen" />
      <CashewFeature detailed />
      <Business />
      <ClosingCTA />
    </>
  ),
});
