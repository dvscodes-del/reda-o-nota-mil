import React from "react";
import { cn } from "@/lib/utils";

interface InteractiveFlameProps {
  size?: "sm" | "md" | "lg" | undefined;
  active?: boolean | undefined;
  className?: string | undefined;
}

/**
 * Ícone de chama minimalista e refinado, com movimento orgânico sutil e silencioso.
 */
export function InteractiveFlame({
  size = "sm",
  active = true,
  className,
}: InteractiveFlameProps) {
  const containerSizes = {
    sm: "size-7 rounded-lg",
    md: "size-9 rounded-xl",
    lg: "size-11 rounded-2xl",
  };

  const svgSizes = {
    sm: "size-3.5",
    md: "size-4.5",
    lg: "size-6",
  };

  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative inline-grid shrink-0 place-items-center select-none transition-all duration-300",
        active
          ? "bg-amber-500/12 text-amber-600 dark:bg-amber-400/14 dark:text-amber-400 ring-1 ring-amber-500/20"
          : "bg-muted text-muted-foreground/75 ring-1 ring-border/70",
        containerSizes[size],
        className
      )}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={cn("relative z-10 overflow-visible", svgSizes[size])}
      >
        <path
          d="M12.3 2.6C12.5 5.4 10.3 7.1 9.9 9.4C9.7 10.8 10.5 11.8 11.4 12.1C11.2 10.9 12.1 9.5 13.3 8.6C15.5 10.4 16.9 12.8 16.6 15.6C16.2 18.6 13.9 20.8 11.1 20.8C8.1 20.8 5.8 18.5 5.8 15.2C5.8 11.8 8.1 9.3 9.6 7.1C10.7 5.5 11.6 4.1 12.3 2.6Z"
          fill={active ? "url(#refinedFlameOuter)" : "currentColor"}
          fillOpacity={active ? 1 : 0.3}
          className={active ? "animate-flame-outer" : ""}
        />
        <path
          d="M11.6 10.2C12.6 11.5 13.7 13.2 13.4 15.3C13.1 17.1 12 18.3 10.8 18.3C9.5 18.3 8.5 17.2 8.5 15.6C8.5 13.7 10.1 11.9 11.6 10.2Z"
          fill={active ? "url(#refinedFlameInner)" : "currentColor"}
          fillOpacity={active ? 0.92 : 0.45}
          className={active ? "animate-flame-inner" : ""}
        />
        <defs>
          <linearGradient id="refinedFlameOuter" x1="11.2" y1="2.6" x2="11.2" y2="20.8" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F59E0B" />
            <stop offset="1" stopColor="#EA580C" />
          </linearGradient>
          <linearGradient id="refinedFlameInner" x1="11" y1="10.2" x2="11" y2="18.3" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FDE68A" />
            <stop offset="1" stopColor="#F59E0B" />
          </linearGradient>
        </defs>
      </svg>
    </span>
  );
}
