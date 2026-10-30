import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  showMonogram?: boolean;
  size?: "sm" | "md" | "lg";
}

export function Logo({ className, showMonogram = true, size = "md" }: LogoProps) {
  const sizeClasses = {
    sm: "text-lg tracking-wider",
    md: "text-xl tracking-widest",
    lg: "text-2xl tracking-[0.2em]",
  };

  const iconSizes = {
    sm: "w-4 h-4",
    md: "w-5 h-5",
    lg: "w-6 h-6",
  };

  return (
    <Link
      href="/"
      className={cn(
        "group inline-flex items-center gap-2.5 font-bold transition-opacity hover:opacity-90 focus:outline-none",
        className
      )}
      aria-label="RANGE — Homepage"
    >
      {showMonogram && (
        <span
          className={cn(
            "relative flex items-center justify-center rounded border border-range-border bg-range-obsidian text-range-lime transition-colors group-hover:border-range-lime/50",
            iconSizes[size]
          )}
        >
          {/* Bespoke Geometric Monogram: Precision measurement range marks */}
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-3/4 h-3/4"
            aria-hidden="true"
          >
            <path d="M4 8V4h4" />
            <path d="M20 8V4h-4" />
            <path d="M4 16v4h4" />
            <path d="M20 16v4h-4" />
            <circle cx="12" cy="12" r="2" fill="currentColor" />
          </svg>
        </span>
      )}
      <span
        className={cn(
          "font-display font-extrabold text-range-ivory uppercase select-none",
          sizeClasses[size]
        )}
      >
        RANGE
      </span>
    </Link>
  );
}
