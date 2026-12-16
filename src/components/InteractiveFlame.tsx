import React, { useId } from "react";
import { cn } from "@/lib/utils";

interface InteractiveFlameProps {
  size?: "sm" | "md" | "lg" | undefined;
  active?: boolean | undefined;
  animated?: boolean | undefined;
  className?: string | undefined;
}

/**
 * Ícone de chama com geometria orgânica em camadas.
 * A animação viva só é ativada quando `animated` e `active` são verdadeiros.
 */
export function InteractiveFlame({
  size = "sm",
  active = true,
  animated = false,
  className,
}: InteractiveFlameProps) {
  const uid = useId().replace(/:/g, "");
  const outerGradId = `flameOuter-${uid}`;
  const midGradId = `flameMid-${uid}`;
  const coreGradId = `flameCore-${uid}`;
  const shouldAnimate = active && animated;

  const containerSizes = {
    sm: "size-8 rounded-full",
    md: "size-9 rounded-xl",
    lg: "size-11 rounded-2xl",
  };

  const svgSizes = {
    sm: "size-5",
    md: "size-5",
    lg: "size-6",
  };

  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative inline-grid shrink-0 place-items-center select-none transition-colors duration-300",
        active
          ? "bg-amber-500/15 text-amber-500 dark:bg-amber-500/16 dark:text-amber-400 ring-1 ring-amber-500/25"
          : "bg-muted text-muted-foreground/75 ring-1 ring-border/70",
        containerSizes[size],
        className
      )}
    >
      {shouldAnimate && (
        <span
          className="pointer-events-none absolute inset-0 rounded-inherit bg-gradient-to-t from-orange-500/25 via-amber-400/15 to-transparent blur-[3px] animate-streak-flame-glow"
        />
      )}

      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={cn("relative z-10 overflow-visible", svgSizes[size])}
      >
        {/* Camada externa da chama */}
        <path
          d="M12 21.6C7.7 21.6 4.9 18.6 4.9 14.5C4.9 11.7 6.2 9.4 7.5 7.9C7.8 9 8.2 9.7 8.9 10.1C9 6.7 10.7 4 12.5 2.1C15.9 5.5 19.1 9.8 19.1 14.4C19.1 18.5 16.2 21.6 12 21.6Z"
          fill={active ? `url(#${outerGradId})` : "currentColor"}
          fillOpacity={active ? 1 : 0.32}
          className={shouldAnimate ? "animate-streak-flame-outer" : ""}
        />

        {/* Camada intermediária quente */}
        <path
          d="M12 20.5C9 20.5 7.1 18.3 7.1 15.2C7.1 12.3 9.3 9.6 12.2 6.3C14.8 9.3 16.9 12.2 16.9 15.2C16.9 18.3 15 20.5 12 20.5Z"
          fill={active ? `url(#${midGradId})` : "currentColor"}
          fillOpacity={active ? 0.95 : 0.25}
          className={shouldAnimate ? "animate-streak-flame-mid" : ""}
        />

        {/* Núcleo luminoso interno */}
        <path
          d="M12 19.5C10.2 19.5 8.9 18 8.9 15.9C8.9 13.9 10.3 12 12.1 10C13.8 12 15.1 13.9 15.1 15.9C15.1 18 13.8 19.5 12 19.5Z"
          fill={active ? `url(#${coreGradId})` : "currentColor"}
          fillOpacity={active ? 0.98 : 0.4}
          className={shouldAnimate ? "animate-streak-flame-core" : ""}
        />

        {/* Fagulhas sutis exclusivas do modo animado */}
        {shouldAnimate && (
          <>
            <circle
              cx="9.4"
              cy="6.6"
              r="0.85"
              fill="#FDE047"
              className="animate-streak-ember-1"
            />
            <circle
              cx="15.2"
              cy="7.4"
              r="0.7"
              fill="#FDBA74"
              className="animate-streak-ember-2"
            />
          </>
        )}

        <defs>
          <linearGradient id={outerGradId} x1="12" y1="2.1" x2="12" y2="21.6" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FB923C" />
            <stop offset="0.55" stopColor="#F97316" />
            <stop offset="1" stopColor="#DC2626" />
          </linearGradient>
          <linearGradient id={midGradId} x1="12" y1="6.3" x2="12" y2="20.5" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FBBF24" />
            <stop offset="1" stopColor="#EA580C" />
          </linearGradient>
          <linearGradient id={coreGradId} x1="12" y1="10" x2="12" y2="19.5" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FEF9C3" />
            <stop offset="0.6" stopColor="#FDE047" />
            <stop offset="1" stopColor="#F59E0B" />
          </linearGradient>
        </defs>
      </svg>
    </span>
  );
}
