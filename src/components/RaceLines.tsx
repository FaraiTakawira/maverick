import { cn } from "@/lib/utils";

/**
 * Decorative flowing red race lines used as background motif across sections.
 * Pure SVG, fully responsive, non-interactive.
 */
const RaceLines = ({ className, flip = false }: { className?: string; flip?: boolean }) => {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 600"
      preserveAspectRatio="none"
      className={cn(
        "pointer-events-none absolute inset-0 h-full w-full",
        flip && "scale-y-[-1]",
        className,
      )}
    >
      <defs>
        <linearGradient id="raceGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="hsl(0 84% 52%)" stopOpacity="0" />
          <stop offset="50%" stopColor="hsl(0 84% 52%)" stopOpacity="0.9" />
          <stop offset="100%" stopColor="hsl(0 84% 52%)" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="hsl(0 0% 100%)" stopOpacity="0" />
          <stop offset="50%" stopColor="hsl(0 0% 100%)" stopOpacity="0.18" />
          <stop offset="100%" stopColor="hsl(0 0% 100%)" stopOpacity="0" />
        </linearGradient>
      </defs>
      {Array.from({ length: 14 }).map((_, i) => {
        const offset = i * 14;
        return (
          <path
            key={i}
            d={`M -50 ${300 + offset} Q 360 ${100 + offset * 0.4} 720 ${260 + offset * 0.6} T 1490 ${340 + offset}`}
            fill="none"
            stroke="url(#lineGrad)"
            strokeWidth="1"
          />
        );
      })}
      <path
        d="M -50 320 Q 360 80 720 240 T 1490 360"
        fill="none"
        stroke="url(#raceGrad)"
        strokeWidth="1.5"
      />
      <path
        d="M -50 380 Q 420 140 800 300 T 1490 420"
        fill="none"
        stroke="url(#raceGrad)"
        strokeWidth="1"
        opacity="0.6"
      />
    </svg>
  );
};

export default RaceLines;