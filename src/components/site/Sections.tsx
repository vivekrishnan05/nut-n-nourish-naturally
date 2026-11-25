import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, MapPin, Leaf, Sprout, ShieldCheck, Users, HeartHandshake, Sparkles, Package, Truck, Globe2, Handshake, Store, Building2, Ship, Warehouse } from "lucide-react";
import { Reveal } from "./Reveal";
import { btn, ExtLink } from "./Buttons";
import { business, categories, images, pillars, waBusiness, waCashew } from "@/content/site";
import { cn } from "@/lib/utils";

function Heading({ eyebrow, title, light, className }: { eyebrow: string; title: React.ReactNode; light?: boolean; className?: string }) {
  return (
    <div className={className}>
      <p className={cn("eyebrow flex items-center gap-3", light ? "text-gold" : "text-gold")}><span className="h-px w-8 bg-gold" />{eyebrow}</p>
      <h2 className={cn("mt-5 text-4xl font-semibold leading-[1.08] sm:text-5xl lg:text-[3.4rem]", light ? "text-primary-foreground" : "text-primary")}>{title}</h2>
    </div>
  );
}

/* ---------- HERO ---------- */
export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 pt-10 lg:grid-cols-12 lg:gap-6 lg:px-8 lg:pb-24 lg:pt-16">
        <div className="relative z-10 lg:col-span-6 lg:pr-6">
          <p className="eyebrow anim-rise flex items-center gap-3 text-gold"><span className="h-px w-8 bg-gold" />Premium Wellness &amp; Superfoods</p>
          <h1 className="anim-rise mt-6 text-[3.1rem] font-bold leading-[0.95] tracking-tight text-primary min-[400px]:text-[3.6rem] sm:text-7xl lg:text-[5.4rem] xl:text-[6rem]" style={{ animationDelay: "80ms" }}>
            Nourish Better.<br /><span className="text-gold">Live Better.</span>
          </h1>
          <p className="anim-rise mt-7 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg" style={{ animationDelay: "160ms" }}>
            Discover a thoughtfully curated world of nuts, dry fruits, seeds and everyday nutrition—made to inspire better choices, one bite at a time.
          </p>
          <div className="anim-rise mt-9 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "240ms" }}>
            <Link to="/products" className={btn.primary}>Explore Our Collection <ArrowRight className="h-4 w-4" /></Link>
            <a href="#our-story" className={btn.outline}>Discover Our Story</a>
          </div>
          <dl className="anim-rise mt-12 grid max-w-md grid-cols-3 gap-4 border-t border-border pt-6" style={{ animationDelay: "320ms" }}>
            {[["7", "Curated categories"], ["Kollam", "Cashew heritage"], ["B2B", "Bulk enquiries"]].map(([a, b]) => (
              <div key={b}><dt className="font-display text-2xl font-bold text-primary">{a}</dt><dd className="mt-1 text-[11px] uppercase tracking-wider text-muted-foreground">{b}</dd></div>
            ))}
          </dl>
        </div>
        <div className="relative lg:col-span-6">
          <div className="absolute -right-24 -top-10 hidden h-[115%] w-[70%] rounded-l-[200px] bg-primary lg:block" aria-hidden="true" />
          <div className="anim-zoom relative mx-auto aspect-[5/6] w-full max-w-[560px] overflow-hidden rounded-t-[999px] rounded-b-md shadow-2xl ring-1 ring-gold/30">
            <img src={images.hero} alt="Cashews, almonds, pistachios, walnuts and seeds in ceramic and wooden bowls on ivory linen" width={1280} height={1536} fetchPriority="high" className="h-full w-full object-cover object-center transition-transform duration-[2s] hover:scale-105" />
          </div>
          <div className="anim-rise absolute -bottom-4 left-0 hidden max-w-[220px] rounded-md bg-card p-5 shadow-xl sm:block lg:-left-6" style={{ animationDelay: "500ms" }}>
            <p className="eyebrow text-gold">Our philosophy</p>
            <p className="mt-2 font-display text-lg font-semibold leading-snug text-primary">Small choices. Healthier lives.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- INTRO ---------- */
