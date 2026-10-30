import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "lime" | "neutral" | "outline" | "warning";
  size?: "sm" | "md";
  className?: string;
}

export function Badge({
  children,
  variant = "neutral",
  size = "md",
  className,
}: BadgeProps) {
  const variantStyles = {
    lime: "bg-range-lime/10 text-range-lime border-range-lime/30",
    neutral: "bg-range-surface border-range-border text-range-ivory-dim",
    outline: "bg-transparent border-range-border text-range-muted",
    warning: "bg-amber-500/10 text-amber-300 border-amber-500/30",
  };

  const sizeStyles = {
    sm: "text-[10px] uppercase tracking-widest px-2 py-0.5",
    md: "text-xs tracking-wider px-2.5 py-1",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded font-mono font-medium border select-none",
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
    >
      {children}
    </span>
  );
}
