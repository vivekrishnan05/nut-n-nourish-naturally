import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { navLinks, business } from "@/content/site";
import { btn } from "./Buttons";
import { cn } from "@/lib/utils";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <div className="bg-primary text-primary-foreground">
        <p className="mx-auto max-w-7xl px-5 py-2 text-center text-[11px] tracking-[0.22em] uppercase">
          Discover a better way to snack <span className="mx-2 text-gold">·</span> Nourish Better. Live Better.
        </p>
      </div>
      <header className={cn("sticky top-0 z-40 transition-all duration-300", scrolled ? "bg-background/90 backdrop-blur-md shadow-[0_1px_0_var(--border)]" : "bg-background")}>
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-5 py-3 lg:px-8">
          <Link to="/" aria-label="Nut-N-Nuts home" onClick={() => setOpen(false)}><Logo /></Link>
          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex items-center gap-7">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} activeOptions={{ exact: true }} className="group relative py-2 text-[13px] font-medium text-foreground/75 transition-colors hover:text-primary data-[status=active]:text-primary">
                    {l.label}
                    <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full group-data-[status=active]:w-full" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <Link to="/contact" className={cn(btn.primary, "hidden px-5 py-2.5 sm:inline-flex min-h-10")}>Enquire Now</Link>
            <button type="button" className="inline-flex h-11 w-11 items-center justify-center rounded-full text-primary hover:bg-secondary xl:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen((v) => !v)}>
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        <div id="mobile-nav" className={cn("absolute inset-x-0 top-full h-[100dvh] overflow-y-auto bg-background transition-opacity duration-300 xl:hidden", open ? "visible opacity-100" : "invisible opacity-0")}>
          <nav aria-label="Mobile" className="flex h-full flex-col px-6 pb-32 pt-6">
            <ul className="divide-y divide-border">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} activeOptions={{ exact: true }} onClick={() => setOpen(false)} className="flex items-center justify-between py-4 font-display text-2xl font-semibold text-primary data-[status=active]:text-gold">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3">
              <Link to="/contact" onClick={() => setOpen(false)} className={btn.primary}>Enquire Now</Link>
              <a href={business.phoneHref} className={btn.outline}><Phone className="h-4 w-4" />{business.phoneDisplay}</a>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}
