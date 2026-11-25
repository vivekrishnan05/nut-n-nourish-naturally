import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { ContactSection } from "@/components/site/ContactSection";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  validateSearch: z.object({ type: z.string().optional() }),
  head: () => seo("/contact", "Contact Nut-N-Nuts | Thazhava, Kollam — Call or WhatsApp", "Contact Nut-N-Nuts in Ambalamukku, Thazhava, Kollam. Call or WhatsApp 8111822316, email nutsnuts3@gmail.com, or send an enquiry."),
  component: Contact,
});

function Contact() {
  const { type } = Route.useSearch();
  return (
    <>
      <ContactSection defaultType={type} />
    </>
  );
}
