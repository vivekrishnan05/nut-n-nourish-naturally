// Temporary wordmark — replace with the official Nut-N-Nuts logo file when available.
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5" aria-label="Nut-N-Nuts">
      <svg viewBox="0 0 32 32" className="h-8 w-8 shrink-0" aria-hidden="true">
        <circle cx="16" cy="16" r="15" className={light ? "fill-primary-foreground" : "fill-primary"} />
        <path d="M16 7c4.5 3.5 6 7.5 4.5 11.5S16 25 16 25s-3-2.5-4.5-6.5S11.5 10.5 16 7Z" className="fill-gold" />
        <path d="M16 10v13" className={light ? "stroke-primary" : "stroke-primary-foreground"} strokeWidth="1.2" fill="none" />
      </svg>
      <span className={`font-display text-xl font-bold tracking-tight ${light ? "text-primary-foreground" : "text-primary"}`}>
        Nut<span className="text-gold">-N-</span>Nuts
      </span>
    </span>
  );
}
