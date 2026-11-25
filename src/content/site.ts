import hero from "@/assets/hero-nuts.jpg";
import cashews from "@/assets/cashews.jpg";
import almonds from "@/assets/almonds.jpg";
import pistachios from "@/assets/pistachios.jpg";
import dates from "@/assets/dates.jpg";
import raisins from "@/assets/raisins.jpg";
import seeds from "@/assets/seeds.jpg";
import snacks from "@/assets/snacks.jpg";
import packaging from "@/assets/packaging.jpg";
import lifestyle from "@/assets/lifestyle.jpg";
import storefront from "@/assets/storefront.jpg.asset.json";

export const images = { hero, cashews, almonds, pistachios, dates, raisins, seeds, snacks, packaging, lifestyle, storefront: storefront.url };

export const SITE_URL = "https://www.nutnnuts.in";

export const business = {
  name: "Nut-N-Nuts",
  tagline: "Nourish Better. Live Better.",
  address: "Ambalamukku, Thazhava, Kollam, Kerala, India",
  phoneDisplay: "+91 81118 22316",
  phoneHref: "tel:+918111822316",
  email: "nutsnuts3@gmail.com",
  // Verified Google Business Profile link for the shop (opens the real listing).
  maps: "https://share.google/mQ1Sdc3HtZGaX6jHI",
  // Interactive embed resolves the same business listing by name + locality.
  mapEmbed: "https://www.google.com/maps?q=Nut-N-Nuts%2C%20Ambalamukku%2C%20Thazhava%2C%20Kollam%2C%20Kerala&z=16&output=embed",
  website: "www.nutnnuts.in",
  instagram: "https://www.instagram.com/p/DcwDUB7Tz9K/",
};

const WA = "https://wa.me/918111822316";
export const whatsapp = (text: string) => `${WA}?text=${encodeURIComponent(text)}`;
export const waGeneral = whatsapp("Hello Nut-N-Nuts, I would like to enquire about your products.");
export const waBusiness = whatsapp(
  "Hello Nut-N-Nuts, I would like to discuss a bulk / business opportunity. Please share details.",
);
export const waCashew = whatsapp("Hello Nut-N-Nuts, I would like to enquire about cashews.");

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Our Products" },
  { to: "/about", label: "Our Story" },
  { to: "/kollam-cashews", label: "Kollam Cashews" },
  { to: "/business", label: "Business Opportunities" },
  { to: "/contact", label: "Contact" },
] as const;

export type Category = { title: string; desc: string; image: string; alt: string };

export const categories: Category[] = [
  { title: "Cashews", desc: "Kerala's signature nut — creamy, versatile, timeless.", image: cashews, alt: "Whole white cashew nuts on deep green linen" },
  { title: "Almonds", desc: "An everyday essential for mindful snacking.", image: almonds, alt: "Almonds in a handmade ceramic bowl" },
  { title: "Pistachios", desc: "Naturally vibrant and delightfully moreish.", image: pistachios, alt: "Pistachios on a walnut wood board" },
  { title: "Dates", desc: "Nature's sweetness, rich and satisfying.", image: dates, alt: "Glossy dates in a cream ceramic dish" },
  { title: "Raisins", desc: "Golden and dark — small bites of goodness.", image: raisins, alt: "Golden and dark raisins in a linen-lined bowl" },
  { title: "Seeds & Superfoods", desc: "Chia, pumpkin, flax and more for modern diets.", image: seeds, alt: "Chia, pumpkin, sunflower and flax seeds in small bowls" },
  { title: "Healthy Snacks & Specialty", desc: "Smarter everyday snack choices.", image: snacks, alt: "Trail mix and nut clusters in a jar and bowls" },
];

export const pillars = [
  { n: "01", title: "Superfoods", desc: "Nutrient-dense foods supporting modern lifestyles." },
  { n: "02", title: "Healthy Snacking", desc: "Smarter everyday snack choices." },
  { n: "03", title: "Preventive Wellness", desc: "Supporting long-term wellbeing through everyday nutrition." },
  { n: "04", title: "Nutrition Education", desc: "Helping people understand the choices they make." },
  { n: "05", title: "Family Health", desc: "Wellness that can be part of every generation." },
  { n: "06", title: "Premium Quality", desc: "A commitment to presenting quality food products." },
  { n: "07", title: "Natural Living", desc: "Encouraging healthier everyday habits." },
];

export const enquiryTypes = [
  "Product Enquiry",
  "Wholesale / Bulk",
  "Cashew Enquiry",
  "Business Partnership",
  "Import / Export",
  "General Enquiry",
] as const;
