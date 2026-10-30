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
    sm: "text-lg tracking-normal",
    md: "text-xl tracking-normal",
    lg: "text-2xl tracking-normal",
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
        "group inline-flex items-center gap-2.5 transition-opacity hover:opacity-90 focus:outline-none",
        className
      )}
      aria-label="RANGE — Homepage"
    >
      {showMonogram && (
        <span
          className={cn(
            "relative flex items-center justify-center rounded-md border border-[#E0D8CB] bg-[#F4EFE6] text-[#B35022] transition-colors group-hover:border-[#B35022]/40 shadow-xs",
            iconSizes[size]
          )}
        >
          {/* Geometric Precision measurement range marks */}
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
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
          "font-serif font-bold text-[#1C1917] tracking-tight select-none",
          sizeClasses[size]
        )}
      >
        Range
      </span>
    </Link>
  );
}
