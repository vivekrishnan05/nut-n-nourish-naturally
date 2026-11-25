import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Intro, Purpose, Philosophy, WhyUs, ClosingCTA } from "@/components/site/Sections";
import { images } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () => seo("/about", "Our Story | Nut-N-Nuts, Thazhava, Kollam", "Learn about Nut-N-Nuts — a wellness brand from Kollam, Kerala, making healthy living simple, enjoyable and accessible."),
  component: () => (
    <>
      <PageHero eyebrow="Our story" title={<>Small choices.<br />Healthier lives.</>} text="Making healthy living simple, enjoyable, and accessible — from our home in Thazhava, Kollam." image={images.lifestyle} alt="Family sharing mixed nuts at breakfast" />
      <Purpose />
      <Intro />
      <Philosophy />
      <WhyUs />
      <ClosingCTA />
    </>
  ),
});
