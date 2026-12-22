const PALETTES: Record<string, [string, string, string]> = {
  "barn-estate": ["#d9c4a3", "#8b6a45", "#4f5d4a"],
  "modern-loft": ["#d7d1c7", "#6d675f", "#2b2824"],
  "garden-vineyard": ["#d5ddc8", "#6f7f68", "#c4a574"],
  "historic-ballroom": ["#ead9c8", "#b98978", "#6b4f45"],
  "hotel-resort": ["#e4d7c4", "#9c7d4e", "#3f3a34"],
  waterfront: ["#d5ddd8", "#6d8480", "#c4a574"],
};

export function VenueArt({ styleSlug, name }: { styleSlug: string; name: string }) {
  const [a, b, c] = PALETTES[styleSlug] ?? PALETTES["barn-estate"];
  return (
    <div
      className="relative h-44 overflow-hidden"
      style={{ background: `linear-gradient(145deg, ${a}, ${b})` }}
      aria-hidden
    >
      <svg viewBox="0 0 400 180" className="absolute inset-0 h-full w-full opacity-80">
        <circle cx="320" cy="36" r="28" fill={c} opacity="0.35" />
        <path d="M0 130 C80 90 140 150 220 110 C290 80 340 120 400 95 L400 180 L0 180 Z" fill={c} opacity="0.35" />
        <path d="M40 150 L90 88 L140 150 Z" fill="#fffdf9" opacity="0.35" />
        <rect x="168" y="78" width="86" height="72" fill="#fffdf9" opacity="0.28" />
        <path d="M160 78 L211 42 L262 78 Z" fill="#fffdf9" opacity="0.4" />
      </svg>
      <p className="absolute bottom-3 left-4 text-xs uppercase tracking-[0.18em] text-paper/90">{name}</p>
    </div>
  );
}
