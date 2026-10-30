import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger" | "dark";
  size?: "sm" | "md" | "lg";
  href?: string;
  external?: boolean;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      href,
      external,
      isLoading,
      leftIcon,
      rightIcon,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    // Mailwright pill-shaped buttons
    const baseStyles =
      "inline-flex items-center justify-center font-medium transition-all duration-200 select-none rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B35022] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF7F2] active:scale-[0.99] disabled:pointer-events-none disabled:opacity-50";

    const variantStyles = {
      // Mailwright signature terracotta button
      primary:
        "bg-[#B35022] text-white font-semibold hover:bg-[#9B4119] shadow-terracotta-sm hover:shadow-terracotta-md",
      // Mailwright light pill button
      secondary:
        "bg-white border border-[#E0D8CB] text-[#1C1917] hover:bg-[#F7F2EA] hover:border-[#D6CABB] shadow-sm",
      outline:
        "bg-transparent border border-[#D6CABB] text-[#1C1917] hover:border-[#B35022] hover:text-[#B35022]",
      ghost:
        "bg-transparent text-[#1C1917] hover:text-[#B35022] hover:bg-[#F3EDE2]",
      dark:
        "bg-[#161514] border border-[#2B2824] text-white hover:bg-[#25221F]",
      danger:
        "bg-red-50 text-red-700 border border-red-200 hover:bg-red-100",
    };

    const sizeStyles = {
      sm: "text-xs px-3.5 py-1.5 gap-1.5 tracking-wide",
      md: "text-sm px-5 py-2.5 gap-2 tracking-wide",
      lg: "text-base px-7 py-3.5 gap-2.5 tracking-wide",
    };

    const content = (
      <>
        {isLoading && (
          <svg
            className="animate-spin -ml-1 mr-2 h-4 w-4 text-current"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}
        {!isLoading && leftIcon && <span className="shrink-0">{leftIcon}</span>}
        <span>{children}</span>
        {!isLoading && rightIcon && <span className="shrink-0">{rightIcon}</span>}
      </>
    );

    if (href) {
      if (external) {
        return (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)}
          >
            {content}
          </a>
        );
      }
      return (
        <Link
          href={href}
          className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)}
        >
          {content}
        </Link>
      );
    }

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)}
        {...props}
      >
        {content}
      </button>
    );
  }
);

Button.displayName = "Button";
