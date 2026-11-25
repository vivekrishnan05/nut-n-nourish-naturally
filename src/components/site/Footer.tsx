import { Link } from "@tanstack/react-router";
import { Instagram, MapPin, Mail, Phone, MessageCircle } from "lucide-react";
import { Logo } from "./Logo";
import { business, categories, navLinks, waGeneral } from "@/content/site";
import { ExtLink } from "./Buttons";

export function Footer() {
  return (
    <footer className="grain bg-forest-deep text-primary-foreground">
      <div className="relative z-10 mx-auto max-w-7xl px-5 pb-10 pt-20 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo light />
            <p className="mt-5 font-display text-2xl text-gold">{business.tagline}</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-primary-foreground/70">
              A modern wellness and superfood brand from Kollam, Kerala — making healthy living simple, enjoyable and accessible.
            </p>
          </div>
          <div className="lg:col-span-2">
            <h3 className="eyebrow text-gold">Explore</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {navLinks.map((l) => <li key={l.to}><Link to={l.to} className="text-primary-foreground/75 hover:text-primary-foreground">{l.label}</Link></li>)}
            </ul>
          </div>
          <div className="lg:col-span-3">
            <h3 className="eyebrow text-gold">Products</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {categories.map((c) => <li key={c.title}><Link to="/products" className="text-primary-foreground/75 hover:text-primary-foreground">{c.title}</Link></li>)}
            </ul>
          </div>
          <div className="lg:col-span-3">
            <h3 className="eyebrow text-gold">Get in touch</h3>
            <ul className="mt-5 space-y-4 text-sm text-primary-foreground/80">
              <li><ExtLink href={business.maps} className="flex gap-3 hover:text-primary-foreground"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />{business.address}</ExtLink></li>
              <li><a href={business.phoneHref} className="flex gap-3 hover:text-primary-foreground"><Phone className="h-4 w-4 text-gold" />{business.phoneDisplay}</a></li>
              <li><ExtLink href={waGeneral} className="flex gap-3 hover:text-primary-foreground"><MessageCircle className="h-4 w-4 text-gold" />WhatsApp us</ExtLink></li>
              <li><a href={`mailto:${business.email}`} className="flex gap-3 break-all hover:text-primary-foreground"><Mail className="h-4 w-4 shrink-0 text-gold" />{business.email}</a></li>
              <li><ExtLink href={business.instagram} className="flex gap-3 hover:text-primary-foreground"><Instagram className="h-4 w-4 text-gold" />Instagram</ExtLink></li>
            </ul>
            <Link to="/business" className="mt-6 inline-block text-xs uppercase tracking-[0.2em] text-gold hover:underline">Business opportunities →</Link>
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-3 border-t border-primary-foreground/15 pt-6 text-xs text-primary-foreground/55 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Nut-N-Nuts. All rights reserved.</p>
          <p>Thazhava, Kollam, Kerala · www.nutnnuts.in</p>
        </div>
      </div>
    </footer>
  );
}
