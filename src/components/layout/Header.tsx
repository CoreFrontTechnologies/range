"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { Menu, X, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Services", href: "/services" },
  { name: "How We Work", href: "/approach" },
  { name: "Industries", href: "/industries" },
  { name: "Illustrative Work", href: "/work" },
  { name: "Insights", href: "/insights" },
  { name: "About", href: "/about" },
  { name: "FAQ", href: "/faq" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-200 border-b",
        // Crucial fix: Mobile is NEVER transparent!
        "bg-[#FAF7F2]/95 backdrop-blur-md border-[#E5DDD0] shadow-xs",
        isScrolled ? "py-3" : "py-3.5 lg:py-4.5"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Logo size="md" />

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Main Navigation">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "text-xs font-medium tracking-wide transition-colors py-1 relative",
                    isActive
                      ? "text-[#B35022] font-semibold"
                      : "text-[#57534E] hover:text-[#B35022]"
                  )}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#B35022] rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Primary CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Button
              href="/contact"
              variant="primary"
              size="sm"
              rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
            >
              Discuss a Growth Plan
            </Button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="lg:hidden flex items-center">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-[#1C1917] hover:text-[#B35022] hover:bg-[#F3EDE2] border border-[#E5DDD0] bg-white transition-colors"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer with opaque visible background */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[61px] bg-[#FAF7F2] border-b border-[#E5DDD0] shadow-xl backdrop-blur-xl animate-in slide-in-from-top-2 duration-200 z-50">
          <div className="max-w-7xl mx-auto px-5 py-6 space-y-4">
            <nav className="space-y-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "flex items-center justify-between py-3 px-3.5 rounded-lg text-sm font-medium transition-colors",
                      isActive
                        ? "bg-[#F3EDE2] text-[#B35022] font-bold border-l-2 border-[#B35022]"
                        : "text-[#1C1917] hover:bg-[#F3EDE2] hover:text-[#B35022]"
                    )}
                  >
                    <span>{link.name}</span>
                    <ArrowRight className="h-4 w-4 opacity-50" />
                  </Link>
                );
              })}
            </nav>

            <div className="pt-3 border-t border-[#E5DDD0]">
              <Button
                href="/contact"
                variant="primary"
                size="md"
                className="w-full justify-center"
                rightIcon={<ArrowRight className="h-4 w-4" />}
              >
                Discuss a Growth Plan
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
