import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-24 sm:py-32 text-center space-y-6">
      <Badge variant="warning" size="md">
        404 — Routing Anomaly
      </Badge>

      <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-range-ivory tracking-tight">
        Document Not Found
      </h1>

      <p className="text-base text-range-ivory-dim leading-relaxed max-w-lg mx-auto">
        The requested path does not map to an active architectural node or publication. Please verify the URL or return to the platform overview.
      </p>

      <div className="pt-4 flex items-center justify-center gap-4">
        <Button href="/" variant="primary" size="md" leftIcon={<ArrowLeft className="h-4 w-4" />}>
          Return to Homepage
        </Button>
        <Button href="/services" variant="secondary" size="md">
          Explore Services
        </Button>
      </div>
    </div>
  );
}
