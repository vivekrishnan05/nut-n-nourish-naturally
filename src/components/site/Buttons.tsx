import { cn } from "@/lib/utils";
import type { AnchorHTMLAttributes } from "react";

const base = "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] transition-all duration-300 min-h-12";
export const btn = {
  primary: cn(base, "bg-primary text-primary-foreground hover:bg-forest-deep hover:shadow-lg hover:-translate-y-0.5"),
  gold: cn(base, "bg-gold text-accent-foreground hover:brightness-105 hover:shadow-lg hover:-translate-y-0.5"),
  outline: cn(base, "border border-primary/30 text-primary hover:border-primary hover:bg-primary/5"),
  outlineLight: cn(base, "border border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10"),
};

export function ExtLink(props: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a target="_blank" rel="noopener noreferrer" {...props} />;
}
