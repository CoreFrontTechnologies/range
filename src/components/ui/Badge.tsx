import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "terracotta" | "lime" | "neutral" | "outline" | "warning";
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
    // Mailwright terracotta pill badge
    terracotta: "bg-[#B35022]/10 text-[#B35022] border-[#B35022]/30",
    lime: "bg-[#B35022]/10 text-[#B35022] border-[#B35022]/30",
    neutral: "bg-white border-[#E0D8CB] text-[#44403C] shadow-xs",
    outline: "bg-transparent border-[#D6CABB] text-[#78716C]",
    warning: "bg-amber-50 text-amber-800 border-amber-200",
  };

  const sizeStyles = {
    sm: "text-[10px] uppercase tracking-wider px-2.5 py-0.5",
    md: "text-xs tracking-wide px-3 py-1",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full font-mono font-medium border select-none",
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
    >
      {children}
    </span>
  );
}