export function Intro() {
  return (
    <section className="py-20 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-12 lg:px-8">
        <Reveal className="relative lg:col-span-5">
          <img src={images.lifestyle} alt="Family sharing a bowl of mixed nuts at the breakfast table" width={1024} height={1280} loading="lazy" className="aspect-[4/5] w-full rounded-md object-cover" />
          <div className="absolute -bottom-6 -right-4 h-28 w-28 rounded-full border border-gold/60 sm:-right-8" aria-hidden="true" />
        </Reveal>
        <Reveal className="lg:col-span-6 lg:col-start-7" delay={120}>
          <Heading eyebrow="A better way to live" title={<>Healthy living starts with everyday choices.</>} />
          <p className="mt-7 max-w-lg text-lg leading-relaxed text-muted-foreground">
            At Nut-N-Nuts, we believe that healthy eating should be simple, enjoyable, and accessible. We bring together nuts, dry fruits, seeds and healthy snack choices to inspire better everyday nutrition.
          </p>
          <Link to="/about" className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-primary">
            Read our story <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}


/* ---------- OUR STORY (actual shop photo) ---------- */
// Replace the photo by re-uploading src/assets/storefront.jpg.asset.json.
export function StoreStory() {
  return (
    <section id="our-story" className="scroll-mt-24 bg-background py-20 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <Reveal className="relative lg:col-span-6">
          <figure className="group relative overflow-hidden rounded-md shadow-2xl ring-1 ring-gold/30">
            <img src={images.storefront} alt="The illuminated Nut-N-Nuts storefront in Thazhava, Kollam, with its glass entrance and product shelves inside" width={1085} height={1450} loading="lazy" className="aspect-[3/4] w-full object-cover object-top transition-transform duration-[1.6s] ease-out group-hover:scale-[1.03]" />
            <figcaption className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-background/90 px-4 py-2 text-xs font-medium text-primary backdrop-blur"><MapPin className="h-3.5 w-3.5 text-gold" />Our store · Thazhava</figcaption>
          </figure>
          <div className="absolute -bottom-5 -right-5 -z-10 hidden h-2/3 w-2/3 rounded-md bg-primary lg:block" aria-hidden="true" />
        </Reveal>
        <Reveal className="lg:col-span-5 lg:col-start-8" delay={120}>
          <Heading eyebrow="Our story" title={<>Rooted in Kollam.<br /><span className="text-gold">Inspired by Better Living.</span></>} />
          <p className="mt-7 max-w-lg text-lg leading-relaxed text-muted-foreground">
            Nut-N-Nuts is built around the belief that small, everyday food choices can contribute to a healthier lifestyle. Based in Thazhava, Kollam, we bring together nuts, dry fruits, seeds and healthy snack choices to inspire better everyday nutrition.
          </p>
          <div className="mt-8 flex items-start gap-3 border-l-2 border-gold pl-4">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
            <div>
              <p className="eyebrow text-gold">Rooted in Thazhava, Kollam</p>
              <p className="mt-1 text-sm text-foreground">Ambalamukku, Thazhava, Kollam, Kerala.</p>
            </div>
          </div>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ExtLink href={business.maps} className={btn.primary}>Visit Our Store <ArrowUpRight className="h-4 w-4" /></ExtLink>
            <Link to="/contact" hash="location" className={btn.outline}>Discover Our Location</Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- CATEGORIES ---------- */
const layout = [
  "md:col-span-7 md:row-span-2 aspect-[4/5]",
  "md:col-span-5 aspect-[4/3]",
  "md:col-span-5 aspect-[4/3]",
  "md:col-span-4 aspect-square",
  "md:col-span-4 aspect-square",
  "md:col-span-4 aspect-square",
  "md:col-span-12 aspect-[4/3]",
];
export function Categories({ withHeading = true }: { withHeading?: boolean }) {
  return (
    <section id="collection" className="bg-ivory py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {withHeading && (
          <Reveal className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <Heading eyebrow="The collection" title={<>Discover nature's goodness.</>} />
            <p className="max-w-sm text-muted-foreground">Explore a collection of wholesome favourites and everyday nutrition.</p>
          </Reveal>
        )}
        <ul className="grid gap-4 md:auto-rows-[280px] lg:auto-rows-[300px] md:grid-cols-12 lg:gap-5">
          {categories.map((c, i) => (
            <li key={c.title} className={cn("group relative overflow-hidden rounded-md bg-secondary shadow-sm transition-shadow duration-500 hover:shadow-xl md:aspect-auto", layout[i])}>
              <img src={c.image} alt={c.alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/85 via-forest-deep/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 lg:p-7">
                <div>
                  <p className="eyebrow text-gold">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-primary-foreground lg:text-3xl">{c.title}</h3>
                  <p className="mt-1 max-w-xs text-sm text-primary-foreground/80 transition-all duration-500 md:max-h-0 md:opacity-0 md:group-hover:max-h-20 md:group-hover:opacity-100 md:group-focus-within:max-h-20 md:group-focus-within:opacity-100">{c.desc}</p>
                </div>
                <Link to="/contact" search={{ type: c.title === "Cashews" ? "Cashew Enquiry" : "Product Enquiry" }} aria-label={`Enquire about ${c.title}`} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary-foreground/15 text-primary-foreground backdrop-blur transition-all group-hover:bg-gold group-hover:text-accent-foreground">
                  <ArrowUpRight className="h-5 w-5" />
                </Link>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-center text-sm text-muted-foreground">Availability and pricing vary — <Link to="/contact" className="font-medium text-primary underline underline-offset-4">contact us</Link> for current selections.</p>
      </div>
    </section>
  );
}

/* ---------- CASHEWS ---------- */
export function CashewFeature({ detailed = false }: { detailed?: boolean }) {
  const points = [
    ["Regional heritage", "Kollam has a long-standing association with cashew processing and trade in India."],
    ["A key category", "Cashews sit at the heart of our collection — loved for snacking, cooking and gifting."],
    ["Grades & formats", "Different grades and formats may be available. Ask us about your specific requirement."],
    ["For businesses", "Open to enquiries from retailers, wholesalers, food businesses and bulk buyers."],
  ];
  return (
    <section className="grain overflow-hidden bg-primary py-20 text-primary-foreground lg:py-32">
      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-12 lg:px-8">
        <Reveal className="relative lg:col-span-6">
          <div className="relative">
            <img src={images.cashews} alt="Whole cashew nuts on deep green linen in warm light" width={1280} height={1024} loading="lazy" className="aspect-[5/4] w-full rounded-md object-cover" />
            <div className="absolute -left-3 -top-3 h-full w-full rounded-md border border-gold/50 -z-10" aria-hidden="true" />
          </div>
        </Reveal>
        <Reveal className="lg:col-span-6" delay={120}>
          <Heading light eyebrow="Featured · Kollam cashews" title={<>The legacy of Kollam.<br /><span className="text-gold">The goodness of cashews.</span></>} />
          <p className="mt-7 max-w-lg leading-relaxed text-primary-foreground/80">
            Kollam, Kerala, has a long-standing association with India's cashew industry. Nut-N-Nuts aims to build on this regional heritage by connecting customers and business partners with quality cashew products.
          </p>
          <dl className={cn("mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2", !detailed && "hidden sm:grid")}>
            {points.map(([t, d]) => (
              <div key={t} className="border-t border-gold/40 pt-4">
                <dt className="font-display text-lg font-semibold">{t}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-primary-foreground/70">{d}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link to="/contact" search={{ type: "Cashew Enquiry" }} className={btn.gold}>Explore Cashew Enquiries</Link>
            <ExtLink href={waCashew} className={btn.outlineLight}>WhatsApp us</ExtLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- PHILOSOPHY ---------- */
const pillarIcons = [Sparkles, Leaf, ShieldCheck, Sprout, Users, Package, HeartHandshake];
export function Philosophy() {
  return (
    <section className="py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <Heading eyebrow="Our philosophy" title={<>Wellness in every bite.</>} />
              <p className="mt-6 max-w-sm text-muted-foreground">Seven quiet principles shape everything we curate and share.</p>
            </div>
          </Reveal>
          <ol className="lg:col-span-8 lg:col-start-5">
            {pillars.map((p, i) => {
              const Icon = pillarIcons[i] ?? Leaf;
              return (
                <Reveal key={p.n} delay={i * 40}>
                  <li className="group grid grid-cols-[auto_1fr] items-baseline gap-x-6 border-t border-border py-7 transition-colors last:border-b sm:grid-cols-[80px_1fr_auto] sm:gap-x-10">
                    <span className="font-display text-sm font-semibold text-gold">{p.n}</span>
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-primary transition-transform duration-300 group-hover:translate-x-1 sm:text-3xl">{p.title}</h3>
                      <p className="mt-2 text-muted-foreground">{p.desc}</p>
                    </div>
                    <Icon className="hidden h-6 w-6 text-primary/40 transition-colors group-hover:text-gold sm:block" aria-hidden="true" strokeWidth={1.4} />
                  </li>
                </Reveal>
              );
            })}
          </ol>
        </div>
        <p className="mt-10 text-xs text-muted-foreground">Our content is for general wellness inspiration and is not medical advice.</p>
      </div>
    </section>
  );
}

/* ---------- WHY ---------- */
export function WhyUs() {
  const values = ["Nutrition-focused", "Everyday wellness", "Natural food choices", "Premium brand experience", "Customer-focused", "Healthy lifestyle inspiration"];
  return (
    <section className="bg-secondary py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow text-gold">Why Nut-N-Nuts</p>
          <h2 className="mt-5 text-4xl font-semibold leading-tight text-primary sm:text-5xl">More than a snack.<br />A step toward better living.</h2>
        </Reveal>
        <ul className="mt-14 flex flex-wrap justify-center gap-3">
          {values.map((v, i) => (
            <Reveal key={v} delay={i * 50}>
              <li className="flex items-center gap-3 rounded-full border border-primary/15 bg-background px-6 py-3.5 font-display text-lg font-semibold text-primary">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />{v}
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- ABOUT / PURPOSE ---------- */
export function Purpose() {
  const items = [
    ["Mission", "Inspire Healthier Lifestyles.", "Providing premium superfoods, trusted nutrition solutions and practical wellness education for modern families."],
    ["Vision", "India's Most Trusted Wellness Brand.", "Transforming everyday eating habits and promoting preventive health through nutrition."],
    ["Purpose", "Small Choices. Healthier Lives.", "Helping people make small daily choices that compound into meaningful, lasting improvements to their wellbeing."],
  ];
  return (
    <section className="py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-6"><Heading eyebrow="About the brand" title={<>Our purpose.<br />Your everyday wellness.</>} /></Reveal>
          <Reveal className="lg:col-span-5 lg:col-start-8" delay={100}>
            <p className="leading-relaxed text-muted-foreground">
              Nut-N-Nuts is built around the belief that small, everyday food choices can contribute to a healthier lifestyle. Based in Thazhava, Kollam, Kerala, we aim to bring quality dry fruits, nuts, seeds and healthy snacks closer to modern families while building lasting relationships with customers and business partners.
            </p>
          </Reveal>
        </div>
        <div className="mt-16 grid gap-px overflow-hidden rounded-md bg-border md:grid-cols-3">
          {items.map(([k, t, d], i) => (
            <Reveal key={k} delay={i * 100} className="h-full">
              <article className={cn("flex h-full flex-col p-8 lg:p-10", i === 1 ? "bg-primary text-primary-foreground" : "bg-card")}>
                <p className="eyebrow text-gold">{k}</p>
                <h3 className={cn("mt-6 font-display text-2xl font-bold leading-snug lg:text-[1.7rem]", i === 1 ? "text-primary-foreground" : "text-primary")}>{t}</h3>
                <p className={cn("mt-4 text-sm leading-relaxed", i === 1 ? "text-primary-foreground/75" : "text-muted-foreground")}>{d}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- BUSINESS ---------- */
export function Business() {
  const audiences = [
    [Store, "Retailers"], [Warehouse, "Wholesalers"], [Truck, "Distributors"], [Building2, "Food businesses"],
    [Package, "Bulk buyers"], [Handshake, "Suppliers"], [Ship, "Importers & exporters"], [Globe2, "International buyers"],
  ] as const;
  const opps = ["Bulk procurement", "Wholesale enquiries", "Distribution partnerships", "Cashew supply enquiries", "Sourcing opportunities", "Import enquiries", "Export enquiries", "International partnerships"];
  return (
    <section className="grain overflow-hidden bg-forest-deep py-20 text-primary-foreground lg:py-32">
      <div className="relative z-10 mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <Heading light eyebrow="Bulk supply & partnerships" title={<>Let's grow<br /><span className="text-gold">beyond retail.</span></>} />
            <p className="mt-7 max-w-lg leading-relaxed text-primary-foreground/75">
              Nut-N-Nuts welcomes opportunities to connect with retailers, wholesalers, suppliers, distributors and business partners across the dry fruits, nuts and healthy food sector.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link to="/contact" search={{ type: "Business Partnership" }} className={btn.gold}>Discuss a Business Opportunity</Link>
              <ExtLink href={waBusiness} className={btn.outlineLight}>WhatsApp for bulk</ExtLink>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-6" delay={120}>
            <p className="eyebrow text-primary-foreground/60">We welcome enquiries from</p>
            <ul className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-md bg-primary-foreground/10 sm:grid-cols-4">
              {audiences.map(([Icon, label]) => (
                <li key={label} className="flex flex-col gap-4 bg-forest-deep p-5 transition-colors hover:bg-primary">
                  <Icon className="h-5 w-5 text-gold" strokeWidth={1.5} aria-hidden="true" />
                  <span className="text-sm font-medium leading-tight">{label}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
        <Reveal className="mt-16 border-t border-primary-foreground/15 pt-10">
          <p className="eyebrow text-primary-foreground/60">Opportunities we're open to</p>
          <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-4">
            {opps.map((o) => <li key={o} className="flex items-center gap-3 font-display text-xl font-medium"><span className="text-gold">✦</span>{o}</li>)}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- IMPORT / EXPORT ---------- */
export function ImportExport() {
  const items = ["Domestic trade enquiries", "Bulk procurement", "Wholesale partnerships", "Distribution", "Import enquiries", "Export enquiries"];
  return (
    <section className="py-20 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-12 lg:px-8">
        <Reveal className="relative lg:col-span-5">
          <div className="relative mx-auto aspect-square max-w-md">
            {[0, 1, 2].map((r) => (
              <div key={r} className="absolute rounded-full border border-primary/20" style={{ inset: `${r * 14}%` }} aria-hidden="true" />
            ))}
            <div className="absolute inset-[42%] flex items-center justify-center rounded-full bg-primary text-center shadow-xl">
              <span className="eyebrow text-[9px] text-primary-foreground">Kollam</span>
            </div>
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <span key={deg} className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold" style={{ transform: `translate(-50%, -50%) rotate(${deg}deg) translateX(min(calc(50vw - 20px), 14rem))` }} aria-hidden="true" />
            ))}
          </div>
        </Reveal>
        <Reveal className="lg:col-span-6 lg:col-start-7" delay={120}>
          <Heading eyebrow="Import & export" title={<>Connecting opportunities.<br />Across markets.</>} />
          <p className="mt-7 max-w-lg leading-relaxed text-muted-foreground">
            With our base in Kollam, Kerala, Nut-N-Nuts is interested in developing business relationships across the dry fruits, nuts and healthy food sector. We welcome enquiries regarding sourcing, bulk requirements, supply opportunities and potential trade partnerships.
          </p>
          <ul className="mt-8 grid gap-x-8 sm:grid-cols-2">
            {items.map((t) => <li key={t} className="flex items-center gap-3 border-b border-border py-3.5 text-foreground"><ArrowRight className="h-4 w-4 text-gold" />{t}</li>)}
          </ul>
          <Link to="/contact" search={{ type: "Import / Export" }} className={cn(btn.primary, "mt-10")}>Send a trade enquiry</Link>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- BRAND EXPERIENCE ---------- */
export function BrandExperience() {
  return (
    <section className="bg-ivory py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-12 lg:px-8">
        <Reveal className="lg:col-span-7">
          <figure>
            <img src={images.packaging} alt="Conceptual brand visual: kraft pouch and glass jar with forest green labels and gold detailing" width={1280} height={1024} loading="lazy" className="aspect-[5/4] w-full rounded-md object-cover" />
            <figcaption className="mt-3 text-xs text-muted-foreground">Conceptual brand visual — not current product packaging.</figcaption>
          </figure>
        </Reveal>
        <Reveal className="lg:col-span-4 lg:col-start-9" delay={120}>
          <Heading eyebrow="The brand experience" title={<>Calm. Natural. Considered.</>} />
          <p className="mt-6 leading-relaxed text-muted-foreground">Minimal layouts, natural materials and warm light — the quiet language of a brand that respects good food.</p>
          <ul className="mt-8 space-y-3 text-sm text-foreground">
            {["Natural materials", "Clean typography", "Elegant presentation"].map((t) => <li key={t} className="flex items-center gap-3"><span className="h-px w-6 bg-gold" />{t}</li>)}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- CLOSING CTA ---------- */
export function ClosingCTA() {
  return (
    <section className="px-5 py-20 lg:px-8 lg:py-28">
      <Reveal className="grain relative mx-auto max-w-7xl overflow-hidden rounded-md bg-primary px-6 py-20 text-center text-primary-foreground sm:px-12 lg:py-28">
        <div className="absolute left-1/2 top-0 h-px w-40 -translate-x-1/2 bg-gold" aria-hidden="true" />
        <h2 className="relative z-10 mx-auto max-w-3xl text-4xl font-semibold leading-tight sm:text-6xl">Make better choices.<br /><span className="text-gold">One bite at a time.</span></h2>
        <p className="relative z-10 mx-auto mt-6 max-w-md text-primary-foreground/75">Explore our collection of nuts, dry fruits, seeds and healthy snack choices.</p>
        <div className="relative z-10 mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Link to="/products" className={btn.gold}>Explore Products</Link>
          <Link to="/contact" className={btn.outlineLight}>Contact Nut-N-Nuts</Link>
        </div>
      </Reveal>
    </section>
  );
}

export function PageHero({ eyebrow, title, text, image, alt }: { eyebrow: string; title: React.ReactNode; text: string; image?: string; alt?: string }) {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 lg:grid-cols-12 lg:px-8 lg:py-24">
        <div className={image ? "lg:col-span-6" : "lg:col-span-8"}>
          <p className="eyebrow anim-rise flex items-center gap-3 text-gold"><span className="h-px w-8 bg-gold" />{eyebrow}</p>
          <h1 className="anim-rise mt-5 text-5xl font-bold leading-[1.02] text-primary sm:text-6xl lg:text-7xl">{title}</h1>
          <p className="anim-rise mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">{text}</p>
        </div>
        {image && (
          <div className="anim-zoom lg:col-span-5 lg:col-start-8">
            <img src={image} alt={alt ?? ""} fetchPriority="high" className="aspect-[4/3] w-full rounded-t-[200px] rounded-b-md object-cover shadow-xl" />
          </div>
        )}
      </div>
    </section>
  );
}
