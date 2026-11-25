import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { ContactSection } from "@/components/site/ContactSection";
import { business } from "@/content/site";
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
      <section className="px-5 pb-24 lg:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-md border border-border">
          <iframe title="Map showing Thazhava, Kollam" src="https://www.google.com/maps?q=Ambalamukku%2C%20Thazhava%2C%20Kollam%2C%20Kerala&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-[380px] w-full grayscale-[30%]" />
        </div>
        <p className="mx-auto mt-3 max-w-7xl text-sm text-muted-foreground">
          <a href={business.maps} target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">Get directions on Google Maps</a>
        </p>
      </section>
    </>
  );
}
